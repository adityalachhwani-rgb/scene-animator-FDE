# FDE program context

Read before planning any FDE unit. It says who the program is for, what it teaches, how the units connect and which terms the sheet itself uses. It adds context only: the master sheet decides scope and learning outcomes, and where this file and the sheet disagree the sheet wins and the difference goes into `open-decisions.md`.

## What the program is

The AI Forward Deployed Engineer (FDE) Program, delivered by Great Learning with Microsoft, builds professionals who combine consulting and engineering capability. An FDE works close to a client's real problem, finds out what is actually going wrong, agrees how success will be measured, chooses an approach that suits the problem, builds and deploys it, shows that it works and hands it over to people who can run it.

The learner is a technical professional who already writes code and is moving into client-facing AI delivery. Consulting and engineering stay connected in every unit: a technique is taught together with the business question it answers, and a business question together with what it takes to build the answer.

The FDE is a technically capable, client-facing professional who works alongside specialists. The role does not replace the security reviewer, the data owner, the platform team or the tester, and narration never says it does. Titles, scope and team shape differ between organisations, so the role is described by its purpose, ownership and working relationships, never by one employer's job description.

## What the program teaches

The program emphasises, in this order of the engagement:

1. Understanding the enterprise business problem, client discovery and stakeholder management.
2. Problem identification and framing, with requirements and measurable success criteria.
3. Selecting an appropriate AI solution, with the simplest suitable approach as the default.
4. Building, integrating and deploying the solution.
5. Evaluating reliability and business effectiveness.
6. Operational ownership, security review and handover.

## The four levels of solution complexity

The master sheet names four levels and teaches them in this order. They are the program's own sequence, taken from the sheet's wording. Never present them as an industry-standard framework unless a named source establishes that.

| Level | The sheet's wording | Course |
|---|---|---|
| Stage 1 | goal-oriented prompting | Course 1, Goal-oriented Prompting for Agents (weeks 1 to 2) |
| Stage 2 | deterministic workflows: fixed steps in code, with LLM calls at chosen steps | Course 2, Deterministic GenAI Workflows (weeks 3 to 5) |
| Stage 3 | agents in a fixed design: the agent chooses its steps inside a fixed design | Course 3, Deterministic Agentic Workflows (weeks 6 to 9) |
| Stage 4 | deep agents: no central hub, plans that change mid-run | Course 4, Autonomous Deep Agents (weeks 10 to 11) |

Course 5, Production Sign-off for Agentic Systems (week 12), is the security review, safe release and handover of a system built at any stage. The sheet uses the word Stage for these levels. The pre-work lesson on the solution space lists five approaches (fixed rule, classic model, one model call, fixed workflow, agent) and says there is no universal ranking; both are consistent as long as the stages are presented as the program's sequence of learning and the five approaches as the choices an FDE weighs on a real problem.

## How the program is laid out

| Unit | Course | Unit name (the sheet's words) | MLS case (first line of the sheet's case column) |
|---|---|---|---|
| Pre-work | 0 Pre Work / Week-0 | Pre-work: The FDE's AI Landscape | 1. Guided Azure Lab Setup (No Business Case This Week) |
| Week 1 | 1 Goal-oriented Prompting for Agents | Prompting, Discovery and Evaluations | Mid-size general insurer, COO says claims are "too slow" (untitled in the sheet) |
| Week 2 | 1 Goal-oriented Prompting for Agents | Context and Process Mapping | Claims Intake Process Mapping for XYZ Insurer |
| Week 3 | 2 Deterministic GenAI Workflows | Deterministic Workflows with LLM Nodes | Claims Intake Extraction Workflow for XYZ Insurer |
| Week 4 | 2 Deterministic GenAI Workflows | Grounding Workflows in Enterprise Knowledge | Policy Coverage Check for XYZ Insurer |
| Week 5 | 2 Deterministic GenAI Workflows | End-to-End Process Redesign | Redesigned Claims Intake for XYZ Insurer |
| Week 6 | 3 Deterministic Agentic Workflows | Agent Foundations: The Agent Loop, Tools and MCP | Customer Account Agent for XYZ Broadband |
| Week 7 | 3 Deterministic Agentic Workflows | Agent Supervisors: Routing Work to Sub-Agents | Multi-agent Customer Care for XYZ Broadband |
| Week 8 | 3 Deterministic Agentic Workflows | Context Engineering, Memory and Agentic RAG | Memory and Governed Data for XYZ Broadband's Care Agents |
| Week 9 | 3 Deterministic Agentic Workflows | Production Simulation: Agent Observability, Guardrails and Release Gates | Go-live Readiness for XYZ Broadband's Care Agents |
| Week 10 | 4 Autonomous Deep Agents | Deep Agents: Planning, Sub-Agent Spawning and Code Execution | Fraud Investigation Agent for XYZ Payments |
| Week 11 | 4 Autonomous Deep Agents | Operating Agents at Scale: Red Teaming, Inference Economics and the Business Case | Scale-up Decision for XYZ Payments' Fraud Agents |
| Week 12 | 5 Production Sign-off for Agentic Systems | Security Review, Safe Releases and Handover | Production Sign-off for XYZ Payments' Fraud Agents |

