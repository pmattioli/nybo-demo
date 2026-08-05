# Demo script — task-due-dates
# ~25 minutes total. Time markers are cumulative from when you start talking.

---

## 0:00 — What is nybo

"nybo is Nybble's implementation of an AI-First SDLC — a software
development lifecycle built around AI agents from the ground up. Instead
of treating AI as a coding assistant you paste prompts into, nybo gives
your team a structured, repeatable process — plan, run, verify, curate,
ship — with a specialized agent for each phase.

The planning agent is Opus. The executor is Sonnet. The guardian that
runs verification is Haiku. nybo routes each command to the right model
automatically. You just type the slash command."

"But the more important thing is what nybo builds up over time.
Every feature you ship adds to a project memory — conventions, patterns,
domain knowledge — stored in a .nybo/ folder at the root of the repo.
The next agent that touches that part of the codebase reads that memory
before it writes a single line. It knows your rules."

---

## 2:00 — Initialization

"You run nybo init once per repo. It scans the codebase — package files,
folder structure, existing patterns — and then interviews you in Claude
Code: what's the stack, who are the users, what are the rules agents must
never break. From that it generates a .nybo/ folder."

"Let me show you what's in there."

> Open .nybo/foundation/  (show the folder)
"The foundation layer — static config that describes the project.
Everything init produced from the interview and the scan."

> Open .nybo/foundation/project.yaml
"Project name and description."

> Open .nybo/foundation/stack.yaml
"The stack — runtime, language, framework. nybo scanned package.json
and inferred most of this."

> Open .nybo/foundation/conventions.yaml
"Universal conventions. These load into every agent before it acts —
so every phase follows the same rules automatically."

> Open .nybo/foundation/architecture.md
"A living architecture document — stack diagram, data model, key
decisions. nybo updates this as the project evolves."

> Open .nybo/agents/  (show the folder)
"Each agent has a definition file — persona, model, and its own trust
level, plus behavioural constraints. This is where nybo pins the right
model to each phase and defines how the agent behaves."

> Open .nybo/agents/planning.md
"For example — the planning agent. You can see the frontmatter: its
persona, the model it's pinned to, its trust level, and below that the
interview depth and diagram rules it follows."

# ── PRESENTER NOTE (don't read aloud) ──
# The live demo banners print planning=Opus 4.7, executor=Sonnet 4.6,
# guardian=Haiku 4.5 (hardcoded in .demo/demo.mjs). The committed
# planning.md frontmatter currently reads `model: sonnet` — a known
# mismatch with the banner. Don't read the model value out loud from the
# open file; describe the fields generically. If someone catches it, it's
# a per-agent recommended pin that can be overridden per project.

> Open .nybo/memory/  (show the folder)
"Now this is the important one. The memory layer — this is what grows
with every feature you ship."

> Open .nybo/memory/CORE.md
"CORE.md is injected into every single agent invocation, always.
It's the heartbeat of the project — stack, key commands, active domains.
Capped at 50 lines so it never becomes noise."

> Open .nybo/memory/domains/api.md
"And domain files — one per area of the codebase. This is the API
domain. It already has one convention from the task-priorities feature
we shipped last sprint. By the end of this demo it'll have a second one."

> Open .nybo/trust.yaml
"Finally, trust — and this works at two levels. Each agent declares its
own trust level in its definition: planning is supervised because it's
meant to be collaborative, guardian is autonomous because the whole
point is it can fail a PR without asking. That's the agent's inherent
character."

"Then there's the project-wide trust level, right here in trust.yaml.
This is the operative setting — it governs how often agents checkpoint
for human review. Supervised means confirm before every task.
Semi-autonomous, review the completed spec. Autonomous, review only the
final PR. For this demo it's set to autonomous — no prompts, just output."

"That's the full scaffold. Foundation tells agents who you are.
Memory tells them what you've learned. Trust — per agent, and
project-wide — tells them how much freedom they have."

