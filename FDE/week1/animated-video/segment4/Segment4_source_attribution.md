# Source attribution: Video 4, From Symptoms to a Testable Hypothesis

**Status:** internal review draft (Draft 1), built with `--ignore-gates`. This is not Gate 1 approval, not pilot approval, not academic sign-off and not production approval.

**Prepared:** 21 December 2026, from the built page `Segment4_video.html`, `segment4.yaml` and `plan/source-register.md`.

Every claim the learner hears or sees is listed below with its source. Source ids match `FDE/week1/animated-video/plan/source-register.md`. The research briefs are `research/research-brief-chatgpt.md`, `research-brief-gemini.md` and `research-brief-claude.md`; agreement across them is in `Segment4_video_provenance.md`, which is generated.

## 1. Sources used, re-read on 21 December 2026 (open decision W1-19)

| Id | Source | URL | Date the register holds | What the re-read found, 21 Dec 2026 | What it supports in this video | Scenes |
|---|---|---|---|---|---|---|
| S17 | Card, A. J., *The problem with '5 whys'*, BMJ Quality and Safety 26(8):671-677 | https://qualitysafety.bmj.com/content/26/8/671 | 2017 | **Publisher page returned HTTP 403 to the fetch tool.** Checked instead through the AHRQ PSNet perspective *Rethinking Root Cause Analysis* (https://psnet.ahrq.gov/perspective/rethinking-root-cause-analysis), which reports that Card argues asking why repeatedly "is oversimplified and may inappropriately lead to the identification of a single root cause", and that the 5 whys "may prove useful in an educational setting" but "should not be used for health care RCAs". The Claude brief quotes Card directly: the method "so grossly oversimplifies the process of problem exploration that it should not be used at all". | The Five Whys follows a single chain of reasons, oversimplifies, and the paper argues against using it for healthcare root cause reviews. | 4 |
| S18 | Local AI Incubation team, *Testing whether an AI agent can help match households to temporary accommodation*, MHCLG digital blog | https://mhclgdigital.blog.gov.uk/2026/12/11/testing-whether-an-ai-agent-can-help-match-households-to-temporary-accommodation/ | 11 Dec 2026 | **Unchanged and confirmed.** Dated 11 December 2026. Nine local housing authorities took part in interviews and a survey, June to July 2026. "We thought matching a household to a property was the slow, error-prone step in temporary accommodation." "Matching being the slow step was only partly true, because it's mainly a problem at scale." For many authorities matching "wasn't the main pain point". "Fragmented systems, patchy property data and heavy paperwork were all confirmed." | The assumed slow step, its partial support, and the three confirmed obstacles. | 7 |

Not used, by decision: the specific percentages for the Five Whys in the Gemini brief (not verified; the register already excludes them). The plan's statement that Card "recommends mapping branching causes" was **not** confirmed on re-read (the PSNet account attributes cause-and-effect diagramming to the NPSF RCA2 guidance, not to Card). The narration therefore attributes to the paper only the single chain, the oversimplification and the advice against using it in healthcare reviews; branching the causes is stated as our own practice.

## 2. Program practice and illustrative material (no outside source claimed)

| Scene | Material | Status |
|---|---|---|
| 1, 3, 5, 6, 8, 9, 10 | The insurer whose chief operating officer says claims are too slow. | Unit MLS case (`module-inputs.md`); a teaching case, never a real engagement. |
| 3 | Observed, told and assumed, with the examples "a date we read in a claim file", "the chief operating officer says claims are slow", "every claim follows the same path". | Program practice; examples illustrative. |
| 4 | Five Whys as "a questioning habit from manufacturing problem-solving"; five is a starting point. | Program wording required by `profiles/fde/writing.md` ("Figures, studies and incidents"). |
| 4 | Three possible causes: second review, documents from the claimant, queue between teams. | Illustrative; labelled "Illustrative" on screen and "for illustration only" in narration; the scene caption says so. |
| 5 | The review-stage hypothesis, its confirm and refute conditions and its low confidence. | Illustrative; "Illustrative" stamp on screen, "for illustration only" in narration, caption "Nothing here is a fact about the insurer." |
| 6 | Claim path Reported, Assessed, Second review, Paid; the three baseline measures to ask for. | Illustrative path (labelled on screen); measures are things to ask for, with no figure. |
| 8 | Open question about handling-time records; "whoever runs the claims system" as the person who could answer. | Illustrative. |
| 9 | Four uses of a language model in discovery and its limits. | Program practice; no claim of documented effectiveness (plan section 11). |
| 10 | Goal, context and success filled from discovery. | Program practice. |

## 3. Corrections to the Phase 3 narration on the evidence

| Scene | Phase 3 text | Draft 1 text | Reason |
|---|---|---|---|
| 4 | "it recommends mapping branching causes instead" (attributed to the 2017 paper) | the paper "argues that the method follows a single chain of reasons, oversimplifies the problem, and should not be used for those healthcare reviews at all"; branching stated as our practice | The recommendation of branching cause maps could not be confirmed as Card's on re-read; the advice against use in healthcare root cause analysis could. |
| 7 | "The team had assumed that matching households to properties was the slow step. What they found only partly supported that assumption" | adds "matching was mainly a problem at scale, and for many authorities it was not the main pain point" | The re-read post says this directly; it shows what "only partly" meant. |
| 7 | "nine local authorities" | "nine local housing authorities" | The post's own wording. |

## 4. Items to re-check on the recording date (W1-19)

- **S18:** a blog post; re-read for edits before recording.
- **S17:** the publisher page blocked automated access; a person with journal access should confirm the abstract wording once.

No market material, salary, job count or adoption statistic appears in the video.

---

## Draft 1.1 (re-checked 21 December 2026)

Windows: evidence on or after 21 December 2025; product facts on or after 21 June 2026.

| Id | Source | URL | Published | Updated | Window | Status | Reason |
|---|---|---|---|---|---|---|---|
| S17 | Card, A. J., *The problem with '5 whys'*, BMJ Quality and Safety 26(8):671-677 | https://qualitysafety.bmj.com/content/26/8/671 | online 2 Sep 2016; print Aug 2017 (Europe PMC record) | none found | evidence: outside | **Removed** from narration, screen, caption and spec | Publisher page and early-online PDF returned HTTP 403; PubMed returned a cookie wall; Europe PMC and Crossref hold no abstract. A search for a 2025 or 2026 primary source on the single-chain limitation found only blogs, vendor pages and older papers. The teaching point (a slow process can have several causes, so the whys branch) is program practice in `profiles/fde/writing.md` and is now said as practice. |
| S18 | Local AI Incubation team, *Testing whether an AI agent can help match households to temporary accommodation*, MHCLG Digital blog | https://mhclgdigital.blog.gov.uk/2026/12/11/testing-whether-an-ai-agent-can-help-match-households-to-temporary-accommodation/ | 11 Dec 2026 | none shown | evidence: in window | **In window**, re-read 21 Dec 2026 | Fetched and read: nine local housing authorities, interviews and a survey June to July 2026; "We thought matching a household to a property was the slow, error-prone step"; "only partly true, because it's mainly a problem at scale"; matching "wasn't the main pain point for many of them"; "Fragmented systems, patchy property data and heavy paperwork were all confirmed." Narration unchanged in substance. |

Program practice and illustrative material are as in section 2, with these updates: scene 4 "A single chain of whys can oversimplify" (program practice, no outside source claimed); scene 5 rows now "Would support" and "Would challenge" (illustrative).