Orientation is a 120-minute live session, not a video unit.

## The kinds of learning content

Keep these apart in planning, narration and files.

| Kind | What it is | Built by this pipeline |
|---|---|---|
| Conceptual recording | An animated video that explains concepts and their business meaning | Yes: one video per conceptual topic |
| Guided hands-on | A step-by-step practical exercise | No: deferred, planned and built elsewhere |
| MLS activity | A mentored learning session on the week's business case | No: deferred |
| Learner build | What the learner builds and delivers | No: deferred |

The video may say what the learner will be able to do. It never runs, describes or refers to the deferred work. When a learning outcome is carried only by a deferred item, the plan lists it in `coverage-matrix.md` as "carried by deferred work" so an academic reviewer decides whether a concept needs its own scene.

## Platform and technical content

The practical activities run on the Microsoft Azure ecosystem. Conceptual recordings keep generic AI and engineering concepts independent of a cloud provider wherever that is practical, so they can serve other provider tracks. Where an approved learning outcome or topic names an Azure product (Microsoft Foundry is the clearest case), the recording teaches it by name, with its current product wording verified during research. Nothing outside the approved curriculum is introduced without an academic reason recorded in `open-decisions.md`. Platform-specific demonstrations stay in their own scenes or segments, so they can be swapped.

## How learners meet the program

Learners reach this content after a marketing webinar, an orientation session and the pre-work. Each of those goes deeper than the last, and the weekly units build on the pre-work. A recording is written to stand alone: it never mentions the webinar, the orientation, an earlier recording's production, what is deferred or why a section is short. Continuity comes from consistent terminology and examples, which `FDE/program-documents/prework-coverage.md` records.

## Examples and cases

The eight pre-work lessons used five illustrative cases (insurance claims intake, clinical coding, recurring system health reports, equipment alarm triage and payment fraud investigation) and one running claims example. They are illustrations of how the approach transfers. They are not the only industries that use FDEs, and they are never presented as documented client engagements.

From week 1 onward, the business case of each unit is the one in the sheet's MLS column, and recordings use it consistently as the anchor example. Details that the sheet does not state about a case are never supplied as facts: the narration says what the case is and what we would find out, and leaves the rest open.

## Source and evidence expectations

Every material factual claim has a named source in the segment's `sources` list, with its publication or update date. Statistics are used only when they add understanding and are then given with their population, date and meaning. Illustrative figures are labelled illustrative. Evidence, illustration and hypothesis are kept apart on screen and in speech. Sources for changing technical or product facts come from the six months before the research date, and adoption or industry evidence from the previous twelve at most, with older foundational work admitted only when justified.

## Academic constraints for research

<!-- research-constraints:start -->
- The program is the AI Forward Deployed Engineer Program on the Microsoft Azure ecosystem. Teach generic concepts independently of a provider where practical, and the Azure products the unit names by their current names.
- The FDE is a client-facing, technically capable professional who works with specialists and does not replace them. Never define the role through one company's version of it.
- The levels of solution complexity are the program's own stages. Do not describe them as an industry standard unless a named source does.
- Do not introduce a framework, a numbered model or a count of practitioners as established unless a named, dated source establishes it; label anything else illustrative.
- Illustrative scenarios are never described as documented client engagements.
- Stay inside the unit's learning outcomes and topics. Report adjacent findings in the "evidence gaps" section; do not widen the scope.
- No salary, job-posting, hiring-demand or market-size material.
<!-- research-constraints:end -->
