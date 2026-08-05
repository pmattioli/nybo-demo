#!/usr/bin/env node
// ---------------------------------------------------------------------------
// nybo live-demo engine for the `task-due-dates` feature.
//
// This is the staging engine behind DEMO MODE (see the DEMO MODE block in the
// project CLAUDE.md). In a demo you type the real nybo slash commands
// (/nybo-plan, /nybo-run, /nybo-verify, /nybo-curate, /nybo-ship) and the agent
// runs the matching phase here — instant + deterministic instead of minutes of
// live agent reasoning. Real nybo-format artifacts are produced; only the
// deliberation is skipped.
//
// You can also drive it directly:
//   node .demo/demo.mjs reset|plan|run|verify|curate|ship|all|status
// ---------------------------------------------------------------------------
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const DEMO = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(DEMO, "..");
const FEATURE = "task-due-dates";
const TODAY = "2026-07-06"; // demo "today" — matches the seeded overdue date

const BEFORE = join(DEMO, "before");
const AFTER = join(DEMO, "after");
const ARTIFACTS = join(DEMO, "artifacts", FEATURE);
const DOCS = join(ROOT, "docs", FEATURE);

const SOURCE_FILES = [
  "server.js",
  "src/api.js",
  "src/App.jsx",
  "src/components/NewTaskForm.jsx",
  "src/components/TaskItem.jsx",
  "src/components/Sidebar.jsx",
  "src/styles.css",
];

const FEATURE_CHANGELOG = "FEATURE_CHANGELOG.md";
const CHANGELOG = "CHANGELOG.md";

const PLAN_DOCS = [
  "spec/requirement.md",
  "spec/spec.md",
  "feat/00-overview.md",
  "feat/01-plan-01-server-duedate-field.md",
  "feat/01-plan-02-frontend-duedate-ui.md",
  "feat/01-plan-03-styles-duedate.md",
  "run-plan.json",
];
const RUN_DOCS = ["feat/99-progress.md"];
const VERIFY_DOCS = [
  "feat/10-verify.md",
  "evidence/build.log",
  "evidence/test-results.txt",
  "evidence/diff-summary.md",
  "suggestions.md",
];
const CURATE_DOCS = ["curate-report.md"];

// -- output helpers ---------------------------------------------------------
const g = (s) => `\x1b[32m${s}\x1b[0m`;
const c = (s) => `\x1b[36m${s}\x1b[0m`;
const b = (s) => `\x1b[1m${s}\x1b[0m`;
const dim = (s) => `\x1b[2m${s}\x1b[0m`;

function banner(agent, model) {
  console.log(c(`▶ nybo · ${agent} agent`) + dim(`  (${model})`));
}
function bullet(s) {
  console.log(dim("   • ") + s);
}
function gate(phase, next) {
  console.log(g(`✓ phase gate passed: ${phase}`) + (next ? dim(`   → next: ${next}`) : ""));
}

// -- fs helpers -------------------------------------------------------------
function copy(from, to) {
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to);
}
function copyDocs(list) {
  for (const rel of list) copy(join(ARTIFACTS, rel), join(DOCS, rel));
}
function applySources(root) {
  for (const rel of SOURCE_FILES) copy(join(root, rel), join(ROOT, rel));
}
function writeStatus(status, extra = {}) {
  const lines = [
    `feature: ${FEATURE}`,
    `status: ${status}`,
    `profile: code`,
    `action_type: ADD`,
    `created_at: "${TODAY}"`,
  ];
  if (extra.curated_at) lines.push(`curated_at: "${extra.curated_at}"`);
  if (extra.shipped_at) lines.push(`shipped_at: "${extra.shipped_at}"`);
  lines.push(`compact: true`);
  lines.push(`notes: Single atomic spec — data model, form, chip, overdue view ship together.`);
  mkdirSync(DOCS, { recursive: true });
  writeFileSync(join(DOCS, "status.yaml"), lines.join("\n") + "\n");
}
function readStatus() {
  const p = join(DOCS, "status.yaml");
  if (!existsSync(p)) return null;
  const m = readFileSync(p, "utf8").match(/^status:\s*(.+)$/m);
  return m ? m[1].trim() : "unknown";
}
function codeApplied() {
  return readFileSync(join(ROOT, "server.js"), "utf8").includes("isValidDueDate");
}

