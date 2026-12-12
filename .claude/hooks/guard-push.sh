#!/usr/bin/env bash
# PreToolUse hook (matcher: Bash|PowerShell) — push-target guard.
#
# permissions.deny globs in .claude/settings.json are prefix patterns and miss shapes like
# `git push origin HEAD:development` or `cd <main checkout> && git push`. This hook is the
# robust layer. Exit 2 blocks the tool call and returns stderr to the model; exit 0 allows it.
# Brought up to the voice-cms version (ab9849b) in OV-252, and to the CMS version (834d8a6) in
# OV-254: this file is the CMS hook with only the protected branches and messages changed.
# See README.md next to this file.
#
# Blocks:
#   - git push whose target resolves to development or main (explicit refspec, src:dst,
#     heads/ or refs/heads/ prefix, :main deletion, --delete, HEAD/@ or a bare push while on a
#     protected branch)
#   - git push --all / --mirror
#   - gh pr merge, gh pr review (also with -R/--repo before the action)
#   - gh api with a non-GET method (explicit -X/--method, or implicit POST via -f/-F/--input)
#   - label changes: gh pr/issue edit --add-label/--remove-label, gh pr/issue create --label/-l,
#     gh label create/edit/delete/clone (baseline-change is the owner's)
#
# Windows additions: the hook also runs on PowerShell tool calls, matches git/gh
# called by path (`"C:\Program Files\GitHub CLI\gh.exe" pr merge`, `git.exe`) in any case, treats
# `C:/...` as an absolute path, and tracks PowerShell's Set-Location/sl/pushd/Push-Location/chdir
# like `cd`. popd/Pop-Location make the directory unknown, so a bare push after them is blocked.
# A command name held in a variable (`"$GH" pr merge`) is not caught: see README.md, Known limits.
#
# How the command is read (OV-254). The hook does not run a shell, so it reads the command several
# ways and blocks if ANY reading blocks. Each reading strips quotes, then:
#   - keeps redirects, or strips them (`>f`, `>>f`, `2>&1`, `&>f`, `*>$null`, `<f`, glued or spaced);
#   - splits three ways:
#     old:    only && || ; | and newlines, exactly as before OV-254. `(cd X)` and a backtick
#             `cd X` are not a `cd` here (as in bash, they don't move later commands), so nothing
#             the old hook blocked can pass;
#     legacy: the same, with & ( ) { } and backticks turned into spaces, so a separator inside a
#             quoted argument (`gh api "x?a&b" -X PUT`) doesn't cut flags off their command;
#     full:   on all of those too, so `(git push ...)`, `$(git push ...)`, `cmd & git push` and
#             `(cd <dir> && git push)` are each seen as their own command;
#   - keeps line continuations, or joins them (Bash: `\<newline>` removed, as bash does;
#     PowerShell: backtick-newline read as a space and as nothing).
# The legacy and full readings do follow a `cd` inside `( )` or backticks, which bash does not.
# That can't unblock anything: the old reading judges the push where bash runs it, and a command
# is blocked if any reading blocks. Identical readings run once.
#
# The text of an inline `--body "..."` is scanned too, so post review text with `--body-file`.
#
# Allows everything else, on purpose including `gh pr comment` (the coordinator posts verdicts that
# way, on the owner's OK), `gh pr create/edit/view/checks` without label flags, and a GET `gh api`.
# Table test: `node .claude/hooks/test-guard-push.cjs` (rows in guard-push-cases.txt).

PROTECTED_RE='^(development|main|UNRESOLVED-BRANCH)$'
# A directory that can never resolve to a branch: used after popd/Pop-Location and a bare cd.
UNKNOWN_DIR=/nonexistent/guard-push-unknown-dir

