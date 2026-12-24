# Stakeholder feedback on the pre-work videos

Consolidated QC feedback on the eight pre-work videos, recorded as received and translated into safeguards. Each safeguard is carried into `.claude/skills/module-animator/profiles/fde/qc-guidelines.md` (section 4) and, where a script can catch it, into `scripts/narrationrules.py` (`fde_internal`) or `qc-parameters.yaml`. Reviewers are not named in narration or in plans.

## Observations by video

| Video | Observation | Safeguard |
|---|---|---|
| 1 Role | The definition leaned on one company's version of the role. | Define the role without one company; name a company only as a sourced example. |
| 1 | Logos of the training provider showed in frames. | The FDE template is logo-free (`bg-fde.png`); QC checks it. |
| 1 | The comparison of four roles was unclear. | A comparison names its axes and what each cell means. |
| 1 | Icons were misaligned. | Frame-by-frame alignment check by a person. |
| 2 Why enterprises | The "better model" visual was unclear. | A visual says what it shows and why. |
| 2 | A stray line at about 2:46. | Frame check for stray elements. |
| 2 | A research reference at about 4:25 had no source. | Every reference carries a named, dated source. |
| 2 | Causal conclusions were overstated. | Say "associated with" or "reported" unless a source shows cause. |
| 2 | Capability shifts were not tied to enterprise challenges. | Every capability change is paired with an enterprise challenge. |
| 3 Three spaces | The areas-versus-stages visual at about 4:00 was unclear. | Separate what a space is from what a stage is, in words and picture. |
| 3 | An iterative idea was drawn linearly. | Show loops for iterative ideas. |
| 3 | Repetition. | No repeated explanations within or across videos. |
| 4 Problem space | A misaligned icon. | As above. |
| 4 | "65 practitioners interviewed" had no attribution. | No count of people without a named source. |
| 4 | "Ask why five times" was unexplained. | Name a technique's purpose and origin; the number is not fixed. |
| 4 | Problem characteristics sounded mandatory. | Say "typical", not "must". |
| 4 | Baseline and metrics needed a concrete example. | Give a worked example for each. |
| 5 Solution space | Narration said the solution space was "shorter on purpose". | No planning language in narration. |
| 5 | The "Choosing What to Build" visual meant nothing. | A decision visual shows its criteria. |
| 5 | Five constraints appeared with no framework source. | Label the program's own lists as illustrative or the program's own. |
| 5 | Right-hand visuals were unstructured. | Structured visuals with a reading order. |
| 5 | Duration should justify the topic. | Runtime follows the topic; no padding and no cutting to a number. |
| 6 Implementation | The 17% and 42% visual was unclear. | A figure states what it measures, over what, and from where. |
| 6 | Statistics had no attribution. | Named, dated source for every statistic. |
| 6 | 2024 sources were considered too old. | Recency windows in the research prompt. |
| 6 | Cloud and application engineering were missing. | Cover the layers an engineer meets. |
| 6 | Stages were grouped together. | Show each stage before the whole. |
| 6 | CI/CD terminology was unclear. | Expand terms on first use with one line of meaning. |
| 6 | The implementation visual was non-linear and confusing. | Match the picture to the process's real shape. |
| 6 | A misaligned text box. | Alignment check. |
| 7 Evaluation and reliability | The "Three Hard Parts" example was unclear. | Examples must be explainable in two sentences. |
| 7 | Narration continuity problems. | One storyline with stated reasons between scenes. |
| 7 | Implied evaluation replaces testing. | Testing and evaluation are complementary. |
| 7 | Reliability and human oversight needed practical depth. | Practical steps: who, when, what. |
| 7 | Disaster recovery, continuity and fallback needed depth. | As above. |
| 7 | The IndiGo incident needed accurate dates and recovery details; approved for the pre-work only. | Verify incident facts again before any other use. |
| 8 Industries | The deck implied only five industries use FDEs. | Samples are labelled samples. |
| 8 | "Two program cases and three practitioner-described examples" and a stakeholder scenario were unclear. | No internal case-selection language. |
| 8 | Internal case-selection decisions were in narration. | No planning language. |
| 8 | Cases were mapped to weeks. | Never map a case to a week. |
| 8 | Outcomes were not tied to business measures. | Tie every outcome to a measure, labelled illustrative or sourced. |

## Overall weaknesses reported

Disconnected narration; no coherent story; unsupported facts; unclear technical explanations; misaligned or unstructured visuals; outdated research; internal planning language; repeated iterations. Animation quality was reported as the strength; keep it.

## How these are enforced

| Weakness | Where it is caught |
|---|---|
| Internal planning language | `fde_internal` rule pack in `check_animate.py` (automated). |
| Unsupported facts, outdated research | Source register and plan check; recency windows in the research prompt; human claim check at Gate 2. |
| Disconnected narration, no story | Individual plan sections 5 and 7; human review. |
| Unclear visuals, misalignment | Plan section 8; human frame review; `verify.py` for overlap and bounds (automated). |
| Logos | Logo-free background in the FDE profile; QC row. |
| Repetition | Coverage matrix; human review. |

Some stakeholder decisions made on 14 December 2026 (no cloud-provider service names in conceptual videos; no market material) are recorded in `open-decisions.md` where they meet the newer instructions.