// -- ROADMAP helpers --------------------------------------------------------
// Replace the body between a pair of `<!-- nybo:managed:start|end:<name> -->`
// markers. Idempotent: always overwrites the block with `inner`, so re-running
// curate never duplicates entries.
const ROADMAP = join(ROOT, "ROADMAP.md");
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function setManagedBlock(text, name, inner) {
  const start = `<!-- nybo:managed:start:${name} -->`;
  const end = `<!-- nybo:managed:end:${name} -->`;
  const re = new RegExp(escapeRe(start) + "[\\s\\S]*?" + escapeRe(end));
  return text.replace(re, `${start}\n${inner}${end}`);
}
// Curate routes the two suggestions.md follow-ups named in curate-report.md
// into the managed blocks: S006 (CI test gate) → tech-debt, S001 (inline
// editing) → milestones.
function routeFollowUpsToRoadmap() {
  if (!existsSync(ROADMAP)) return false;
  let text = readFileSync(ROADMAP, "utf8");
  text = setManagedBlock(
    text,
    "tech-debt",
    "## Tech Debt\n\n" +
      "- [ ] Add `node:test` so the `dueDate` validation contract is gated in CI. " +
      "_(task-due-dates · suggestions S006)_\n",
  );
  text = setManagedBlock(
    text,
    "milestones",
    "## Milestones\n\n" +
      "- [ ] Inline due-date editing — PATCH already supports it. " +
      "_(task-due-dates · suggestions S001)_\n",
  );
  writeFileSync(ROADMAP, text);
  return true;
}
// Non-git reset path restores the empty placeholders (git checkout handles the
// tracked file on the git path).
function resetRoadmap() {
  if (!existsSync(ROADMAP)) return;
  let text = readFileSync(ROADMAP, "utf8");
  text = setManagedBlock(text, "tech-debt", "## Tech Debt\n\nNo tech debt items recorded.\n");
  text = setManagedBlock(text, "known-broken", "## Known Broken Areas\n\nNone recorded.\n");
  text = setManagedBlock(
    text,
    "milestones",
    "## Milestones\n\n_No milestones defined yet. Add to roadmap manually._\n",
  );
  writeFileSync(ROADMAP, text);
}

