# Provenance: Segment 7, Scoring Answers Against Verified Facts

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 1 | Illustrative: a gold set of ten verified facts about the insurer's claims process (teaching quantity, not a client figure) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | Illustrative: one correct statement against a gold set of ten facts gives precision 1/1 = 100 percent and recall 1/10 = 10 percent | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 3 | Fact-level precision divides supported statements by statements made; recall divides correctly stated gold facts by all gold facts | research-brief-chatgpt, research-brief-claude | 2 | https://arxiv.org/abs/2604.03141 2026-04-03 |  |  | |
| 4 | Illustrative Run A: 8 statements = 6 correct + 1 wrong + 1 made up; precision = 6 / 8 = 0.75 = 75 percent | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Illustrative Run A: 10 gold facts = 6 stated correctly + 1 contradicted + 3 not found; recall = 6 / 10 = 0.60 = 60 percent | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 5 | Counting convention: a wrong statement counts once as wrong and its fact once as contradicted, so correct + wrong + not found = gold facts (open decision W1-17) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Run A readings: 2 of 8 statements not correct = 1 in 4; 4 of 10 gold facts contradicted or not found = 4 in 10 | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Existing factuality evaluation methods primarily focus on precision; current LLMs perform substantially better on precision than on recall | research-brief-chatgpt | 1 | https://arxiv.org/abs/2604.03141 2026-04-03 |  |  | |
| 7 | Illustrative Run B: 9 statements = 7 correct + 1 wrong + 1 made up; 10 facts = 7 correct + 1 contradicted + 2 not found; precision 7/9 = 0.778 (about 78 percent); recall 7/10 = 70 percent | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 7 | Risks in comparing prompt versions: small samples, run-to-run variation, overfitting to one evaluation set, fixes that cause regressions | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | not cited in the document |  |  | |
| 8 | EIOPA's opinion on AI governance and risk management follows a risk-based and proportionate approach; it sets no numeric pass mark | research-brief-chatgpt, research-brief-claude | 2 | https://www.eiopa.europa.eu/publications/opinion-artificial-intelligence-governance-and-risk-management_en 2025-08-06 |  |  | |
| 8 | NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers, adopted 4 December 2023; adoption map status as of 1 April 2026 lists 25 adopting jurisdictions (24 states and the District of Columbia) | research-brief-claude | 1 | https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf 2026-04-01 |  | yes | |
| 9 | Run B as scored in the worked example: 9 statements, 7 correct, 1 wrong, 1 made up; review practice is program practice | research-brief-chatgpt, research-brief-claude | 2 | not cited in the document |  |  | |
| 10 | Illustrative cost: 10 questions x 0.204 units = 2.04 units a pass; 5 versions x 3 repeats = 15 passes; 15 x 2.04 = 30.6 units | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 10 | The usage object reports the exact token count for each request | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  |  | |
| 10 | Foundry feature readiness: Evaluations GA (some evaluators and features preview); Monitoring preview; Manage, Cost preview | research-brief-chatgpt, research-brief-claude | 2 | https://learn.microsoft.com/azure/foundry/concepts/general-availability 2026-12-16 |  | yes | |

## Single-source claims

- Scene 1: Illustrative: a gold set of ten verified facts about the insurer's claims process (teaching quantity, not a client figure) (research-brief-chatgpt)
- Scene 3: Illustrative: one correct statement against a gold set of ten facts gives precision 1/1 = 100 percent and recall 1/10 = 10 percent (research-brief-chatgpt)
- Scene 4: Illustrative Run A: 8 statements = 6 correct + 1 wrong + 1 made up; precision = 6 / 8 = 0.75 = 75 percent (research-brief-chatgpt)
- Scene 5: Illustrative Run A: 10 gold facts = 6 stated correctly + 1 contradicted + 3 not found; recall = 6 / 10 = 0.60 = 60 percent (research-brief-chatgpt)
- Scene 5: Counting convention: a wrong statement counts once as wrong and its fact once as contradicted, so correct + wrong + not found = gold facts (open decision W1-17) (research-brief-chatgpt)
- Scene 6: Run A readings: 2 of 8 statements not correct = 1 in 4; 4 of 10 gold facts contradicted or not found = 4 in 10 (research-brief-chatgpt)
- Scene 6: Existing factuality evaluation methods primarily focus on precision; current LLMs perform substantially better on precision than on recall (research-brief-chatgpt)
- Scene 7: Illustrative Run B: 9 statements = 7 correct + 1 wrong + 1 made up; 10 facts = 7 correct + 1 contradicted + 2 not found; precision 7/9 = 0.778 (about 78 percent); recall 7/10 = 70 percent (research-brief-chatgpt)
- Scene 8: NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers, adopted 4 December 2023; adoption map status as of 1 April 2026 lists 25 adopting jurisdictions (24 states and the District of Columbia) (research-brief-claude)
- Scene 10: Illustrative cost: 10 questions x 0.204 units = 2.04 units a pass; 5 versions x 3 repeats = 15 passes; 15 x 2.04 = 30.6 units (research-brief-chatgpt)

## Contradictions and the side taken

None.

## MONITOR flags

- Scene 8: NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers, adopted 4 December 2023; adoption map status as of 1 April 2026 lists 25 adopting jurisdictions (24 states and the District of Columbia)
- Scene 10: Foundry feature readiness: Evaluations GA (some evaluators and features preview); Monitoring preview; Manage, Cost preview

## Topic and learning outcomes

- Topic: Evaluating LLM outputs: fact-level precision and recall; pass marks set by risk; review before sharing; cost of repeated runs; improving a prompt from the scores
- Learning outcome: Outcome 4: evaluate LLM outputs against a gold set using fact-level precision and recall, and identify hallucinations before outputs are shared
- Learning outcome: Outcome 1: token cost (the cost of repeated evaluation runs)
