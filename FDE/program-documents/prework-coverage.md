# Pre-work coverage

What the eight final V6 pre-work presentations (in `prework-reference-presentations/`) teach, so later units build on it without repeating it. Written from the slide text and the speaker notes of each deck. It records what the decks say, not what a learner retained.

Scope. The decks cover the FDE role and the engagement lifecycle only. They do not cover generative AI fundamentals, agents, Python, Claude Code or the Azure lab; the master sheet's pre-work learning outcomes 2 to 5 belong to other pre-work material (see "Not covered" below). The exclusion of GenAI fundamentals applied to this role pre-work. It does not carry into Week 1 or any later unit, and Week 1 teaches how LLMs behave from the start.

Authority: the master sheet decides scope; these decks decide terminology and approach; where they disagree, `open-decisions.md` lists it and nothing here resolves it.

## Coverage by deck

| Deck | Slides | Depth | What it teaches |
|---|---|---|---|
| 1 Understanding the Forward Deployed Engineer Role | 9 | Introductory, definitional | A working definition (forward: close to the customer's problem; deployed: accountable for real use). Two kinds of work, client-facing and engineering, in changing proportion. The capabilities each half draws on. A claims example in practice. Four neighbouring roles (consultant, product manager, solutions architect, software engineer) compared by typical emphasis. Why the title differs between a product company, a services firm and an internal team. |
| 2 Why Enterprises Need Forward Deployed Engineers | 8 | Introductory, argued | Five shifts in what AI can do, each with the enterprise challenge and the engineer's responsibility (probabilistic output, ready-made models, AI-assisted coding, standard connectors, one person covering more). A better model is one link in a chain. How specialist-heavy delivery works and where handoffs fail. How engineer-led delivery differs. One named study: Deloitte, State of AI in the Enterprise: The untapped edge, published January 2026, survey fielded August to September 2025, 3,235 leaders in 24 countries. |
| 3 The Three Spaces of Forward Deployed Engineering | 7 | Framework, introductory | The problem space, solution space and implementation space, the question each asks, how findings send the team back to earlier spaces, and why they are connected, not sequential. Claims example: unreadable scans route to a person, then the goal narrows, then the problem is reframed. |
| 4 Problem Space: Discovery and Problem Framing | 8 | Working depth | A request is not yet a problem. Symptoms and root causes, with Five Whys as one technique and not a fixed number. Four ways to investigate: interviews, process investigation, baselines, success criteria. Worked example: a median baseline of sixteen working hours, a target of four or less, accuracy kept. Five illustrative industry problems. |
| 5 Solution Space: From Business Problems to Solution Design | 7 | Working depth | From a wish to checkable requirements. Five illustrative design considerations: data, rules and regulation, oversight, cost, operational ownership; the deck says these are not a standard framework. Five options (fixed rule or lookup, classic model, one model call, fixed workflow, agent) with no universal ranking. An independence continuum. A proposed design is a hypothesis to validate. |
| 6 Implementation Space: From Prototype to Production | 10 | Working depth, broad | What a prototype proves and does not. An illustrative five-layer architecture (business application, AI capabilities, application engineering, APIs and integration, cloud infrastructure; security, governance, reliability and monitoring across). One claim through the system. Infrastructure ideas: compute, storage, networking, authentication, authorization, scalability; cloud is common, not mandatory. Continuous integration, continuous delivery and continuous deployment. Software testing versus AI evaluation. Build, release and run loops. Monitoring and ownership. |
| 7 Implementation Space: Evaluation, Reliability and Handover | 8 | Working depth | Testing and evaluation as complementary. Human review, exception handling, escalation. Graceful degradation. Monitoring, incident response, business continuity and disaster recovery; recovery time and recovery point objectives. One documented outage (the 13 December 2026 Microsoft storage outage with IndiGo), documented facts kept apart from lessons. What a responsible handover includes. |
| 8 Forward Deployed Engineering Across Industries | 8 | Illustrative, applied | Five illustrative industries (insurance, healthcare, IT services, power and energy, finance), labelled representative and not documented results, each with potential business measures. What changes between industries and what stays. Four habits to carry forward. |

## Terminology fixed by the decks

Forward Deployed Engineer (FDE only after the full term has been used once); client; the three spaces (problem, solution, implementation) with no fourth; request versus problem; symptom versus root cause; baseline; success criteria; wish versus requirement; simplest suitable approach; independence continuum; prototype versus production; software testing versus AI evaluation; continuous integration, continuous delivery, continuous deployment; monitoring versus incident response versus business continuity versus disaster recovery; RTO; RPO; handover.

## Examples and frameworks used

- Claims handling is the running example in decks 1, 3, 4, 5, 6 and 7. Later units use the master sheet's cases instead (the insurer in Week 1).
- Frameworks the decks present: three spaces; five illustrative design considerations; five solution options; independence continuum; five-layer architecture. The decks say which are illustrative; do not present any of them as an industry standard.
- Named evidence: the Deloitte study (deck 2) and the documented outage (deck 7). Every other figure in the decks is labelled illustrative.

## Topics that need deeper treatment later

These are introduced in the pre-work at awareness level and the master sheet gives them a unit.

| Pre-work idea | Where the sheet takes it further | Note |
|---|---|---|
| Symptoms versus root causes, the discovery interview | Week 1, Client discovery | Week 1 teaches the interview and question types. Do not repeat the Five Whys explanation; build on it. |
| Success criteria and baselines | Week 1 (GCS, success), Week 2 onward | The decks give one worked example. Later units need measurement practice. |
| Software testing versus AI evaluation | Week 1, Evaluating LLM outputs (hands-on) | The decks teach the distinction. Week 1 evaluation (gold sets, precision and recall) is new. |
| Solution options: one model call, workflow, agent | Courses 2, 3 and 4 | The decks name the options; the courses build each stage. |
| Prototype versus production, monitoring, handover | Course 5, and Weeks 9, 11 and 12 | The decks are the first look, not the full practice. |

## Week 1 mapping

How Week 1 builds on this material is in `FDE/week1/curriculum-traceability.md`.

## Not covered by the eight decks

- Generative AI and agents foundations (master sheet pre-work topic 2, outcome 2).
- Python basics for AI delivery (outcome 3), Claude Code (outcome 4), the guided Azure lab setup (outcome 5), and the pre-work hands-on and mentored items.
- Any prompting, GCS pattern, context window, token cost, reasoning model or evaluation method. Week 1 starts these.
- Specific Azure or Microsoft products. The decks are provider-neutral apart from the documented outage.

## Coverage not verified

- Whether the sheet's six-stage lifecycle wording ("discover, scope, build, deploy, adopt, expand") in pre-work outcome 1 matches the three spaces the decks teach. Unresolved; see `open-decisions.md`.
- Which of the decks' claims were checked against sources when the decks were approved. The outage details were approved for the pre-work only and need fresh verification before any other use.
- What learners already know. This record says what the videos teach, not what each learner holds.

## Summary for research prompts

<!-- research-summary:start -->
Confirmed by the eight delivered pre-work lessons (slide text and speaker notes available):
- The role and engagement lifecycle only: a working definition of the Forward Deployed Engineer; client-facing and engineering work; four neighbouring roles; five shifts in what AI can do; three connected spaces (problem, solution, implementation) with loops between them.
- Problem framing: request versus problem, symptoms versus root causes, the Five Whys as one technique, interviews, process investigation, baselines and success criteria, with one worked example about reducing a processing delay.
- Solution design at awareness level: wish to requirement, five illustrative design considerations, five options (rule or lookup, classic model, one model call, fixed workflow, agent) with no universal ranking, an independence continuum.
- Production basics at awareness level: prototype versus production, an illustrative five-layer architecture, continuous integration and delivery, software testing versus AI evaluation as complementary questions, monitoring, human review, graceful degradation, recovery targets, handover.
- Claims handling was the running example; other scenarios were labelled illustrative.

Listed in the master sheet's pre-work row but with no delivered material available, so not assumed:
- Generative AI and agents foundations, Python, Claude Code, and the guided Azure lab setup. Define every term in one sentence when first used in Week 1.

Not taught in pre-work at all: prompting, the GCS pattern, context windows, tokens and token cost, reasoning models, non-determinism, gold sets, precision and recall, hallucination checking, any Microsoft Foundry feature.

Do not re-teach the Five Whys, the three spaces, the request-versus-problem distinction or the testing-versus-evaluation distinction. Refer to each in a sentence and extend it.
<!-- research-summary:end -->
<!-- research-summary:end -->