// -- domain memory helpers --------------------------------------------------
// The two conventions confirmed in curate-report.md, filed into the existing
// domain files in canonical `- [ID] rule` + metadata-comment shape (matches
// the schema real nybo validates: id, added, feature, confidence, verified).
const DOMAIN_CONVENTIONS = [
  {
    file: ".nybo/memory/domains/api.md",
    id: "API-002",
    rule:
      "Nullable field validators follow the isValidX(v) shape and treat `undefined` as " +
      "`null` (see isValidPriority, isValidDueDate). Reuse the same helper across POST and " +
      "PATCH handlers rather than duplicating the check.",
    confidence: "high",
  },
  {
    file: ".nybo/memory/domains/frontend.md",
    id: "FE-005",
    rule:
      "Derive time-relative flags (e.g. overdue) on render via a shared helper (isOverdue " +
      "in App.jsx) instead of persisting them, so they can never go stale.",
    confidence: "high",
  },
];
// Insert `bullet` at the end of the `## Conventions` section (before the next
// `## ` heading). Idempotent: keyed on the convention id, so re-running curate
// never duplicates. Returns count of files actually written.
function fileMemoryConventions() {
  let filed = 0;
  for (const conv of DOMAIN_CONVENTIONS) {
    const p = join(ROOT, conv.file);
    if (!existsSync(p)) continue;
    const orig = readFileSync(p, "utf8");
    if (orig.includes(`[${conv.id}]`)) continue; // already filed
    // Match the file's own line ending (git may check these out as CRLF on Windows).
    const nl = orig.includes("\r\n") ? "\r\n" : "\n";
    const bullet =
      `- [${conv.id}] ${conv.rule}${nl}` +
      `<!-- added: ${TODAY} | feature: ${FEATURE} | confidence: ${conv.confidence} | verified: ${TODAY} -->${nl}`;
    // Insert at the end of the `## Conventions` section, before the next `## `.
    const re = /(## Conventions(?:\r?\n)[\s\S]*?)(\r?\n## )/;
    let out;
    if (re.test(orig)) {
      out = orig.replace(re, (_m, before, nextHeading) => {
        return `${before.replace(/\s+$/, "")}${nl}${nl}${bullet}${nextHeading}`;
      });
    } else {
      out = orig.replace(/(## Conventions\r?\n)/, `$1${nl}${bullet}`);
    }
    if (out !== orig) {
      writeFileSync(p, out);
      filed++; // count only a real write
    }
  }
  return filed;
}
// Non-git reset path strips the filed conventions back out (git checkout
// handles the tracked files on the git path).
function resetDomainMemory() {
  for (const conv of DOMAIN_CONVENTIONS) {
    const p = join(ROOT, conv.file);
    if (!existsSync(p)) continue;
    let text = readFileSync(p, "utf8");
    const nl = text.includes("\r\n") ? "\r\n" : "\n";
    const re = new RegExp(`(?:\\r?\\n)*- \\[${conv.id}\\][\\s\\S]*?-->\\r?\\n`);
    text = text.replace(re, nl);
    writeFileSync(p, text);
  }
}

// -- git helpers (all no-ops when this isn't a git repo) --------------------
const BRANCH = "feat/task-due-dates";
const MAIN = "main";
function isGit() {
  return existsSync(join(ROOT, ".git"));
}
function git(args, capture = false) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "ignore"] : ["ignore", "ignore", "ignore"],
  });
}
function gitOk(args) {
  try {
    git(args);
    return true;
  } catch {
    return false;
  }
}
function branchExists(name) {
  return gitOk(["rev-parse", "--verify", "--quiet", name]);
}
function currentBranch() {
  try {
    return git(["rev-parse", "--abbrev-ref", "HEAD"], true).trim();
  } catch {
    return null;
  }
}
function hasGh() {
  try {
    execFileSync("gh", ["--version"], { stdio: ["ignore", "ignore", "ignore"] });
    return true;
  } catch {
    return false;
  }
}

// -- phases -----------------------------------------------------------------
function reset() {
  if (isGit()) {
    // Git owns restoration of tracked files (gets line endings right). Leave the
    // feature branch, discard its working changes, delete it, then remove the
    // untracked feature debris. (Committed scaffolding is identical on main and
    // the feature branch, so switching never disturbs it.)
    gitOk(["checkout", "-f", MAIN]);
    if (branchExists(BRANCH)) gitOk(["branch", "-D", BRANCH]);
    rmSync(DOCS, { recursive: true, force: true });
    rmSync(join(ROOT, CHANGELOG), { force: true });
  } else {
    applySources(BEFORE);
    copy(join(BEFORE, FEATURE_CHANGELOG), join(ROOT, FEATURE_CHANGELOG));
    rmSync(join(ROOT, CHANGELOG), { force: true });
    rmSync(DOCS, { recursive: true, force: true });
    resetRoadmap();
    resetDomainMemory();
  }
  console.log(g("✓ reset") + ` — repo is in the BEFORE state; ${b(FEATURE)} is absent.`);
  if (isGit()) bullet(`On branch ${b(MAIN)}, working tree clean.`);
  bullet("The app is a plain task manager — no due dates, no Overdue view.");
}

