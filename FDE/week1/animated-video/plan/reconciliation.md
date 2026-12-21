# Week 1 reconciliation

Reconciles `research-brief-chatgpt.md`, `research-brief-gemini.md` and `research-brief-claude.md` against the original sources, dated 18 December 2026. Product window opens 18 June 2026. Evidence window opens 18 December 2025. Passages are cited by their first words, never by heading. No claim is accepted because two or three briefs agree: every item below says what the original source showed. Source ids (S1 and so on) are rows in `source-register.md`; ids starting X are in its "considered and not used" list.

## 1. Claims in all briefs

| Claim | Passage (first words) | Original source check | Used as |
|---|---|---|---|
| A token is the unit in which limits and charges are counted | research-brief-claude.md: "A1. Tokens. Plain idea: a model reads and writes"; research-brief-chatgpt.md: tokens as the billing and limit unit; research-brief-gemini.md: "2. Context windows: total window vs max output vs" | S1 and S2 both state limits and charges in tokens. Confirmed. | Video 1, scene 4 |
| Reasoning tokens are billed as output and take room in the window | research-brief-chatgpt.md: "Microsoft — “Reasoning tokens are billed as output tokens”" (and the same claim in the other two) | S2 states this and the 25,000 token reserve. Confirmed on 18 December 2026. | Video 2, scenes 3 and 8 |
| A temperature of zero does not guarantee identical output | research-brief-gemini.md: "Misconception tested: A temperature of zero does not make"; research-brief-claude.md: "- Meaning: \"temperature zero gives identical output\" cannot be" | S3 says determinism is not guaranteed even with a seed; S11 shows eighty distinct completions in a thousand at temperature zero on an open model. Confirmed, with the model and setting stated. | Video 2, scene 5 |
| GCS is the program's pattern and not an industry standard | research-brief-chatgpt.md: "GCS is a recognized industry standard Not supported No"; research-brief-gemini.md: "Misconception tested: GCS (Goal-Context-Success) is NOT a recognised industry" | No outside source names GCS. S19 to S22 recommend the same ingredients under other names. Confirmed. | Video 5, scene 3 |
| Fact-level scoring has a published basis (FActScore) and an atomic fact is one checkable claim | research-brief-claude.md: "- Fact-level evaluation has a peer-reviewed basis (FActScore), which"; research-brief-chatgpt.md: "An atomic fact is a claim that can be" | S24 abstract read. FActScore measures precision only. Confirmed; recall is added from S25. | Videos 6 and 7 |
| Software testing and AI evaluation are different processes that work together | all three | S26 says separate processes with distinct datasets, coupled in practice. Confirmed; the page does not use the word complement. | Video 6, scene 9 |

## 2. Claims in two briefs

| Claim | Passage (first words) | Check | Used as |
|---|---|---|---|
| Position of information in a long input changes accuracy | research-brief-chatgpt.md and research-brief-claude.md (Liu et al.) | S8 read. Confirmed for the models tested in 2023. | Video 1, scene 6, dated |
| Four question types: open, probing, quantifying, confirming | research-brief-chatgpt.md: "LO3 · Open, probing, quantifying and confirming questions Partly"; research-brief-claude.md: "B3. Interview methods and the four question types. Open," | Both briefs report that no source establishes this exact four-way grouping. Not found in outside literature. | Taught as working practice, never as an outside taxonomy. Decision W1-12 |
| Underspecified prompts regress more | research-brief-chatgpt.md and research-brief-gemini.md (Carnegie Mellon preprint) | S12 abstract read. The venue claim in research-brief-gemini.md is not on the preprint page. | Video 5, scene 4, as a preprint |
| Cost scales with repeated evaluation runs | research-brief-chatgpt.md and research-brief-claude.md | Arithmetic is the program's own, on labelled hypothetical rates. S4 gives only the status of Foundry cost features. | Video 7, scene 9 |
| Pass marks depend on risk | research-brief-chatgpt.md and research-brief-gemini.md | S28 sets no numeric mark; S27 is an adoption map. Confirmed as a statement of risk-based practice. | Video 7, scene 7 |

## 3. Claims in one brief

