# Source attribution: Video 6, Why a Fluent Answer Can Still Be Wrong

**Status:** internal review draft (Week 1, Draft 1), built with `--ignore-gates`. This is not Gate 1 approval, not pilot approval, not academic sign-off and not production approval.

**Prepared:** 21 December 2026, from `segment6.yaml`, the built page `Segment6_video.html` and `plan/source-register.md`.

Every claim the learner hears or sees is listed below with its source. Source ids match `FDE/week1/animated-video/plan/source-register.md`. Agreement counts across the three research briefs are in the generated `Segment6_video_provenance.md`.

## 1. Sources used, re-read on 21 December 2026 (open decision W1-19)

| Id | Source | URL | Date the register holds | Found on re-read, 21 Dec 2026 | What it supports in this video | Scenes |
|---|---|---|---|---|---|---|
| S23 | Huang et al., *A Survey on Hallucination in Large Language Models*, ACM Transactions on Information Systems (arXiv 2311.05232); authors at Harbin Institute of Technology and Huawei | https://arxiv.org/abs/2311.05232 (full text: https://arxiv.org/html/2311.05232v2) | v1 9 Nov 2023; v2 19 Nov 2024 | unchanged (v2 current) | Two kinds of hallucination: "factuality hallucination emphasizes the discrepancy between generated content and verifiable real-world facts"; "faithfulness hallucination captures the divergence of generated content from user input" (with instruction, context and logical inconsistency as its subtypes). Affiliations confirmed from the full text. Narration: "answers that conflict with facts about the world, and answers that drift from the instructions or the material we supplied". | 3 |
| S24 | Min et al., *FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation*, EMNLP 2023 (arXiv 2305.14251) | https://arxiv.org/abs/2305.14251 | May 2023 | unchanged; v2 October 2023; EMNLP 2023 main conference | FActScore "computes the percentage of atomic facts supported by a reliable knowledge source"; on people biographies "ChatGPT only achieves 58%". | 6 |
| S26 | Microsoft Learn, *Test and evaluate AI workloads on Azure* (Well-Architected Framework) | https://learn.microsoft.com/en-us/azure/well-architected/ai/test | updated 30 Oct 2025 | **unchanged, updated 30 October 2025** | "Evaluation and testing ... should be considered separate processes that use distinct datasets." "Both practices are coupled in actual implementation." The page does not use the word "complement"; the narration says separate and coupled. | 9 |
| S29 | *Amarsingh v. Frontier Airlines, Inc.*, No. 24-1391 (10th Cir. 9 Feb. 2026), order and judgment (govinfo PDF) | https://www.govinfo.gov/content/pkg/USCOURTS-ca10-24-01391/pdf/USCOURTS-ca10-24-01391-0.pdf | 9 Feb 2026 | **read in full from the primary PDF**; details below | See section 2. | 5 |
| S30 | The Guardian, *Deloitte to pay money back to Albanese government after using AI in 440,000 dollar report* | https://www.theguardian.com/australia-news/2025/oct/06/deloitte-to-pay-money-back-to-albanese-government-after-using-ai-in-440000-report | 6 Oct 2025 | **The Guardian page could not be fetched on 21 Dec 2026** (the site refuses automated access). Facts re-confirmed in Fortune, 7 October 2025 (https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/). | Report for the Department of Employment and Workplace Relations; non-existent research cited; a fabricated quote from a federal court judgment; Deloitte's Australian member firm agreed to repay its last instalment; the revised version disclosed that Azure OpenAI was used. MONITOR: before the twelve-month evidence window. | 5 |

## 2. Amarsingh v. Frontier Airlines: what the court confirms

Read from the order and judgment itself, 21 December 2026.

| Fact | Court's words (page) | Narration | On screen |
|---|---|---|---|
| Court and date | United States Court of Appeals for the Tenth Circuit, filed 9 February 2026 (p. 1) | "In February twenty twenty-six the United States Court of Appeals for the Tenth Circuit ruled in Amarsingh against Frontier Airlines." | "Tenth Circuit, 9 February 2026"; "Amarsingh v. Frontier Airlines." |
| Who | "Kusmin L. Amarsingh, an attorney representing herself" (p. 1); "pro se" (p. 6) | "The appellant, an attorney representing herself" | "The appellant represented herself." |
| What was wrong | "citations to nonexistent cases and attribution of propositions or quotations to two real cases that did not stand for the propositions or contain the quotations"; "seven cases we could not locate"; "the seven fabricated case citations" (p. 12) | "cited seven cases the court could not find and attributed to two real cases quotations they do not contain" | "Seven cited cases could not be found." "Two real cases were misquoted." |
| AI use and checking | "admitted that she had used a GenAI tool--ChatGPT--as a research and drafting aid"; "did not verify that the seven cases existed or that the two quotations actually appeared in the real cases" (p. 12) | "She told the court she had used ChatGPT and had not checked the results." | "ChatGPT was used, and the output went unchecked." |
| Sanction | "Amarsingh must pay $1,000 to Frontier to offset attorney fees and costs Frontier incurred" (p. 17) | "ordered her to pay one thousand dollars to Frontier toward its legal costs" | "She must pay Frontier 1,000 dollars." "The sum offsets Frontier's legal costs." |
| Referral | "transmit a copy of this Order and Judgment ... to the appropriate attorney-disciplinary authority of the State of Maryland" (p. 18) | "sent its decision to the attorney disciplinary authority in Maryland" | "Maryland's disciplinary authority was told." |

