# Source attribution: Video 7, Scoring Answers Against Verified Facts

**Status:** internal review draft (Week 1, Draft 1), built with `--ignore-gates`. This is not Gate 1 approval, not academic sign-off and not production approval.

**Prepared:** 21 December 2026, from `segment7.yaml`, the built page `Segment7_video.html` and `plan/source-register.md` (ids as in the plan's section 11).

Every claim the learner hears or sees is listed below with its source. Agreement counts across the three research briefs are in `Segment7_video_provenance.md`, which is generated.

## 1. Sources used, re-read on 21 December 2026 (open decision W1-19)

| Id | Source | URL | Date the register holds | Date found on re-read, 21 Dec 2026 | What it supports in this video | Scenes |
|---|---|---|---|---|---|---|
| S2 | Microsoft Learn, *Azure OpenAI reasoning models* (Microsoft Foundry) | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | updated 15 Dec 2026 | **updated 16 Dec 2026** | "The usage object reports the exact count for each request" (narration: "Microsoft Foundry reports token counts with every response"). | 10 |
| S4 | Microsoft Learn, *Microsoft Foundry portal general availability overview* | https://learn.microsoft.com/azure/foundry/concepts/general-availability | 30 Nov 2026 | **updated 16 Dec 2026** | Feature readiness table: Evaluations "GA (some evaluators and features are Preview; check individual evaluator labels)"; Monitoring "Preview"; Manage, Cost "Preview". | 10 |
| S25 | Jafari, Allan and Iyyer, *Beyond Precision: Importance-Aware Recall for Factuality Evaluation in Long-Form LLM Generation*, arXiv 2604.03141 (preprint, not peer reviewed) | https://arxiv.org/abs/2604.03141 | 3 Apr 2026, v1 | unchanged, v1 | Abstract: existing evaluation methods "primarily focus on precision"; "current LLMs perform substantially better on precision than on recall". | 6 (and the recall definition, 3) |
| S27 | NAIC, *Implementation of NAIC Model Bulletin: Use of Artificial Intelligence Systems by Insurers* (adoption map) | https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf | status 1 Apr 2026 | unchanged: "Status as of April 1, 2026"; bulletin "Adopted December 4, 2023"; 25 adopted jurisdictions counted from the reference list (24 states and the District of Columbia) | NAIC adopted the model bulletin in December 2023; the map of 1 April 2026 lists 25 jurisdictions. | 8 |
| S28 | EIOPA, *Opinion on Artificial Intelligence governance and risk management* (EIOPA-BoS-25-360) | https://www.eiopa.europa.eu/publications/opinion-artificial-intelligence-governance-and-risk-management_en | 6 Aug 2025 | unchanged, 6 Aug 2025 | "It follows a risk-based and proportionate approach"; no numeric threshold on the page. Outside the evidence window; used as the supervisor's baseline position (W1-18). | 8 |

S26 (Well-Architected, test and evaluate AI workloads) is context in the plan and is not cited in the video.

## 2. Claims by scene, as spoken

| Scene | Claim as narrated (shortened) | Source | On screen |
|---|---|---|---|
| 1 | One answer about the insurer's claims process and a gold set of ten verified facts. | Unit MLS case (`module-inputs.md`); illustrative quantity | Answer and gold set documents, "Ten verified facts" |
| 3 | Precision = correct statements / all statements made; recall = correct statements / all gold facts; pass mark agreed in advance for a stated use. One correct statement: precision 1 of 1 = 100%, recall 1 of 10 = 10%. | Definitions as the program uses them; recall per S25; example illustrative | Three columns with fractions; two example cards |
| 4 | Eight statements: six correct, one wrong, one made up; precision 6/8 = 75%. | Illustrative (research-brief-chatgpt carries the same 6 + 1 + 1 example) | Statement and fact columns, links, counts, fraction |
| 5 | Ten facts: six stated correctly, one contradicted, three not found; recall 6/10 = 60%. Counting convention stated. | Illustrative; convention per plan (W1-17) | Fact badges, counts, convention tile, fraction |
| 6 | One statement in four cannot be trusted; four in ten facts missing or wrong. April 2026 preprint: existing methods mainly check precision; tested models did better on precision than on recall. | Arithmetic; S25 | Two cards, dot rows, preprint chip, caption |
| 7 | Run B: 7/9 about 78%, 7/10 = 70%; cautions on comparing runs. | Illustrative; risks named in all three briefs | Bars on one 0 to 100 percent scale, count table, cautions |
| 8 | Pass mark by risk; EIOPA August 2025 risk-based and proportionate, no numeric pass mark; NAIC bulletin December 2023, map of 1 April 2026, 25 jurisdictions. | S28, S27 | Two uses, two source panels, caption with reference numbers |
| 9 | Review before sharing: trace, correct or remove or mark unknown, sign by name, keep the trail. | Program practice (lesson) | Three steps, nine Run B statements, trail |
| 10 | 10 x 0.204 = 2.04 units a pass; 15 passes = 30.6 units (illustrative rate). Foundry token counts; Evaluations GA with preview evaluators; cost and monitoring preview (December 2026). Labels to changes; decision for Run B. | Illustrative; S2; S4 | Sum card, pass grid, Foundry panel, label-to-change rows, decision panel |

## 3. Corrections made to the Phase 3 narration on the evidence

| Scene | Phase 3 text | Draft 1 text | Reason |
|---|---|---|---|
| 10 | "as of November twenty twenty-six" | "as of December twenty twenty-six" | S4 re-read on 21 December 2026 carries an update of 16 December 2026; the statuses are unchanged. |
| 10 | "Using the same illustrative rates as before" | "Suppose, for illustration, that each question in a pass costs about zero point two zero four units" | Self-contained: no pointer to another video. |
| 6 | "argued that most factuality checks measure precision" | "reported that existing evaluation methods mainly check precision" | Closer to the abstract's wording ("primarily focus on precision"). |
| 8 | "its adoption map listed twenty-five jurisdictions" | unchanged | Count re-made from the PDF's reference list on 21 December 2026: 25. |

## 4. Items to re-check on the recording date (W1-19)

- **S4:** feature readiness statuses (Evaluations, Monitoring, Cost) change without notice.
- **S2:** the usage wording.
- **S27:** a newer adoption map would change the count; the narration keeps the dated figure.
- **S25:** check for a v2 or a peer-reviewed version.

No market material, salary, job count or adoption statistic appears in the video.