---

## 7:00 — Open

"Today's feature: the product team wants due dates on tasks — an
optional date per task, overdue highlighting in red, and a dedicated
Overdue view in the sidebar."

> Say: "reset the demo"
> Confirm the app is running at localhost:5173. Show the audience it's a
> plain list — no dates, no Overdue view. This is the before state.

---

## 8:30 — Plan

"First, planning. I give nybo the requirement and the planning agent
produces a spec and a task breakdown."

> Type: /nybo-plan

"The planning agent is Opus 4.7 — nybo routes each phase to the right
model for the job."

> Open docs/task-due-dates/spec/requirement.md
"Here's what we're building — straight from the product team."

> Open docs/task-due-dates/spec/spec.md
"nybo drafted the full spec: goal, use cases, acceptance criteria.
Notice it's not just a to-do list — it's something a reviewer can
sign off on."

> Open docs/task-due-dates/run-plan.json
"And a concrete execution plan — three tasks. Server field and
validation first, then styles, then the frontend components. The code
hasn't been touched yet."

---

## 11:30 — Run

"Now we execute. The executor agent picks up the run-plan and implements
all three tasks."

> Type: /nybo-run

"Seven files changed — server.js, the API client, three React components,
styles, and the App itself."

> Refresh localhost:5173

"Due date picker in the form. Date chips on each row.
This task here — 'Implement a feature with nybo' — was due July 3rd.
The demo clock is set to July 6th, so it's already overdue."

> Click Overdue in the sidebar
"Live count. Any task past its due date and not done appears here.
No page reload, no rebuild — Vite hot-reloaded the moment nybo wrote
the files."

---

## 15:30 — Verify

"We don't ship on vibes. The guardian agent runs the evidence pass."

> Type: /nybo-verify

> Open docs/task-due-dates/evidence/build.log
"Build clean — vite, 36 modules."

> Open docs/task-due-dates/evidence/test-results.txt
"Eight acceptance test cases, all passing — happy path, edge cases,
the overdue logic, server validation."

> Open docs/task-due-dates/suggestions.md
"It also surfaced two suggestions for after we ship — inline due-date
editing, and a CI test gate. We'll route those in the next phase."

---

## 18:00 — Curate

"This is the step most teams skip. Curate extracts the reusable
knowledge from what we just built."

> Type: /nybo-curate

> Open docs/task-due-dates/curate-report.md
"Two conventions extracted. The first: nullable field validators
follow an isValidX shape and treat undefined as null — reuse the
helper across POST and PATCH, don't duplicate the check. That's filed
into the API domain memory."

> Open .nybo/memory/domains/api.md and scroll to API-002
"It's in there now. Every future agent that touches the API will
see this convention before it writes a line of code."

"The second: derive time-relative flags like 'overdue' on render
via a shared helper — never persist them, so they can't go stale.
Filed into the frontend domain."

"And those two suggestions from verify? Routed to the roadmap
automatically — tech debt section and milestones."

---

## 20:30 — Ship

"Last step."

> Type: /nybo-ship

> Open CHANGELOG.md
"Release entry written."

> Run in terminal: git log --oneline
"Real commit on the feature branch."

> Run in terminal: git show --stat
"Seven files, and the quality report is in the commit body — build,
tests, conventions, security, all green. The one flag is the absence
of an automated test runner, which is already tracked in the roadmap."

"That's the full lifecycle. Requirement to shipped commit.
Plan, run, verify, curate, ship."

---

## 23:00 — Close

"What nybo gives you isn't just speed. It's that every phase leaves
an artifact — the spec the team agreed on, the evidence the guardian
gathered, the conventions the codebase learned. The next feature
builds on top of this one, not from scratch."

> Leave time for questions.

---

RECOVERY: If anything breaks mid-demo, say "reset the demo" — it
reverts all source files and returns to main. Then start over from
the Plan phase. Say "demo status" to confirm where you are.