What the court did **not** decide and the video does not say: the order is "not binding precedent" (p. 1 footnote); the court affirmed the dismissal of the underlying claims on their merits, which the video does not discuss. The sanction was against the appellant, payable to the airline; the court declined harsher sanctions citing her candour and remorse. The video's conclusion ("a statement we cannot trace to something verified cannot be relied on, whoever wrote it") is stated as our conclusion, separate from the confirmed facts, on screen ("What the sources confirm" against "Our conclusion") and in speech ("Those are the confirmed facts. Our conclusion is narrower").

## 3. Claims by scene, as spoken

| Scene | Claim as narrated (shortened) | Source | On screen |
|---|---|---|---|
| 1 | The model's summary of how the insurer handles a claim is illustrative; four statements in three sentences. | Illustrative, hypothetical. The sheet gives no description of the insurer's process. | "Model answer, hypothetical"; "Illustrative" |
| 3 | Hallucination defined; a 2023 survey by researchers at Harbin Institute of Technology and Huawei separates two kinds. Gold set and atomic fact defined. | S23 (definitions of gold set and atomic fact are lesson wording) | Caption with authors, journal, arXiv id and date |
| 4 | A model writes the likeliest next words; likelihood measures fit with what usually comes next; the gap widens when the files are silent unless the prompt allows "not found". | Lesson (mechanism stated in plain words); no figure | "Schematic of tone against accuracy for one sentence, not a measurement." |
| 5 | Amarsingh v. Frontier Airlines (section 2). Deloitte Australia, October 2025: repaid the final instalment; report for the federal employment department cited works that do not exist and carried a made-up quotation from a court judgment; the corrected version disclosed the use of a generative AI tool. | S29; S30 (re-confirmed in Fortune) | Caption naming the case, The Guardian and Fortune with dates |
| 6 | The summary split into four atomic facts. FActScore (2023) gives the share of an answer's atomic facts that a reliable knowledge source supports; ChatGPT reached fifty-eight percent on biographies written by models of that time. | S24; illustrative sentence | Bar at 58 percent on a 0 to 100 percent axis, labelled "Share of atomic facts supported" and "ChatGPT, biographies of people, 2023 models"; caption with authors, venue, arXiv id |
| 7 | Sorting the four facts against an illustrative four-fact gold set: two correct, one wrong, one made up, and one gold fact not found. | Illustrative; labels are lesson; "two kinds of hallucination" draws on S23 | "Four verified facts. Illustrative."; caption "Illustrative: the summary and the gold set are hypothetical, not the insurer's real process." |
| 8 | How a gold set is built and its limits; facts held aside. | Lesson (program practice; no outside source retrieved for sizing, as the plan records) | Set-size bars captioned "Number of facts in the set, illustrative, no scale." |
| 9 | Testing and evaluation answer different questions; Microsoft's Well-Architected guidance, updated October 2025, treats them as separate processes with distinct datasets, coupled in practice. Illustrative project: unit tests and the gold set on one feature. | S26; illustrative project | Caption with page title and date; "Illustrative project" |

## 4. Corrections to the Phase 3 narration on the evidence

| Scene | Phase 3 text | Draft 1 text | Reason |
|---|---|---|---|
| 5 | "The court filing the plaintiff submitted" | "The appellant, an attorney representing herself, submitted arguments" | The court calls her the appellant and records that she is an attorney representing herself. "Brief" is avoided because it is banned production vocabulary in narration. |
| 5 | "described two real ones wrongly" | "attributed to two real cases quotations they do not contain" | Closer to the court's words: propositions or quotations attributed to two real cases that did not contain them. |
| 5 | "ordered her to pay one thousand dollars to the airline" | "to Frontier toward its legal costs" | The order says the payment offsets Frontier's attorney fees and costs. |
| 5 | "The Guardian reported that Deloitte Australia had produced a report ..." | "Deloitte Australia agreed to repay the final instalment of a government contract ... The corrected version disclosed the use of a generative AI tool." | The Guardian page could not be re-read; the facts kept are those Fortune (7 October 2025) confirms. The video does not say the errors were caused by AI: Deloitte disclosed the tool's use and did not attribute the errors to it. No refund figure is stated (the briefs disagree on it). |
| 6 | "one ChatGPT-based system reached only fifty-eight percent" | "ChatGPT reached fifty-eight percent" | The abstract's own wording names ChatGPT. "Only" is dropped as evaluative. |

## 5. Items to re-check on the recording date (W1-19)

- **S26:** the page date (30 October 2025) and the "separate processes ... coupled" wording.
- **S30:** re-read The Guardian page by hand, since automated access failed; keep or drop the case on the academic owners' decision (W1-18, pre-window source).
- **S29:** no change expected; the order is final as filed.

No market material, salary, job count or adoption statistic appears in the video.