# One node call reads tool_name, cwd and the command (newlines in the first two become spaces).
parsed=$(node -e '
  let s = ""; process.stdin.on("data", d => s += d).on("end", () => {
    let j; try { j = JSON.parse(s); } catch { process.exit(3); }
    const one = v => String(v ?? "").replace(/[\r\n]/g, " ");
    process.stdout.write(one(j?.tool_name) + "\n" + one(j?.cwd) + "\n" + (j?.tool_input?.command ?? ""));
  });')
status=$?
if [ $status -ne 0 ]; then
  echo "guard-push: could not parse hook input; blocking to be safe." >&2
  exit 2
fi
tool_name=${parsed%%$'\n'*}; parsed=${parsed#*$'\n'}
hook_cwd=${parsed%%$'\n'*};  cmd=${parsed#*$'\n'}
[ -n "$hook_cwd" ] || hook_cwd=$PWD
cmd=${cmd//$'\r'/}

# Lower-case into REPLY, without a fork where bash has ${x,,} (bash 4+; macOS ships 3.2).
if [ "${BASH_VERSINFO[0]:-3}" -ge 4 ]; then
  eval 'lower() { REPLY=${1,,}; }'
else
  lower() { REPLY=$(printf '%s' "$1" | tr '[:upper:]' '[:lower:]'); }
fi

# Only git and gh are ever blocked. Once quotes and line continuations are removed, a command
# whose text holds neither name, in any case, cannot run them, so it is allowed without parsing.
nl=$'\n'
early=${cmd//\\$nl/}; early=${early//\`$nl/}   # `gi\<newline>t` is git
lower "${early//[\"\']/}"
lc_cmd=$REPLY
[[ $lc_cmd == *git* || $lc_cmd == *gh* ]] || exit 0

# GIT_DIR anywhere in the command (`GIT_DIR=x git push`, `$env:GIT_DIR=...`): a bare push or a
# HEAD refspec can't be resolved, so it is blocked.
git_dir_env=""
[[ $lc_cmd == *git_dir* ]] && git_dir_env=1

block() {
  echo "guard-push: BLOCKED — $1" >&2
  echo "Rule: agents never push to, merge, or review into development/main, never change labels, and never call gh api with a write method. Push only your own claude/, feature/, fix/, chore/ or ci/ branch and open a PR; the owner merges. (CLAUDE.md -> Branching and commits)" >&2
  exit 2
}

# Prints the checked-out branch, or a sentinel that fails safe (treated as protected).
# $1 = working directory, $2 = optional --git-dir (relative to $1).
current_branch() {
  local b
  if [ -n "$2" ]; then
    b=$(git -C "$1" --git-dir="$2" symbolic-ref --short -q HEAD 2>/dev/null)
  else
    b=$(git -C "$1" symbolic-ref --short -q HEAD 2>/dev/null)
  fi
  [ $? -eq 0 ] && [ -n "$b" ] || b=UNRESOLVED-BRANCH
  printf '%s' "$b"
}

# Normalise a refspec to its destination branch name (in REPLY).
dest_of() {
  local r=${1#+}
  [[ $r == *:* ]] && r=${r##*:}
  # git resolves both `refs/heads/main` and `heads/main` to the branch main.
  r=${r#refs/}; r=${r#heads/}
  REPLY=$r
}

# Absolute path as-is, otherwise relative to $2 (in REPLY).
abs_from() {
  case $1 in
    /*|[A-Za-z]:[/\\]*) REPLY=$1 ;;
    ~*) REPLY=${1/#\~/$HOME} ;;
    *)  REPLY=$2/$1 ;;
  esac
}

# Strip redirects so they don't glue onto a refspec, and so the & in 2>&1 is not a separator.
# An fd number counts only as its own word: `release-v1>x` keeps its 1.
strip_redirects() {
  printf '%s' "$1" | sed -E \
    -e 's/(^|[[:space:]])[0-9]+(>|<)/\1\2/g' \
    -e 's/\*>/>/g' \
    -e 's/&>/>/g' \
    -e 's/[<>]&([0-9]+-?|-)?/ /g' \
    -e 's/(>>?\|?|<+)[[:space:]]*[^[:space:]<>|;&()`{}]*/ /g'
}

# Old split (into SPLIT): exactly the pre-OV-254 reading, only && || ; | and newlines. Here
# `(cd X)` and `` `cd X` `` are not a `cd` (the token is `(cd`), which matches bash: a subshell or
# backtick `cd` does not move later commands. Keeping it means nothing the old hook blocked passes.
split_old() {
  local s=$1
  s=${s//&&/$nl}; s=${s//||/$nl}; s=${s//;/$nl}; s=${s//|/$nl}
  SPLIT=$s
}
# Legacy split (into SPLIT): only && || ; | and newlines; & ( ) { } ` become spaces.
split_legacy() {
  local s=$1
  s=${s//&&/$nl}; s=${s//||/$nl}; s=${s//;/$nl}; s=${s//|/$nl}
  s=${s//&/ }; s=${s//(/ }; s=${s//)/ }; s=${s//\{/ }; s=${s//\}/ }; s=${s//\`/ }
  SPLIT=$s
}
# Full split (into SPLIT): also on a single & (background, PowerShell call operator), ( ) { } and `.
split_full() {
  local s=$1
  s=${s//&&/$nl}; s=${s//||/$nl}; s=${s//;/$nl}; s=${s//|/$nl}
  s=${s//&/$nl}; s=${s//(/$nl}; s=${s//)/$nl}; s=${s//\{/$nl}; s=${s//\}/$nl}; s=${s//\`/$nl}
  SPLIT=$s
}

# Check one reading: a newline-separated list of simple commands.
check_segments() {
  local dir=$hook_cwd seg n i j k m first prog gdir gitdir cflag opt p b d r sub act ai si
  local method implicit_post
  local -a t lt positional refspecs words widx
  while IFS= read -r seg; do
    read -ra t <<< "$seg"
    n=${#t[@]}
    [ "$n" -eq 0 ] && continue
    lower "$seg"
    read -ra lt <<< "$REPLY"

    # Track `cd <dir>` (and PowerShell's Set-Location/sl/pushd/Push-Location/chdir, any case) so a
    # bare push is checked against the right checkout. The path may span several tokens if it had
    # spaces. popd/Pop-Location, and a cd-family command with no path, make the directory unknown.
    first=${lt[0]}
    case $first in
      cd|set-location|sl|pushd|push-location|chdir)
        if [ "$n" -ge 2 ]; then abs_from "${t[*]:1}" "$dir"; dir=$REPLY; else dir=$UNKNOWN_DIR; fi
        continue ;;
      popd|pop-location)
        dir=$UNKNOWN_DIR
        continue ;;
    esac

    for ((i = 0; i < n; i++)); do
      # Program name without its directory or .exe, lower-cased, so `C:\...\GH.EXE` and `GIT` count.
      prog=${lt[i]##*[/\\]}
      case $prog in *.exe|*.cmd|*.bat|*.com) prog=${prog%.*} ;; esac

      # ---- git [global opts] push ... ----
      if [ "$prog" = "git" ]; then
        # Find the push subcommand. Positional parsing breaks on quoted paths with spaces
        # (quotes are stripped), so take the first literal `push` token after `git`.
        j=-1
        for ((k = i + 1; k < n; k++)); do
          [ "${lt[k]}" = "push" ] && { j=$k; break; }
        done
        [ $j -lt 0 ] && continue

        # Resolve `git -C <dir>` and `git --git-dir <p>` / `--git-dir=<p>`. A path may span several
        # tokens if it contained spaces; it ends at the next option or at `push`.
        gdir=$dir gitdir="" cflag=""
        for ((k = i + 1; k < j; k++)); do
          case ${t[k]} in
            -C|--git-dir|--git-dir=*)
              opt=${t[k]} p=""
              [[ $opt == --git-dir=* ]] && p=${opt#--git-dir=}
              for ((m = k + 1; m < j; m++)); do
                [[ ${t[m]} == -* ]] && break
                p="${p:+$p }${t[m]}"
              done
              k=$((m - 1))
              if [ "$opt" = "-C" ]; then abs_from "$p" "$gdir"; gdir=$REPLY; else gitdir=${p:-$UNKNOWN_DIR}; fi ;;
            -c|-c*|--config-env|--config-env=*) cflag=1 ;;
          esac
        done

        positional=()
        for ((k = j + 1; k < n; k++)); do
          case ${t[k]} in
            --all|--mirror) block "git push ${t[k]} would push every branch, including development/main." ;;
            -o|--push-option|--repo|--receive-pack|--exec) k=$((k + 1)) ;;
            -*) ;;
            *) positional+=("${t[k]}") ;;
          esac
        done

        # positional[0] is the remote; the rest are refspecs.
        refspecs=("${positional[@]:1}")
        if [ ${#refspecs[@]} -eq 0 ]; then
          # `git -c` can set remote.<name>.push or push.default; GIT_DIR can point anywhere.
          if [ -n "$cflag" ] || [ -n "$git_dir_env" ]; then
            block "bare 'git push' with git -c or GIT_DIR: its target can't be read."
          fi
          b=$(current_branch "$gdir" "$gitdir")
          [[ $b =~ $PROTECTED_RE ]] && block "bare 'git push' while on '$b'."
          continue
        fi
        for r in "${refspecs[@]}"; do
          dest_of "$r"; d=$REPLY
          if [ "$d" = "HEAD" ] || [ "$d" = "@" ]; then
            if [ -n "$git_dir_env" ]; then d=UNRESOLVED-BRANCH; else d=$(current_branch "$gdir" "$gitdir"); fi
          fi
          [[ $d =~ $PROTECTED_RE ]] && block "git push refspec '$r' targets '$d'."
        done
      fi

      # ---- gh pr merge / gh pr review / label changes / gh api <write> ----
      if [ "$prog" = "gh" ]; then
        # The first two words after gh, skipping flags: -R/--repo take a value, other flags don't.
        words=() widx=()
        for ((k = i + 1; k < n && ${#words[@]} < 2; k++)); do
          case ${lt[k]} in
            -r|--repo) k=$((k + 1)) ;;
            -*) ;;
            *) words+=("${lt[k]}"); widx+=("$k") ;;
          esac
        done
        sub=${words[0]} act=${words[1]} si=${widx[0]:-$n} ai=${widx[1]:-$n}
        if [ "$sub" = "pr" ] && { [ "$act" = "merge" ] || [ "$act" = "review" ]; }; then
          block "gh pr $act is owner-only."
        fi
        if [ "$sub" = "label" ] && [[ $act =~ ^(create|edit|delete|clone)$ ]]; then
          block "gh label $act changes labels; labels are the owner's."
        fi
        if [ "$sub" = "pr" ] || [ "$sub" = "issue" ]; then
          for ((k = ai + 1; k < n; k++)); do
            case $act:${t[k]} in
              edit:--add-label|edit:--add-label=*|edit:--remove-label|edit:--remove-label=*)
                block "gh $sub edit ${t[k]%%=*} changes labels; labels are the owner's." ;;
              create:--label|create:--label=*|create:-l|create:-l*)
                block "gh $sub create ${t[k]%%=*} adds a label; labels are the owner's." ;;
            esac
          done
        fi
        if [ "$sub" = "api" ]; then
          method="" implicit_post=""
          for ((k = si + 1; k < n; k++)); do
            case ${t[k]} in
              -X|--method) method=${t[k+1]}; k=$((k + 1)) ;;
              -X*) method=${t[k]#-X} ;;
              --method=*) method=${t[k]#--method=} ;;
              -f|-F|--field|--raw-field|--input|-f*|-F*|--field=*|--raw-field=*|--input=*) implicit_post=1 ;;
            esac
          done
          lower "$method"; method=$REPLY
          if [ -n "$method" ] && [ "$method" != "get" ]; then
            block "gh api with method $method."
          fi
          if [ -z "$method" ] && [ -n "$implicit_post" ]; then
            block "gh api with -f/-F/--input defaults to POST."
          fi
        fi
      fi
    done
  done <<< "$1"
}

# Build the readings and check each distinct one. Continuations: \<newline> in Bash,
# `<newline> in PowerShell.
seen=()
check_reading() {
  local x
  for x in "${seen[@]}"; do [ "$x" = "$1" ] && return; done
  seen+=("$1")
  check_segments "$1"
}
texts=("$cmd")
if [ "$tool_name" = "PowerShell" ]; then
  # Read the escaped newline both as a space and as nothing.
  for joined in "${cmd//\`$nl/ }" "${cmd//\`$nl/}"; do
    [ "$joined" != "$cmd" ] && texts+=("$joined")
  done
else
  # Bash removes \<newline> entirely, also inside a word: `HEAD:ma\<newline>in` is HEAD:main.
  joined=${cmd//\\$nl/}
  [ "$joined" != "$cmd" ] && texts+=("$joined")
fi

for text in "${texts[@]}"; do
  plain=${text//[\"\']/}
  variants=("$plain")
  [[ $plain == *[\<\>]* ]] && variants+=("$(strip_redirects "$plain")")
  for r in "${variants[@]}"; do
    split_old "$r";    check_reading "$SPLIT"
    split_legacy "$r"; check_reading "$SPLIT"
    split_full "$r";   check_reading "$SPLIT"
  done
done

exit 0
