# Week 1 reconciliation matrix

One row per research question in `research-questions.md`, dated 18 December 2026. Columns summarise what each brief said and what the original sources showed. Briefs: `research-brief-chatgpt.md`, `research-brief-gemini.md`, `research-brief-claude.md`.

| Research question | ChatGPT | Gemini | Claude | Original source verification | Final consolidated interpretation | Outstanding concerns |
|---|---|---|---|---|---|---|
| A1 Tokens: what an engineer needs to know | Tokens as the unit of limits and billing; accurate | Right idea; adds low-quality tokenizer sources | Plain explanation; correct | S1 and S2 count limits and charges in tokens | Define token as the unit; do not state characters per token | No official source for characters per token (X13) |
| A2 Context window vs maximum output | Correct; lists limits with deployment types | Correct; says the window is a hard bound for input plus output | Correct but cites the Azure Government page | S1 table read 18 Dec 2026 | Window holds question and answer together; output room is what is left; hypothetical figures only | Re-check limits on the recording date |
| A3 Long-context limits | Liu, Chroma, a May 2026 preprint; precise | Liu, Chroma; adds unsupported prices | Liu and Chroma; shorter | S8, S9, S10 abstracts read | Position effect, 18 models, and the 2026 preprint with its filler caveat | Preprint not peer reviewed; model-specific |
| A4 Documents in the prompt: when it works, when it breaks | Conditions listed; mostly supported | Six dimensions, specific prices | Short list | S19 for grounding; S5 for the privacy statement | Four conditions that help and four ways it breaks, including privacy | Privacy page last updated 5 Jun 2026 |
| A5 Reasoning, non-reasoning, hybrid | Billing and window effect correct | Correct | Correct; uses hybrid as a category | S2 for tokens and effort; S14 for the origin of hybrid | Reasoning tokens counted as output; hybrid is one vendor's term | S2 is inconsistent on some parameters |
| A6 Non-determinism | Seed and temperature caveats | Strong on temperature zero | Correct | S3, S11 | Same prompt can return different answers; judge by repeated runs | Open-model demonstration, not an Azure deployment |
| A7 Token cost and observation | Usage fields; status of cost features | Specific prices | Cost method without prices | S2 usage fields; S4 status; S6 placeholders | Cost arithmetic on labelled hypothetical rates | No official prices usable |
| A8 Is one prompt enough | Staged view | Detailed but vendor-heavy | Brief | S32 read | Start with the simplest solution; add only when needed | Vendor guidance, not a controlled study |
| B1 Vague, incomplete or conflicting client requirements | Thin; NaPiRE mentioned | RAND cited | Thin | S15 read; S16 background only | Vague request is a starting point; leaders misreading the problem is the first RAND root cause | Evidence is thin; recorded as W1-14 |
| B2 Stakeholder expectations | Surveys cited without retrieval | Secondary figures | Short | S15 only used | Treated inside B1; no adoption statistics used | DSIT and analyst figures unverified (X8, X9) |
| B3 Interviewing methods and the four question types | Reports that no source gives the four types | Elicitation methods | Reports the same | No source found for the grouping | Taught as working practice | Decision W1-12 |
| B4 Limits of the Five Whys | Brief mention | Specific percentages and four flaws | Mention | S17 read | One causal chain oversimplifies; map causes and test them | X3 figures not found |
| B5 Evidence-backed hypothesis | Structure given | Structure given | Structure given | No outside method needed; MATCH story S18 for the assumption test | Observation, assumption, hypothesis; labelled illustrative | None |
| B6 Recording unknowns | Template contents | Template contents | Template contents | No documented template source retrieved | Open questions listed as part of a discovery summary | Template source open, W1-15 |
| B7 LLM-supported discovery and meta-prompting | Discusses use and limits | Cites Suzgun and Kalai meta-prompting | Short | X11 not retrieved | Model can prepare questions and find gaps; cannot replace the interview | Terminology differs from the literature, W1-13 |
| C1 Vendor guidance on goals, context, format, success | Four guides compared | Compared | Compared | S19 to S22 read | Guides recommend the ingredients; GCS is the program's pattern | OpenAI and Anthropic pages undated |
| C2 Success criteria in a prompt | Distinguishes acceptance criteria | Same | Same | S22 for success criteria | Two kinds of criteria: in the prompt and for acceptance | None |
| C3 Vague against structured prompts | Directional evidence | 22.6 and 93.1 percent | Brief | S12, S13 abstracts | Direction only | X2 not found |
| C4 Constraints, sources and the not found out | Matches Microsoft guidance | Correct | Correct | S19 | Give the model an out and supply the sources | None |
| C5 Does the output meet the business need | Worked example | Worked example | Short | Program practice | Read output against the need, not the style | None |
| C6 Where the prompt lives in a Foundry call | Names project, deployment, playground | Adds store setting | Names deployment | S31, S7 | One platform scene; naming only | X6 not used; hands-on owner decides tools |
| D1 Plausible is not correct; hallucination | Taxonomy mentioned | Taxonomy and cases | Short | S23 full text; S29, S30 | Factuality versus faithfulness; two dated cases | S30 pre-window |
| D2 Gold sets | Purpose and construction | Purpose | Purpose | No sizing source verified | Purpose and design qualities; no size | W1-16 |
| D3 Fact-level precision and recall | Worked example | Correct | Worked example | S24, S25 abstracts | One counting convention, both sums checkable | W1-17 |
| D4 Pass marks | Risk-based | Risk-based | Risk-based | S27, S28 | No universal number; set by risk | None |
| D5 Review before sharing | Practice described | Practice described | Brief | S29 as the case | Check before anything leaves our hands | None |
| D6 Token tracking across runs | Status of cost features | Specific tools | Method | S4 | Arithmetic plus one sentence of status | Status changes |
| D7 Improving prompts from findings | Risks named | Risks named | Brief | Program practice | Change one thing, rerun, compare on the same facts | None |
| D8 Evaluation and testing | Cites Well-Architected | Same | Same | S26 read | Separate and coupled | Page says separate, not complement |

The per-brief columns summarise how each brief treated the question at the level recorded during the review. The verification and interpretation columns are the authoritative record.