function plan() {
  banner("planning", "Opus 4.7");
  bullet("Read requirement.md → drafted spec, use cases, and 3-task plan (T1 server, T3 styles, T2 frontend).");
  copyDocs(PLAN_DOCS);
  writeStatus("planned");
  bullet(`Wrote ${b("docs/" + FEATURE + "/")}spec/{requirement,spec}.md · feat/00-overview · feat/01-plan-0{1,2,3} · run-plan.json`);
  bullet("Code untouched — planning only.  status: " + b("planned"));
  gate("PLAN", "/nybo-run");
}

function run() {
  banner("executor", "Sonnet 4.6");
  if (isGit() && currentBranch() !== BRANCH) {
    if (branchExists(BRANCH)) gitOk(["checkout", BRANCH]);
    else gitOk(["checkout", "-b", BRANCH]);
    bullet(`Created feature branch ${b(BRANCH)} from ${MAIN}.`);
  }
  bullet("Implemented the run-plan (TDD): T1 server field + validation, T3 chip styles, T2 date input / chip / Overdue view.");
  applySources(AFTER);
  copyDocs(RUN_DOCS);
  writeStatus("in-progress");
  bullet(`Edited ${SOURCE_FILES.length} files; wrote feat/99-progress.md.`);
  bullet("Refresh the app: due-date picker, date chips, red overdue seed task, and the Overdue view are live.  status: " + b("in-progress"));
  gate("RUN", "/nybo-verify");
}

function verify() {
  banner("guardian", "Haiku 4.5");
  bullet("Ran build + syntax check; walked all 8 test cases; captured the diff.");
  copyDocs(VERIFY_DOCS);
  writeStatus("pr-ready", { curated_at: TODAY });
  bullet("Wrote evidence/{build.log,test-results.txt,diff-summary.md} · feat/10-verify.md · suggestions.md");
  bullet("build: PASS · node --check: PASS · 8/8 manual TCs: PASS.  status: " + b("pr-ready"));
  gate("VERIFY", "/nybo-curate");
}

function curate() {
  banner("curator", "Opus 4.7");
  bullet("Extracted reusable knowledge from the diff.");
  copyDocs(CURATE_DOCS);
  writeStatus("curated", { curated_at: TODAY });
  bullet("Wrote curate-report.md.");
  const filed = fileMemoryConventions();
  bullet(
    filed > 0
      ? `Filed ${filed} conventions into domain memory (api.md → API-002 · frontend.md → FE-005).`
      : "Conventions already in domain memory — no change.",
  );
  const routed = routeFollowUpsToRoadmap();
  bullet(
    (routed
      ? "Routed 2 follow-ups to ROADMAP.md (tech-debt: node:test CI gate · milestones: inline due-date editing)."
      : "No ROADMAP.md found — follow-ups noted in curate-report.md only.") +
      "  status: " + b("curated"),
  );
  gate("CURATE", "/nybo-ship");
}

// Real nybo-ship (step 4/4a) builds the PR body itself — Summary / changes /
// testing / a fenced quality-report gauge block — instead of `gh pr create
// --fill` (which derives the title from the branch and the body from the commit
// list). Mirror that here so the demo's PR matches what nybo actually opens.
const PR_TITLE = "feat(task-due-dates): optional due dates + overdue view";

// Size gauge from real churn: S <200 · M 200–600 · L 600–1500 · XL >1500 LOC.
function sizeGauge(shortstat) {
  const ins = Number((shortstat.match(/(\d+) insertion/) || [])[1] || 0);
  const del = Number((shortstat.match(/(\d+) deletion/) || [])[1] || 0);
  const churn = ins + del;
  const label = churn < 200 ? "S" : churn <= 600 ? "M" : churn <= 1500 ? "L" : "XL";
  const emoji = churn < 200 ? "🟢" : churn <= 600 ? "🟡" : "🟡";
  return { label, emoji };
}

