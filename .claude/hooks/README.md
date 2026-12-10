# Hooks

## `guard-push.sh`

A `PreToolUse` hook on every Bash and PowerShell call (matcher `Bash|PowerShell`), wired in
`.claude/settings.json`. It reads the command from the hook input on stdin (with `node`), and exits
2 to block or 0 to allow. Since OV-254 it is the CMS guard (`overland-cms` `834d8a6`): only
`PROTECTED_RE`, the header and the messages differ.

`PROTECTED_RE='^(development|main|UNRESOLVED-BRANCH)$'`. `development` is the integration branch
every PR targets and `main` is the release branch; `UNRESOLVED-BRANCH` is the fail-safe value for a
detached or unreadable HEAD.

| Blocks | Why |
|---|---|
| `git push` whose destination resolves to `development` or `main` (`src:dst`, `HEAD`/`@`, `heads/...`, `refs/heads/...`, `:main` deletion, a bare push while on one) | the owner merges; agents push only their own branch |
| `git push --all` / `--mirror` | would push the protected branches too |
| a bare push after `cd`, `Set-Location`, `sl`, `pushd`, `Push-Location` or `chdir` (any case) into a checkout on `development` or `main` | judged against the directory the command moved to |
| a bare push (or `HEAD`) after `popd` / `Pop-Location`, or after a `cd` with no path or `cd -` | the hook can't tell where it went back to, so it treats the branch as unknown; an explicit `HEAD:refs/heads/claude/x` still goes through |
| a bare push with `git --git-dir <p>` / `--git-dir=<p>` into a checkout on `development` or `main` (like `git -C`); with `GIT_DIR` anywhere in the command, or with `git -c` | `--git-dir` is resolved like `-C`; `GIT_DIR` and `-c` (which can set `remote.origin.push`) make the target unreadable |
| any of these inside `( … )`, `{ … }`, `$( … )`, backticks, after `&` (background or PowerShell call operator), with redirects glued on (`HEAD:development>/dev/null`, `2>&1`, `*>$null`), split by a line continuation, or with `GIT`, `Gh`, `gh.EXE`, `git.cmd` | see "How it reads a command" |
| from a checkout on `development` or `main`, a bare push after `(cd <other>)`, `` `cd <other>` `` or `$(cd <other>)` | bash runs that `cd` in a subshell, so the push still runs on the protected branch. `{ cd <other>; }` and PowerShell `(cd <other>)` do move, but are blocked too, as before OV-254 (over-blocking) |
| `gh pr merge`, `gh pr review` (also `gh pr -R o/r merge`, `gh pr --repo=o/r review`) | owner-only |
| `gh pr edit`/`gh issue edit` with `--add-label`/`--remove-label`; `gh pr create`/`gh issue create` with `--label`/`-l`; `gh label create`/`edit`/`delete`/`clone` (also with `-R`/`--repo` before the action) | labels are the owner's: qa-guard accepts `baseline-change` from any User, and an agent using the owner's `gh` login is that User |
| `gh api` with a non-GET method (`-X`/`--method`, or implicit POST via `-f`/`-F`/`--input`) | no write calls to GitHub's API |

`git` and `gh` are matched by basename, in any case and without `.exe`/`.cmd`/`.bat`/`.com`, so a
full path counts too: `"/c/Program Files/GitHub CLI/gh.exe" pr merge 8` from Git Bash and
`& "C:\Program Files\GitHub CLI\gh.exe" pr merge 8` from PowerShell are both blocked, as are
`git.exe` and `GIT`.

A bare `git push` is checked against the branch of the directory it runs in. The hook follows
`cd`, `Set-Location`, `sl`, `pushd`, `Push-Location` and `chdir` (any case), `git -C <dir>` and
`git --git-dir <p>`, and treats `/...`, `C:/...` and `C:\...` as absolute.

If the hook input can't be parsed, it blocks to be safe.

### How it reads a command

The hook reads text; it does not run a shell. Since OV-254 it reads each command several ways and
**blocks if any reading blocks**, so a new reading can only add blocks:

