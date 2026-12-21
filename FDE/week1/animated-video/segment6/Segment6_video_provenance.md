# Provenance: Segment 6, Why a Fluent Answer Can Still Be Wrong

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | Two kinds of hallucination: factuality (conflict with verifiable real-world facts) and faithfulness (divergence from user input, instructions or supplied context) | research-brief-claude | 1 | https://arxiv.org/html/2311.05232v2 2024-11-19 |  |  | |
| 4 | Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Amarsingh v. Frontier Airlines, No. 24-1391, 10th Cir., 9 February 2026: an attorney representing herself; seven fabricated case citations and quotations attributed to two real cases that do not contain them; she admitted using ChatGPT and not verifying; ordered to pay 1,000 dollars to Frontier to offset its fees and costs; order sent to the attorney-disciplinary authority of Maryland | research-brief-chatgpt | 1 | https://www.govinfo.gov/content/pkg/USCOURTS-ca10-24-01391/pdf/USCOURTS-ca10-24-01391-0.pdf 2026-02-09 |  |  | |
| 5 | October 2025: Deloitte Australia agreed to repay the final instalment of its contract for a report to the Department of Employment and Workplace Relations that carried references to nonexistent works and a fabricated quotation from a Federal Court judgment; the revised version disclosed the use of a generative AI tool (Azure OpenAI) | research-brief-gemini | 1 | https://www.theguardian.com/australia-news/2025/oct/06/deloitte-to-pay-money-back-to-albanese-government-after-using-ai-in-440000-report 2025-10-06 | Published before the twelve-month evidence window (opens 21 December 2025). The Guardian page could not be fetched on 21 December 2026; the facts used were re-confirmed in Fortune, 7 October 2025. | yes | |
| 6 | FActScore computes the percentage of atomic facts supported by a reliable knowledge source; on people biographies ChatGPT only achieves 58% | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://arxiv.org/abs/2305.14251 2023 |  |  | |
| 6 | Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 7 | Two kinds of hallucination: factuality (conflict with verifiable real-world facts) and faithfulness (divergence from user input, instructions or supplied context) | research-brief-claude | 1 | https://arxiv.org/html/2311.05232v2 2024-11-19 |  |  | |
| 7 | Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 8 | Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 9 | Evaluation and testing should be considered separate processes that use distinct datasets; both practices are coupled in actual implementation | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/azure/well-architected/ai/test 2025-10-30 |  |  | |
| 9 | Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process | research-brief-chatgpt | 1 | not cited in the document |  |  | |

## Single-source claims

- Scene 1: Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process (research-brief-chatgpt)
- Scene 3: Two kinds of hallucination: factuality (conflict with verifiable real-world facts) and faithfulness (divergence from user input, instructions or supplied context) (research-brief-claude)
- Scene 4: Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process (research-brief-chatgpt)
- Scene 5: Amarsingh v. Frontier Airlines, No. 24-1391, 10th Cir., 9 February 2026: an attorney representing herself; seven fabricated case citations and quotations attributed to two real cases that do not contain them; she admitted using ChatGPT and not verifying; ordered to pay 1,000 dollars to Frontier to offset its fees and costs; order sent to the attorney-disciplinary authority of Maryland (research-brief-chatgpt)
- Scene 5: October 2025: Deloitte Australia agreed to repay the final instalment of its contract for a report to the Department of Employment and Workplace Relations that carried references to nonexistent works and a fabricated quotation from a Federal Court judgment; the revised version disclosed the use of a generative AI tool (Azure OpenAI) (research-brief-gemini)
- Scene 6: Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process (research-brief-chatgpt)
- Scene 7: Two kinds of hallucination: factuality (conflict with verifiable real-world facts) and faithfulness (divergence from user input, instructions or supplied context) (research-brief-claude)
- Scene 7: Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process (research-brief-chatgpt)
- Scene 8: Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process (research-brief-chatgpt)
- Scene 9: Evaluation and testing should be considered separate processes that use distinct datasets; both practices are coupled in actual implementation (research-brief-chatgpt)
- Scene 9: Illustrative only: the insurer's claims summary, its four atomic facts and the four-fact gold set are hypothetical; the sheet gives no description of the insurer's process (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 5: October 2025: Deloitte Australia agreed to repay the final instalment of its contract for a report to the Department of Employment and Workplace Relations that carried references to nonexistent works and a fabricated quotation from a Federal Court judgment; the revised version disclosed the use of a generative AI tool (Azure OpenAI). Contradiction: Published before the twelve-month evidence window (opens 21 December 2025). The Guardian page could not be fetched on 21 December 2026; the facts used were re-confirmed in Fortune, 7 October 2025.. Side taken: kept as an illustration of the cost of unchecked output; no refund figure and no causal attribution to AI are stated.

## MONITOR flags

- Scene 5: October 2025: Deloitte Australia agreed to repay the final instalment of its contract for a report to the Department of Employment and Workplace Relations that carried references to nonexistent works and a fabricated quotation from a Federal Court judgment; the revised version disclosed the use of a generative AI tool (Azure OpenAI)

## Topic and learning outcomes

- Topic: Scope additions (proposal P1, Area D concepts): why plausible is not correct; gold sets: purpose and limits; fact-level evaluation (splitting into atomic facts); the four categories; evaluation next to software testing
- Learning outcome: Outcome 4: evaluate LLM outputs against a gold set at the level of facts, and identify hallucinations before outputs are shared (concepts only; precision and recall arithmetic is out of scope here)