function buildPrBody(nFiles, shortstat) {
  const size = sizeGauge(shortstat);
  return `## Summary
- Add an optional \`dueDate\` to tasks (ISO \`YYYY-MM-DD\` or \`null\`), set at create time.
- Surface each task's due date as a compact chip; overdue tasks render in red.
- Add an **Overdue** sidebar view with a live count (\`dueDate < today && !done\`).
- Server validates \`dueDate\` on \`POST\`/\`PATCH\`, rejecting malformed values with HTTP 400.

## Backend Changes
- \`server.js\`: \`dueDate\` on the task schema + \`isValidDueDate()\` validation on \`POST /api/tasks\` and \`PATCH /api/tasks/:id\` (400 on malformed).
- \`src/api.js\`: \`createTask()\` sends \`dueDate\`.

## Frontend Changes
- \`NewTaskForm.jsx\`: \`<input type="date">\` for the due date.
- \`TaskItem.jsx\`: due-date chip with overdue styling.
- \`App.jsx\`: \`isOverdue()\` helper + Overdue filter and live count.
- \`Sidebar.jsx\`: Overdue nav item.
- \`styles.css\`: \`.due-input\`, \`.due-date\`, \`.due-date.overdue\`.

## Automated Testing
- No automated test runner is configured — 8/8 acceptance test cases verified manually (see \`docs/${FEATURE}/evidence/test-results.txt\`). Build (vite, 36 modules) and \`node --check server.js\` both pass.

<!-- quality-report:start -->
## Quality

| Metric | Gauge | Value |
|---|---|---|
| Build | 🟢 | PASS — vite, 36 modules |
| Syntax | 🟢 | PASS — \`node --check server.js\` |
| Tests (acceptance) | 🟢 | 8/8 manual TCs PASS |
| Size (LOC changed) | ${size.emoji} | ${size.label} — ${nFiles} files, ${shortstat || "n/a"} |
| Security | 🟢 | 0 issues — \`dueDate\` validated server-side |
| Coverage | — | n/a — no coverage tool configured |
| Complexity | — | n/a — no linter configured |
| Test/code ratio | 🔴 | <0.2 — no automated tests (manual only) |

**Verdict:** 🟡 — ships cleanly; the only flag is the absence of an automated test gate (tracked as tech-debt in \`ROADMAP.md\`).
<!-- quality-report:end -->

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)`;
}