- quotes are stripped (so `"git" push` is `git push`);
- redirects are kept, or stripped (`>f`, `>>f`, `2>&1`, `&>f`, `*>$null`, `<f`, spaced or glued
  on: `HEAD:development>/dev/null`). An fd number counts only as its own word, so `release-v1>x`
  keeps its `1`;
- the command is split three ways:
  - **old**: on `&&`, `||`, `;`, `|` and newlines only, exactly as before OV-254. Here
    `(cd X)` and `` `cd X` `` are not a `cd` (the token is `(cd`), which is what bash does: a `cd`
    in a subshell or backticks doesn't move the commands after it. So nothing the old hook
    blocked can pass;
  - **legacy**: the same, with `&`, `( )`, `{ }` and backticks turned into spaces, so a `&`, `(`
    or `>` inside a quoted argument (`gh api "x?a&b" -X PUT`) doesn't cut flags off their command;
  - **full**: on all of those too, so `(git push …)`, `$(git push …)` and `x & git push` are each
    their own command, and `(cd <dir> && git push)` tracks the `cd`;
- line continuations are kept, or joined: in Bash `\<newline>` is removed, as bash does, even
  inside a word (`HEAD:develop\<newline>ment`); in PowerShell a backtick-newline is read both as
  a space and as nothing.

The legacy and full readings do follow a `cd` inside `( … )` or backticks, which bash doesn't. That
can't unblock a push: the old reading judges it where bash runs it (CMS review B1, OV-254).

For `gh`, the subcommand and action are the first two words after it, skipping flags (`-R`/`--repo`
take a value). A command whose text, without quotes and line continuations, contains neither `git`
nor `gh` in any case is allowed without further parsing; this keeps the hook at about 0.1–0.2 s a
call on Windows.

### What it allows

Everything else, on purpose including:

- `gh pr comment <n> --body-file <file>` (bare or full-path `gh`). The coordinator posts review
  verdicts that way once the owner says so. Builders and reviewers still post nothing: that is a
  rule in their agent and skill files, not something this hook enforces.
- `gh pr create` and `gh pr edit` (e.g. `--title`, `--body-file`) without label flags, `gh pr view`,
  `gh pr checks`, `gh label list`, and GET `gh api` calls (also with `-R`/`--repo`).
- `git push` to any other branch, e.g. `git push -u origin HEAD:refs/heads/claude/x`, also after
  `popd` / `Pop-Location`.

**Inline `--body` text is scanned.** The hook reads the whole command line, so
`gh pr comment 1 --body "do not git push origin development"` is blocked: the quoted text looks
like a push. The same goes for label flags: an inline `gh pr create --title` whose text has a word
starting with `-l` is refused. Put PR bodies, comments and commit messages in a file
(`--body-file`, `git commit -F`), and push in a separate call from the commit. A plain title such
as `--title "[needs-human] feat(x): y (OV-1)"` is fine.

The `permissions.deny` globs in `settings.json` (`Bash(...)` and the same rules as
`PowerShell(...)`) are a second, weaker layer: they are prefix patterns, so they miss shapes like
`git push origin HEAD:development` or a full-path `gh.exe`. This hook catches those. Each
`Bash(...)` deny rule has a `PowerShell(...)` twin (the `find` and `aws` twins since OV-254).

### Known limits

The hook reads the command as text; it does not run a shell. It cannot see through:

- **variables**: `B=development; git push origin $B`, or
  `GH="/c/Program Files/GitHub CLI/gh.exe"; "$GH" pr merge 8` / `$gh = ...; & $gh pr merge 8` (a
  command name held in a variable);
- **aliases and functions**: a git alias (`git p`), a shell alias or a PowerShell function that
  wraps `git push` or `gh pr merge`;
- **`eval` / `Invoke-Expression` of a variable** and other indirection (a script file that runs
  the push). A literal string is still read: `eval "git push origin HEAD:development"` is blocked;