| Claim | Passage (first words) | Check | Used as |
|---|---|---|---|
| Precision and recall worked example, six correct and two wrong of eight | research-brief-chatgpt.md: "Precision 6 / (6 + 2) = 75% Of" | Arithmetic correct. The wording of the gold-set side differs from the other briefs; see section 4, contradiction 6. | Video 7, scene 4 (Run A) |
| Importance-aware recall for long-form factuality | research-brief-chatgpt.md: "S28 [Beyond Precision: Importance-Aware Recall for Factuality Evaluation in Long-Form" | S25 abstract read; preprint of 3 April 2026. | Video 7, scene 5, as a preprint |
| Zhang and colleagues, nine models, May 2026 | research-brief-chatgpt.md: "In a May 2026 preprint, Zhang and colleagues moved" | S10 abstract read; figures 88 and 32 points and three of four models within six points confirmed. Filler type matters. | Video 1, scene 7 |
| Nine local authorities, assumed slow step only partly supported | research-brief-chatgpt.md: "S38 [Testing whether an AI agent can help match" | S18 read. A blog post, not a study. | Video 4, scene 6 |
| RAND interviews, leaders' misunderstanding of the problem | research-brief-gemini.md: "For qualitative root causes, RAND Corporation's August 2024 report (RR-A2680-1," | S15 read. Sixty-five interviews; first root cause confirmed. The headline failure rate is prior literature. | Video 3, scene 5 |
| Five Whys limits | research-brief-gemini.md: "Building directly on the pre-work introduction to Five Whys" | S17 read for what Card states; the "fewer than 3 percent" and four-flaw figures in research-brief-gemini.md were not found. | Video 4, scene 4 without those figures |
| Azure Machine Learning is not the primary platform for this work | research-brief-claude.md: "- Azure Machine Learning: \"isn't the primary platform for" | Quoted from a Microsoft page that was not re-read this phase. | Not taught. Decision W1-5 stays open |
| Lawsuit and report examples of unchecked output | research-brief-gemini.md (Deloitte) and research-brief-chatgpt.md (Amarsingh) | S29 read from the court filing. S30 read from the October 2025 Guardian page. | Video 6, scene 5 |
| Foundry evaluations and cost features are generally available or in preview | research-brief-chatgpt.md and research-brief-claude.md | S4 read, 30 November 2026. | Video 7, scene 9, one sentence |
| Vendor guides recommend clear goals, context and format | research-brief-chatgpt.md and research-brief-gemini.md | S19 to S22 read. Google's page has no success-criteria section. | Video 5, scene 3 |

## 4. Contradictions

Both sides are kept. The side taken and the reason follow each.

1. **GPT-4.1 and gpt-chat-latest limits.** research-brief-chatgpt.md: "GPT-4.1, mini and nano 1,047,576 listed, 300,000 for Standard," against research-brief-claude.md: "- Limits differ by deployment type: in Azure Government,". The second describes a different page (Azure Government). Side taken: the first, which matches S1 (updated 24 November 2026). Reason: the limits table on the Microsoft models page is the primary source. Video 1 uses a hypothetical window, so no model limit is narrated. Re-check on the recording date.
2. **Python package version.** research-brief-chatgpt.md: "Project SDK Microsoft’s Python reference identifies azure-ai-projects 2.12.1, Python…" against research-brief-gemini.md: "Python SDK & Authentication Core packages: azure-ai-projects (2.x; PyPI…" (2.10.0) and research-brief-claude.md: "- SDK and authentication: azure-ai-projects =2.3.0 (…". Side taken: 2.12.1, released 16 December 2026 (S7). Reason: the package index is the primary source and the other two are stale. The video says the 2.x series and names no pin.
3. **National Association of Insurance Commissioners adoption count.** research-brief-gemini.md: "342 https://content.naic.org/…legal-adoption-map-ai-model-bulletin.pdf NAIC Model Bulletin Legal Adoption Map" reports a higher count against research-brief-claude.md: "- Insurance AI governance (NAIC map, 2026-04-01). Documented: 25". Side taken: 25 jurisdictions on the map dated 1 April 2026 (S27). Reason: the map is the primary source; the larger count was not verified. Video 7 says twenty-five as of that date.
4. **Deloitte repayment.** research-brief-gemini.md: "What is documented: In October 2025 (pre-window origin of…" gives A$290,000 as the refund. Side taken: no amount. Reason: that figure is the US-dollar value of the A$440,000 contract; Guardian reports repayment of the final instalment (S30). Pre-window source kept because it is the origin of the story; flagged in section 5.
5. **Prices.** research-brief-gemini.md: "Full-document prompting breaks down across six operational dimensions. First," gives prices per million tokens. Side taken: none. Reason: the pricing page showed placeholders on 18 December 2026 (S6). Cost arithmetic uses labelled hypothetical rates of two and eight cost units per million.
6. **Fact counting in the precision and recall example.** research-brief-chatgpt.md: "Precision 6 / (6 + 2) = 75% Of" and research-brief-claude.md: "- Worked example (illustrative teaching numbers, not a measured" treat answer statements and gold facts with different counts, including a four-way split of gold facts. Side taken: one convention in Video 7: correct plus wrong plus not found equals the number of gold facts; correct plus wrong plus made up equals the number of statements. Reason: a learner can check both sums. Run A gives precision 6 of 8 (0.75) and recall 6 of 10 (0.60); Run B gives 7 of 9 (about 78 percent) and 7 of 10 (70 percent). Decision W1-17 records the difference from the briefs.
7. **Prompt specificity effect sizes.** research-brief-gemini.md: "Three 2026 studies quantify the difference between vague and" gives 22.6 and 93.1 percent. Side taken: the direction only, from S12 and S13. Reason: the figures were not found in the papers' abstracts and the populations are not stated.
8. **Data handling setting.** research-brief-gemini.md: "2. Stateful persistence: The Responses API stores message history" claims a store setting controls data handling. Side taken: not taught. Reason: not on the privacy page (S5).
9. **Privacy page date.** research-brief-chatgpt.md: "Model catalog, deployment, playground The catalog is the selection" says the privacy page changed on 15 December. Side taken: updated 5 June 2026 per the page metadata (S5). Re-check on the recording date.

## 5. MONITOR flags

- Published limits and model names (S1, updated 24 November 2026): re-check on the recording date. Video 1.
- Reasoning page (S2, updated 15 December 2026): effort values and parameter support differ by model and the page is internally inconsistent on temperature for some models. Video 2.
- Reproducible output (S3), privacy statement (S5), prompt techniques (S19): last updated before 18 June 2026. Statements are stable and widely repeated; re-read before recording. Videos 1, 2 and 5.
- Chroma (S9), Thinking Machines (S11), Deloitte (S30): before the evidence window. Kept as dated, foundational or origin sources.
- Preprints S10, S12, S13, S25: not peer reviewed. Narration says preprint every time.
- OpenAI and Anthropic prompting guides (S20, S22): undated pages. Re-read before recording.
- NAIC count (S27): the count will change; narration gives the date.
- Foundry feature status (S4): changes monthly.
- Pronunciation of Amarsingh (S29): to be confirmed.

## 6. Genuine reversals

No concept taught in Week 1 was reversed inside the evidence window. Changes of fact inside the product window:

- The Python package moved to the 2.x series and 2.12.1 on 16 December 2026 (S7). Two briefs describe older versions.
- The Microsoft platform name is Microsoft Foundry; Azure AI Foundry and Azure AI Studio are earlier names (S31). Video 5 names it once, as an earlier name.
- Foundry evaluations are generally available, some evaluators are in preview, and the Cost and Monitoring view is in preview (S4).
- Long-context evidence is split: older models lose accuracy in the middle of long inputs, while a May 2026 preprint finds three of four newer models within six points and finds the type of filler text changes the size of the drop (S10). Video 1 teaches the narrow lesson.

## 7. Learning outcomes and topics: claim-audit status

| Item | Status | Note |
|---|---|---|
| LO 1: LLM behaviour and when one prompt is enough | Verified | Videos 1 and 2. Limits, billing and determinism read from S1 to S3 and S11. One-prompt guidance is a vendor view (S32), not a controlled study. |
| LO 2: GCS prompts on a Foundry model | Verified for the concept; hands-on pending | Video 5 carries the concept and the vocabulary of a model call. Running it is deferred and never narrated. |
| LO 3: discovery interview, symptoms and root causes, then a GCS prompt | Partly verified | Evidence for the interview itself is thin (S15, S17, S18). The four question types have no outside source. Mentored session deferred. |
| LO 4: gold set, fact-level precision and recall, hallucinations | Verified for the concepts | Videos 6 and 7. Gold-set sizing has no verified source; no size is stated. |
| Topic 1: How LLMs behave in real work | Verified | Five subtopics, Videos 1 and 2. |
| Topic 2: Client discovery | Partly verified | Eight subtopics, Videos 3 to 5. The GCS lines are the program's own framework. |
| Area D (hands-on 2, scope addition) | Verified for concepts | Videos 6 and 7. Scoring tools and steps are not taught. |