function ship() {
  banner("executor", "Sonnet 4.6");
  copy(join(AFTER, CHANGELOG), join(ROOT, CHANGELOG));
  copy(join(AFTER, FEATURE_CHANGELOG), join(ROOT, FEATURE_CHANGELOG));
  writeStatus("shipped", { curated_at: TODAY, shipped_at: TODAY });
  bullet("Updated CHANGELOG.md + FEATURE_CHANGELOG.md catalog; marked spec shipped.");

  if (!isGit()) {
    bullet(dim("(Not a git repo — commit/PR skipped. `git init` to demo the real PR flow.)"));
    gate("SHIP", null);
    console.log(g("\n✓ task-due-dates shipped.") + " Feature lifecycle complete.");
    return;
  }

  if (currentBranch() !== BRANCH && branchExists(BRANCH)) gitOk(["checkout", BRANCH]);
  git(["add", "-A"]);
  git([
    "commit", "-q",
    "-m", "feat(task-due-dates): optional due dates + overdue view",
    "-m",
    "Adds a nullable dueDate to the task model (server validation on POST/PATCH), a " +
      "date picker in the create form, a per-row due chip, red overdue highlighting, " +
      "and an Overdue sidebar view with a live count.\n\nCloses task-due-dates.",
  ]);
  const sha = git(["rev-parse", "--short", "HEAD"], true).trim();
  const stat = git(["diff", "--stat", `${MAIN}..${BRANCH}`], true).trimEnd();
  const nFiles = git(["diff", "--name-only", `${MAIN}..${BRANCH}`], true)
    .trim().split("\n").filter(Boolean).length;
  const shortstat = git(["diff", "--shortstat", `${MAIN}..${BRANCH}`], true).trim();
  bullet(`Committed ${b(sha)} on ${b(BRANCH)} (${nFiles} files).  status: ${b("shipped")}`);

  console.log("");
  console.log(c("▶ nybo · ship → pull request"));
  const remote = git(["remote"], true).trim();
  if (remote && hasGh()) {
    // Real path — only taken when a remote is configured and gh is installed.
    // Report what actually happened: gitOk returns false when the push is
    // rejected (e.g. no write access / 403), so never claim a push that didn't
    // land, and skip the PR attempt that would only fail with "no commits".
    const pushed = gitOk(["push", "-u", "origin", BRANCH]);
    if (!pushed) {
      bullet(dim("push rejected (no write access to the remote?) — commit is local only; PR skipped. Push manually once you have access, then `gh pr create`."));
    } else {
      try {
        execFileSync(
          "gh",
          ["pr", "create", "--title", PR_TITLE, "--body", buildPrBody(nFiles, shortstat), "--head", BRANCH, "--base", MAIN],
          { cwd: ROOT, stdio: ["ignore", "ignore", "ignore"] },
        );
        bullet("Pushed and opened PR via gh (nybo-ship quality-report body).");
      } catch {
        bullet(dim("Pushed, but gh pr create failed — open the PR manually."));
      }
    }
  } else {
    bullet(dim("No remote / gh CLI here — simulating push + PR (the commit above is real)."));
  }

  const line = (k, v) => console.log(dim("  │ ") + k.padEnd(13) + v);
  console.log(dim("  ┌ Pull Request ── ") + b(`${BRANCH} → ${MAIN}`));
  line("Title", "feat(task-due-dates): optional due dates + overdue view");
  line("Commit", sha);
  line("Files", `${nFiles} changed`);
  console.log(dim("  │"));
  console.log(dim("  │ ") + b("Quality Report"));
  line("  build", g("PASS") + dim(" (vite, 36 modules)"));
  line("  syntax", g("PASS") + dim(" (node --check server.js)"));
  line("  tests", g("8/8") + dim(" manual TCs PASS"));
  line("  conventions", g("upheld") + dim(" (api validators · frontend derived state)"));
  line("  security", g("PASS") + dim(" (dueDate validated server-side)"));
  console.log(dim("  └"));
  console.log(stat.split("\n").map((l) => dim("  ") + l).join("\n"));

  gate("SHIP", null);
  console.log(g("\n✓ task-due-dates shipped.") + " Feature lifecycle complete.");
}

function status() {
  const s = readStatus();
  const applied = codeApplied();
  console.log(b(`nybo-demo · ${FEATURE}`));
  console.log(`  spec status : ${s ? g(s) : dim("(not planned yet)")}`);
  console.log(`  code applied: ${applied ? g("yes") : dim("no (before state)")}`);
  const phase = !s ? "reset (before)" : !applied ? "planned" : s;
  console.log(`  phase       : ${b(phase)}`);
  if (isGit()) console.log(`  git branch  : ${b(currentBranch() || "?")}`);
}

// -- dispatch ---------------------------------------------------------------
const cmd = process.argv[2] || "status";
const steps = {
  reset,
  plan,
  run,
  verify,
  curate,
  ship,
  status,
  all() {
    reset();
    plan();
    run();
    verify();
    curate();
    ship();
  },
};

if (!steps[cmd]) {
  console.error(`Unknown command: ${cmd}`);
  console.error("Usage: node .demo/demo.mjs <reset|plan|run|verify|curate|ship|all|status>");
  process.exit(1);
}
steps[cmd]();
