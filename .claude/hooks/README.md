# Hooks

## `guard-push.sh`

A `PreToolUse` hook on every Bash and PowerShell call (matcher `Bash|PowerShell`), wired in
`.claude/settings.json`. It reads the command from the hook input on stdin (with `node`), and exits
2 to block or 0 to allow. It matches the voice-cms guard (`ab9849b`) plus the `heads/` fix (OV-252);
only `PROTECTED_RE` and the messages differ.

`PROTECTED_RE='^(development|main|UNRESOLVED-BRANCH)$'`. `development` is the integration branch
every PR targets and `main` is the release branch; `UNRESOLVED-BRANCH` is the fail-safe value for a
detached or unreadable HEAD.

| Blocks | Why |
|---|---|
| `git push` whose destination resolves to `development` or `main` (`src:dst`, `HEAD`/`@`, `heads/...`, `refs/heads/...`, `:main` deletion, a bare push while on one) | the owner merges; agents push only their own branch |
| `git push --all` / `--mirror` | would push the protected branches too |
| `gh pr merge`, `gh pr review` | owner-only |
| `gh pr edit`/`gh issue edit` with `--add-label`/`--remove-label`; `gh pr create`/`gh issue create` with `--label`/`-l`; `gh label create`/`edit`/`delete`/`clone` | labels are the owner's: qa-guard accepts `baseline-change` from any User, and an agent using the owner's `gh` login is that User |
| `gh api` with a non-GET method (`-X`/`--method`, or implicit POST via `-f`/`-F`/`--input`) | no write calls to GitHub's API |

`git` and `gh` are matched by basename, so a full path counts too: `"/c/Program Files/GitHub CLI/gh.exe" pr merge 8`
from Git Bash and `& "C:\Program Files\GitHub CLI\gh.exe" pr merge 8` from PowerShell are both
blocked, as is `git.exe`.

A bare `git push` is checked against the branch of the directory it runs in. The hook follows
`cd`, `Set-Location`, `sl`, `pushd`, `Push-Location` and `chdir` (any case) and `git -C <dir>`, and
treats `/...`, `C:/...` and `C:\...` as absolute.

### What it allows

Everything else, on purpose including:

- `gh pr comment <n> --body-file <file>` (bare or full-path `gh`). The coordinator posts review
  verdicts that way once the owner says so. Builders and reviewers still post nothing: that is a
  rule in their agent and skill files, not something this hook enforces.
- `gh pr create` and `gh pr edit` (e.g. `--title`, `--body-file`) without label flags, `gh pr view`,
  `gh pr checks`, `gh label list`, and GET `gh api` calls.
- `git push` to any other branch, e.g. `git push -u origin HEAD:refs/heads/claude/x`.

**Inline `--body` text is scanned.** The hook reads the whole command line, so
`gh pr comment 1 --body "do not git push origin development"` is blocked: the quoted text looks
like a push. The same goes for label flags: an inline `gh pr create --title` whose text has a word
starting with `-l` is refused. Put PR bodies, comments and commit messages in a file
(`--body-file`, `git commit -F`). A plain title such as `--title "[needs-human] feat(x): y (OV-1)"`
is fine.

The `permissions.deny` globs in `settings.json` (`Bash(...)` and the same rules as
`PowerShell(...)`) are a second, weaker layer: they are prefix patterns, so they miss shapes like
`git push origin HEAD:development` or a full-path `gh.exe`. This hook catches those.

### Known limits

The hook reads the command as text; it does not run a shell. So it cannot see through:

- a command name held in a variable: `GH="/c/Program Files/GitHub CLI/gh.exe"; "$GH" pr merge 8`
  (or `$gh = ...; & $gh pr merge 8` in PowerShell);
- command substitution (`$(...)`), aliases, functions, `eval`/`Invoke-Expression`, or a script file
  that runs the command;
- `popd`/`Pop-Location`: the hook does not track the directory stack, so after
  `pushd <dir> && popd` it still checks a later bare `git push` against `<dir>`, not the directory
  `popd` returned to. Use `git -C <dir>` or an explicit refspec instead of a bare push after `popd`.

Agents must not use these to get around the guard, but this hook cannot enforce that; it is an
agent rule (see "Branching and commits" in `CLAUDE.md` for what the guard protects).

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

### Fed-JSON test (tests the script)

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