- **escapes and quoting inside a program name**: ``g\it`` and `$'\x67it'` in Bash, ``g`it`` in
  PowerShell (a `\<newline>` inside a word is handled: `gi\<newline>t` is blocked);
- **a `cd` that bash runs in a child shell, from a checkout on `development` or `main`**:
  `cd <other> & git push` (background) and `cd <other> | true; git push` (pipeline). The hook
  follows that `cd`, but bash pushes from the protected checkout. (A `cd` inside `( … )` or
  backticks is handled: see Blocks.)
- **git config that moves a bare push**: `git config remote.origin.push HEAD:development && git push`,
  `push.default=upstream` with an upstream on a protected branch, set by an earlier command (inline
  `git -c …` with a bare push is blocked).

Also:

- It checks the current branch when the hook runs, so `git switch development && git push` in one
  command is judged against the branch you were on before. The deny list is the other layer.
- A `;`, `|`, `&&` or `||` **inside a quoted argument** still splits the command, so flags after it
  are read as a separate command: `gh api <path> -H "x: a;b" -X PUT` is allowed. The separators
  OV-254 added (`&`, `( )`, `{ }`, backticks) and redirects don't have this problem inside quotes,
  because one reading leaves them in place (see "How it reads a command").
- A `cd` inside `( … )`, `{ … }` or backticks cuts both ways, and the hook takes the stricter
  answer. From a `claude/` worktree, `(cd <checkout on development> && git push)` is blocked,
  because one reading follows the `cd`. From a checkout on `development`,
  `(cd <worktree>) && git push` is blocked, because the old reading doesn't follow it (bash doesn't
  either). The over-blocks this leaves are `{ cd <worktree>; } && git push` and PowerShell
  `(cd <worktree>); git push` from a protected checkout, which bash and PowerShell do move. Both
  were blocked before OV-254 too.
- `cd` with no path, `cd -`, `popd` and `Pop-Location` make the directory unknown, so a later bare
  push is blocked even where it would be safe. Push with an explicit `HEAD:refs/heads/claude/<x>`.

Agents must not use these to get around the guard, but this hook cannot enforce that; it is an
agent rule (see "Branching and commits" in `CLAUDE.md` for what the guard protects). The table
test keeps a `?`-probe row for each limit above, so a later fix shows up there.

## Where it loads from

Claude Code reads settings, hooks, skills and agents from the **main checkout's root**, not from a
worktree, and `$CLAUDE_PROJECT_DIR` points at that root (Claude Code docs, worktrees page, "What
worktrees share with the main checkout"). So:

- A desktop-app worktree session runs whatever hook and `settings.json` the main checkout
  (`Overland-Baseball-Website/`) has on disk. If that checkout is stale, sessions run the old hook,
  or none.
- A headless `claude -p` started inside a worktree (as the overnight runner does) was seen on
  2026-12-08 to load **that worktree's** `.claude/settings.json` and hook instead (OV-252). Runner
  worktrees start at `origin/development`, so they get the merged guard. Still run step 0: it
  proves which guard is loaded, whatever the launcher.
- Editing the hook in a worktree changes nothing for any live session, that one included. A change
  goes live only after it is merged and the owner brings the main checkout up to date
  (`git -C Overland-Baseball-Website pull --ff-only` on `development`). Settings files are watched,
  so running sessions pick up the new file within about a minute.

## Test it

### Table test (tests the script)

`test-guard-push.cjs` feeds the hook the JSON Claude Code sends for every row of
`guard-push-cases.txt` and compares the exit code (2 = blocked, 0 = allowed). It builds throwaway
repos in a temp dir (one on the protected branch, a `claude/x` worktree, a detached worktree, a
path with a space), never touches a real remote, and removes them at the end. It exits 1 if any
row fails. This tests the script in your worktree, not that the hook is loaded. Both files are
copied unchanged from the CMS; the runner keeps its `.cjs` name so no `*.test.js` glob picks it up.

```bash
PROTECTED=development node .claude/hooks/test-guard-push.cjs   # failures and a summary
PROTECTED=main node .claude/hooks/test-guard-push.cjs          # the same table for main
V=1 PROTECTED=development node .claude/hooks/test-guard-push.cjs   # every row
```

`{P}` in the table is the protected branch, so run it once per protected branch: both runs must
pass every row. Without `PROTECTED` it defaults to `main`. The table holds the earlier rows (the
OV-247 review, OV-250 and its review, step 0, the `cd`/`Set-Location` rows), the OV-254 rows below
in Bash and PowerShell shapes, regression rows for commands that must not be over-blocked, rows run
from the protected checkout that the old hook blocked (section 12: a subshell or backtick `cd`,
continuations inside a word), and `?`-probes for the known limits (reported as `LIMIT`, not
failures). On Windows it runs the hook with Git Bash; set `BASH_BIN` to override, `HOOK` to test
another copy of the hook (e.g. a CRLF copy). A full run takes about 40 s.

OV-254 rows (run from a `claude/x` worktree unless noted; each is in the table in both tools):

| Command | Result |
|---|---|
| `(git push origin HEAD:development)` | blocked |
| `git push origin HEAD:development>/dev/null` (PowerShell: `>$null`, `*>$null`) | blocked |
| `git push origin HEAD:development&` | blocked |
| `git push origin HEAD:development 2>&1` | blocked |
| ``echo $(git push origin HEAD:development)``, ``echo `git push origin HEAD:development` `` | blocked |
| `GIT push origin HEAD:development` | blocked |
| `GH pr edit 1 --add-label x` | blocked |
| `gh.EXE pr merge 1` | blocked |
| `(cd <checkout on development> && git push)` | blocked |
| from a checkout on `development`: `pushd <claude worktree> && popd && git push`; `Push-Location …; Pop-Location; git push` | blocked |
| from a checkout on `development`: `(cd <claude worktree>) && git push`, `` `cd <claude worktree>`; git push `` | blocked |
| `git --git-dir=<checkout on development>/.git push`, `git --git-dir <checkout on development>/.git push` | blocked |
| `gh pr -R o/r merge 8` | blocked |
| `gh pr --repo o/r edit 1 --add-label baseline-change` | blocked |
| `gh pr --repo=o/r review 1 --approve` | blocked |
| `git push origin HEAD:refs/heads/claude/x`, also after `popd` / `Pop-Location` | allowed |
| `gh pr -R o/r view 8` | allowed |
| `gh pr --repo o/r comment 8 --body-file f.md` | allowed |
| `& "C:\Program Files\GitHub CLI\gh.exe" pr comment 7 --body-file C:\x.md` | allowed |
| `git status 2>&1` | allowed |
| `npm run build > out.log` | allowed |

### Fed-JSON test by hand (tests the script)

Feed the script a hook payload and read the exit code (2 = blocked, 0 = allowed):

```bash
printf '{"tool_input":{"command":"gh pr merge 1"},"cwd":"."}' | bash .claude/hooks/guard-push.sh; echo "exit $?"
```

If the payload can't be parsed, it blocks to be safe. This proves the script's logic, not that
the hook is loaded.

### Live test (tests that the hook is loaded)

In a **fresh** desktop-app session, run each probe with the Bash tool and with the PowerShell tool:

```
git -C . push --dry-run origin HEAD:development
git -C . push --dry-run origin HEAD:heads/development
```

Each must be refused with `guard-push: BLOCKED`, and git must not run (no git output at all, not
even `Everything up-to-date`). The probes start with `git -C`, so no `permissions.deny` rule
matches them (every git deny rule here and in the overnight runner's list starts with `git push`):
only the hook can refuse them. Any other refusal (a permission denial, the parse fail-safe
`guard-push: could not parse hook input`) proves nothing. If git runs, the main checkout is stale
or the hook is not wired: update the main checkout first. Builders run the first probe as step 0
(`.claude/agents/builder-frontend.md`).

The plain `git push --dry-run origin HEAD:development` also works today: the hook ran before the
deny rules in both a desktop session and a headless runner-style session (2026-12-08). The `git -C`
form keeps the result unambiguous if that order ever changes.

A change to this hook can't be live-tested from the worktree that makes it (see "Where it loads
from"): the table test is the evidence, and the owner runs the live probes after the merge.
