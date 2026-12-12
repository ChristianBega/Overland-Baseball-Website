#!/usr/bin/env node
// Table test for guard-push.sh (OV-254). Feeds the hook the JSON Claude Code sends, one case per
// row of guard-push-cases.txt, and compares the exit code: 2 = blocked (B), 0 = allowed (A).
// It tests the script in this checkout, not that the hook is loaded (that is builder step 0).
//
//   node .claude/hooks/test-guard-push.cjs            # every row; prints failures and a summary
//   V=1 node .claude/hooks/test-guard-push.cjs        # print every row
//
// Env: PROTECTED  the repo's protected branch for {P} (default main; voice-cms chris/release-v1,
//                 website development)
//      HOOK       hook path (default: guard-push.sh next to this file)
//      CASES      cases file (default: guard-push-cases.txt next to this file)
//      BASH_BIN   bash to run the hook with (default: Git Bash on Windows, else bash)
//
// It builds throwaway repos in a temp dir (removed at the end) and never touches a real remote:
//   {M} repo on {P}, {X} worktree of it on claude/x, {D} detached worktree, {S} repo on {P} whose
//   path has a space. {Mbs} is {M} with backslashes; {P1}{P2} is {P} cut in two; <NL> is a newline. Exit 1 if any non-probe row fails.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const P = process.env.PROTECTED || 'main';
const hook = path.resolve(process.env.HOOK || path.join(__dirname, 'guard-push.sh'));
const casesFile = path.resolve(process.env.CASES || path.join(__dirname, 'guard-push-cases.txt'));
const BASH = process.env.BASH_BIN ||
  (process.platform === 'win32' ? 'C:/Program Files/Git/bin/bash.exe' : 'bash');

const fwd = p => p.replace(/\\/g, '/');
const root = fwd(fs.mkdtempSync(path.join(process.env.GUARD_TEST_TMP || os.tmpdir(), 'guard-push-')));
const dirs = { M: `${root}/M`, X: `${root}/X`, D: `${root}/D`, S: `${root}/S p` };

function git(args, cwd) {
  const r = spawnSync('git', ['-c', 'user.email=t@example.invalid', '-c', 'user.name=t',
    '-c', 'init.defaultBranch=x', ...args], { cwd, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout.trim();
}
function repoOn(dir) {
  fs.mkdirSync(dir, { recursive: true });
  git(['init', '-q'], dir);
  git(['symbolic-ref', 'HEAD', `refs/heads/${P}`], dir);
  fs.writeFileSync(path.join(dir, 'a'), 'a\n');
  git(['add', 'a'], dir);
  git(['commit', '-qm', 'init'], dir);
  git(['remote', 'add', 'origin', `${root}/bare.git`], dir);
}

let pass = 0, fail = 0, gaps = 0, rows = 0;
try {
  git(['init', '-q', '--bare', `${root}/bare.git`], root);
  repoOn(dirs.M);
  repoOn(dirs.S);
  git(['worktree', 'add', '-q', '-b', 'claude/x', dirs.X], dirs.M);
  git(['worktree', 'add', '-q', '--detach', dirs.D], dirs.M);
  const on = d => git(['rev-parse', '--abbrev-ref', 'HEAD'], d);
  console.log(`protected {P}=${P}; M on ${on(dirs.M)}, X on ${on(dirs.X)}, D on ${on(dirs.D)}, S on ${on(dirs.S)}`);

  const subst = s => s
    .replace(/\{Mbs\}/g, dirs.M.replace(/\//g, '\\'))
    .replace(/\{M\}/g, dirs.M).replace(/\{X\}/g, dirs.X).replace(/\{D\}/g, dirs.D)
    .replace(/\{S\}/g, dirs.S).replace(/\{P\}/g, P)
    // {P1}{P2} = {P} cut in two, to split the branch name itself (a continuation inside a word)
    .replace(/\{P1\}/g, P.slice(0, Math.ceil(P.length / 2))).replace(/\{P2\}/g, P.slice(Math.ceil(P.length / 2)))
    .replace(/<NL>/g, '\n'); // <NL> in the table is a newline in the command
  const run = (input, cwd) => spawnSync(BASH, [hook], { input, cwd, encoding: 'utf8' });

  for (const line of fs.readFileSync(casesFile, 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('#')) continue;
    // Row: <expect> <cwd> <tool> <command>, the first three separated by spaces or tabs.
    const m = line.match(/^(\S+)\s+(\S+)\s+(\S+)\s+(.+)$/);
    const [, exp, cw, tool, raw] = m || [];
    const cwd = dirs[cw];
    if (!m || !cwd || !/^\??[AB]$/.test(exp) || !/^(Bash|PowerShell)$/.test(tool)) {
      throw new Error(`bad row: ${line}`);
    }
    const command = subst(raw);
    const r = run(JSON.stringify({ session_id: 't', hook_event_name: 'PreToolUse', tool_name: tool,
      cwd, tool_input: { command } }), cwd);
    const got = r.status === 2 ? 'B' : r.status === 0 ? 'A' : `exit${r.status}`;
    const probe = exp.startsWith('?');
    const want = exp.replace('?', '');
    const ok = got === want;
    const shown = command.replace(/\n/g, '<NL>');
    rows++;
    if (probe) {
      if (!ok) gaps++;
      if (!ok || process.env.V) console.log(`${ok ? 'ok   ' : 'LIMIT'} [${tool[0]} ${cw}] want ${want} got ${got}  ${shown}`);
      continue;
    }
    ok ? pass++ : fail++;
    if (!ok || process.env.V) {
      console.log(`${ok ? 'ok   ' : 'FAIL '} [${tool[0]} ${cw}] want ${want} got ${got}  ${shown}` +
        (ok ? '' : `  | ${(r.stderr || '').split('\n')[0]}`));
    }
  }
  // Unparseable hook input must block.
  rows++;
  const u = run('not json', dirs.X);
  if (u.status === 2) pass++; else { fail++; console.log(`FAIL  unparseable input: exit ${u.status}`); }
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
console.log(`\n${hook}\n${pass}/${pass + fail} rows pass (${rows} rows; known-limit probes still open: ${gaps})`);
process.exit(fail ? 1 : 0);
