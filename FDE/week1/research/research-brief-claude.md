# Research Brief: Week 1 — Prompting, Discovery and Evaluations (AI Forward Deployed Engineer Program, Course 1, Stage 1)

The evidence supports teaching Week 1 as one connected claim: an LLM's output is a probabilistic, token-priced answer that degrades with long or cluttered context, so an FDE must discover the real problem first, state it as an explicit goal, context and success definition, and check outputs fact by fact against verified facts before anyone sees them. Most technical claims in the unit are supported by current Microsoft and research sources; GCS, the four question types and the four scoring categories are the program's own teaching frameworks, and "hybrid" models and "discovery as meta-prompting" differ from external usage. Scope: areas A–D; research date 18 December 2026; product window from 18 June 2026; evidence window from 18 December 2025. Pre-work (Five Whys, three spaces, request vs problem, testing vs evaluation) is assumed, not re-taught.

**TL;DR**
- LLM behaviour (LO1) is well evidenced: current Microsoft documentation confirms reasoning tokens are billed as output and share the context window, seeded output is not guaranteed deterministic, and limits vary by model and deployment type; peer-reviewed and 2026 work shows accuracy falls with context length and information position.
- GCS (LO2), the four discovery question types (LO3) and correct/wrong/made-up/not-found (LO4) are teaching frameworks; no external source uses the GCS name, but its parts (clear goals, context, success criteria, "say when unsure") map onto official Microsoft and Anthropic guidance. "Meta-prompting" in the literature means something different.
- Fact-level evaluation has a peer-reviewed basis (FActScore), which measures precision and explicitly not recall; no authoritative universal pass threshold exists; for insurance, the NAIC Model Bulletin (adopted 4 December 2023; map status 1 April 2026) is the most relevant documented governance text.\[1\]

## 1. Scope and coverage

- **Research date:** 18 December 2026. **Product window:** features, models, prices, limits and SDKs from pages published or updated on or after 18 June 2026. **Evidence window:** industry, benchmark and adoption evidence dated on or after 18 December 2025; older items only as justified foundational sources.
- **Assumed from pre-work:** request vs problem, symptoms vs root causes and the Five Whys (extended in B4); the three spaces (A8 points forward); testing vs evaluation (extended in D8).
- **Learning outcome mapping:** LO1 → 3.A1–A8, 4, 6. LO2 → 3.C1–C6, 4, 6. LO3 → 3.B1–B7, 3.C5, 6. LO4 → 3.D1–D8, 4, 6.
- **Stop rule:** 34 sources read (below the 60 cap). Topic 1 (LLM behaviour) met the three-sources-with-one-primary rule; Topic 2 (client discovery and GCS) did not for discovery-specific sub-questions (section 10).

## 2. Concept map (teaching order)

Volume guidance: **A** 8 concepts (5 heavy); **B** 7 concepts (3 heavy, mostly evidence-thin); **C** 6 concepts (2 heavy); **D** 8 concepts (4 heavy).

| # | Concept | Type | Load |
|---|---|---|---|
| A1 | Tokens as unit of input, output and billing | conceptual | light |
| A2 | Context window vs max output vs reliably used context | conceptual + platform-specific | heavy |
| A3 | Long-context degradation (length, position, distractors) | conceptual | heavy |
| A4 | Documents in the prompt: limits, confidentiality, data handling | conceptual + platform-specific | heavy |
| A5 | Reasoning vs non-reasoning (and "hybrid") | conceptual + platform-specific | heavy |
| A6 | Non-determinism and repeatability controls | conceptual + platform-specific | heavy |
| A7 | Token cost of a task | conceptual + hands-on | medium |
| A8 | When one prompt is enough (Stage 1 boundary) | conceptual | medium |
| B1–B2 | Vague briefs; expectation gaps | conceptual / mentored-session | medium (thin) |
| B3 | Executive sponsor interview; four question types (program framework) | mentored-session | heavy |
| B4 | Symptoms vs root causes; limits of Five Whys | conceptual | medium |
| B5–B6 | Problem hypothesis; open questions; Discovery Brief | mentored-session | heavy |
| B7 | LLM-assisted discovery; "discovery as meta-prompting" | conceptual | medium |
| C1–C4 | GCS (program framework) and external equivalents; success criteria; constraints/sources/"not found" | conceptual | heavy |
| C5 | Judging fit to business requirement | conceptual | medium |
| C6 | Where a prompt lives in Foundry; Responses vs Chat Completions | platform-specific | medium |
| D1 | Hallucination taxonomy; program's four categories | conceptual | heavy |
| D2–D3 | Gold set; fact-level precision and recall | conceptual + hands-on | heavy |
| D4–D5 | Pass marks; review before sharing; insurance regulation | conceptual | medium |
| D6–D7 | Token tracking across runs; improving prompts | platform-specific + hands-on | medium |
| D8 | Evaluation complements testing | conceptual | light |

## 3. Topic sections

### Area A — How LLMs behave in real work (LO1)

**A1. Tokens.** *Plain idea:* a model reads and writes text in chunks called tokens; limits and bills count tokens, not words or pages. *Mechanism:* every request has input tokens (instructions plus documents), output tokens and, on reasoning models, hidden reasoning tokens. Microsoft defines the context window as "the total number of tokens that a model can process in a request" [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-18].\[2\] *Established vs simplification:* tokens as the unit of limits and billing is established; rules of thumb such as "one token ≈ four characters" were not retrieved from a current official source and should not be taught as fact (section 9). *FDE consequence:* size documents in tokens before promising "the model can read the whole file".

**A2. Context window, maximum output and reliable use.** *Plain idea:* three numbers: the window (total budget), the output cap (a ceiling, not a promise) and what the model uses well (usually less; A3). *Mechanism:* "Input tokens, generated output tokens, and reasoning tokens share the available context budget. More input leaves fewer tokens for generation." Max Output Tokens "sets an upper limit, not a guaranteed output size" [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-18].\[2\]

*Evidence (as of access date):*
- `gpt-chat-latest` (2026-10-07, Preview): 128,000 window, 128,000 max output; the 2026-08-06 version: 400,000 (input 272,000, output 128,000) [same source].\[2\]
- Limits differ by deployment type: in Azure Government, gpt-4.1 lists 1,047,576 as "not available", 128,000 for standard and provisioned managed, and 300,000 for batch [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-gov, published undated, accessed 2026-12-18].\[3\]
- Microsoft advises reserving "at least 25,000 tokens for reasoning and output" while learning a workload [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-03, accessed 2026-12-18].\[4\]

*Misreading:* "a bigger window means equal use" (A3). *Worked example (illustrative):* the insurer's annual report, claims process notes and complaint summaries go into one prompt; their token count is an unknown the learner measures, subtracts from the deployment's window, and checks that room remains for reasoning and output.

**A3. Limits of long contexts.**
- *Plain idea:* more text can make answers worse even when the answer is present.
- Liu et al. found "performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades" in the middle [source: https://arxiv.org/abs/2307.03172, published 2023-07-06, accessed 2026-12-18].\[5\]\[6\] *Justification:* foundational peer-reviewed (TACL) position study; no newer source replaces it.
- Chroma's technical report (Hong, Troynikov, Huber, 14 July 2025) states that its "experiments hold task complexity constant while varying only the input length", covers 18 LLMs "including the state-of-the-art GPT-4.1, Claude 4, Gemini 2.5, and Qwen3 models", and finds "model performance degrades as input length increases, often in surprising and non-uniform ways" [source: https://www.trychroma.com/research/context-rot, published 2025-07-14, accessed 2026-12-18; https://github.com/chroma-core/context-rot, published 2025-07-14, accessed 2026-12-18]. *Justification:* the only controlled length-only study retrieved; pre-window.
- An in-window 2026 preprint by Sam Martin and Fabien Roger (Anthropic) reports that Opus 4.6, GPT 5.4 and Gemini 3.1 "miss these actions 2× to 30× more often when they occur after 800K tokens of benign activity", and that Opus 4.6 (thinking) recall "decreases from 98.6% to 88%" on MonitorBench, with extended thinking and reminder prompting only partly mitigating [source: https://arxiv.org/pdf/2605.12366, published 2026-05-12, accessed 2026-12-18].
- *Replication:* the qualitative finding recurs across 2023 peer-reviewed, 2025 technical-report and 2026 preprint work on different model generations; magnitudes are task- and model-specific, so never quote one benchmark's percentage as general.
- *FDE consequence:* place instructions and the question where they are easy to find, trim irrelevant pages, and test recall of facts placed mid-document.
- *Quotable:* "performance is often lowest when models must use information in the middle" (Liu et al.).\[6\]

**A4. Documents in the prompt.**
- *Works when:* material fits comfortably, is text rather than scans, is internally consistent, and may lawfully be sent.
- *Breaks with:* length (A3); distractors and conflicting documents, which Chroma reports compound degradation [source: https://github.com/chroma-core/context-rot, published 2025-07-14, accessed 2026-12-18]; cost, since some Azure OpenAI models price "short context" and "long context" requests differently by input tokens per request [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-18];\[2\] scanned or unstructured material (no official guidance retrieved; section 10).
- *Boundary with retrieval:* when material does not fit or is mostly irrelevant per question, retrieval (later weeks) is indicated; Anthropic notes augmenting a single call with retrieval is often enough [source: https://www.anthropic.com/research/building-effective-agents, published 2024-12-19, accessed 2026-12-18].\[7\]\[8\]
- *Data handling in Foundry:* for Models sold by Azure, prompts and completions "are NOT available to OpenAI or other providers" and "are NOT used to train any generative AI foundation models without your permission or instruction"; the models are stateless [source: https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy, published 2026-05-18, accessed 2026-12-18].\[9\]
- *Location:* processing is in the customer-specified geography, except Global deployments may process "in any geography where the relevant model sold by Azure is deployed" and DataZone within the zone; data at rest stays in the designated geography. The Responses API "stores message history"; abuse monitoring may store selected prompts and completions [same source].\[9\]
- *Confirm with the client first:* may documents leave their systems; which deployment type (residency) is acceptable; is stored conversation state acceptable; must personal data be removed.
- *Caveat:* the page's ms.date (2026-05-18) predates the product window; confirmed live at its canonical address on the access date (section 9).

**A5. Reasoning, non-reasoning and "hybrid".**
- *Official framing:* reasoning models "spend more time processing and understanding the user's request"; reasoning tokens "occupy space in the context window and are billed as output tokens", reported in `completion_tokens_details.reasoning_tokens` (Chat Completions) or `output_tokens_details.reasoning_tokens` (Responses).\[4\]
- *Controls:* `reasoning_effort` values "vary by model" (`none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`); defaults vary (e.g. `gpt-6-sol` defaults to `medium`); use `xhigh` "when your evaluations show a gain that justifies the extra latency and cost". A response can return "incomplete" after you pay for input and reasoning tokens [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-03, accessed 2026-12-18].\[4\]
- *"Hybrid":* not found in the official sources retrieved. Closest documented behaviours: models accepting `reasoning_effort: none` (no reasoning), and `gpt-chat-latest`, which "uses a fixed, nonzero reasoning level" that cannot be configured [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-18].\[2\] Teach "hybrid" as the program's label for switchable reasoning, not an industry category (section 8).
- *Categorisation (as of access date):* GPT-5, GPT-5.x, GPT-6.x and o-series are documented reasoning models; gpt-oss is "open-weight reasoning models"; GPT-4.1 and GPT-4o families are listed without the reasoning label [same source].\[2\]
- *Misreading:* "more reasoning is always better"; Microsoft ties higher effort to more tokens, latency and cost and recommends `none` for latency-critical classification.\[4\]
- *Quotable:* "they occupy space in the context window and are billed as output tokens" (Microsoft Learn).\[4\]

**A6. Non-determinism.**
- OpenAI states Chat Completions "are non-deterministic by default" and offers `seed` and `system_fingerprint` for "(mostly) deterministic outputs" [source: https://platform.openai.com/docs/guides/advanced-usage, published undated, accessed 2026-12-18].\[10\] Microsoft: "Determinism isn't guaranteed with reproducible output", with variability possible even when seed and fingerprint match [source: https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output, published undated, accessed 2026-12-18].\[11\]
- Current reasoning models "other than GPT-6 Astra don't support" temperature, top_p, presence_penalty, frequency_penalty, logprobs, top_logprobs, logit_bias or max_tokens [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-03, accessed 2026-12-18].\[4\]\[12\]
- *Meaning:* "temperature zero gives identical output" cannot be promised, and on most current reasoning models temperature is not accepted. *FDE consequence:* evaluate over repeated runs and report a range.
- *Quotable:* "Determinism isn't guaranteed with reproducible output." (Microsoft Learn).\[11\]

**A7. Token cost of a task.**
- *Mechanism:* cost = input tokens × input price + (visible output + reasoning tokens) × output price; cached input may be cheaper; Batch on Global Standard is offered "for a 50% discount" [source: https://azure.microsoft.com/en-us/pricing/details/azure-openai/, published undated, accessed 2026-12-18].\[13\]
- *Observing:* the usage object returns `input_tokens`, `input_tokens_details.cached_tokens`, `output_tokens`, `output_tokens_details.reasoning_tokens` and `total_tokens` [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-03, accessed 2026-12-18].\[4\]
- *Prices:* the official page rendered no per-token values on the access date; none quoted (section 9).\[13\]
- *Worked example (illustrative teaching quantities):* assume documents of 60,000 input tokens, an answer of 1,500 output tokens and 4,000 reasoning tokens. One run = 60,000 × P_in + 5,500 × P_out, where P_in and P_out are stated unknowns read from the pricing page in the lab. Ten gold-set questions × 3 repeats = 30 runs = 30 × that.
- *Tell the client:* cost scales with document size, run count and reasoning effort; quote ranges from measured usage.

**A8. When a single prompt is enough.**
- Anthropic recommends "finding the simplest solution possible, and only increasing complexity when needed" and says optimizing single LLM calls "is usually enough" for many applications [source: https://www.anthropic.com/research/building-effective-agents, published 2024-12-19, accessed 2026-12-18].\[8\]\[14\] *Justification:* widely cited vendor position; no newer retrieved source replaces it.
- Microsoft: "If you only need to send prompts to a model with no tools or orchestration, start with a single model call" [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-18].\[15\]
- *Program framing:* "Stage 1: goal-oriented prompting is enough" is the program's own staging, not an industry standard; it builds on the pre-work's five options.
- *Forward signals only:* documents do not fit or keep growing; the task needs live data or actions; repeated evaluations keep failing despite better prompts.

### Area B — Client discovery (LO3)

**B1. Vague client briefs.** No in-window requirements-engineering study was retrieved (section 10). Teach the insurer brief ("too slow", no numbers, no owner) as a *request* in the pre-work's sense; the FDE's first output is questions, not a prompt. Present "always quantify" as program guidance, not a measured finding.

**B2. Stakeholder expectations and stalled AI initiatives.** No dated, attributed primary survey on discovery-stage failure was retrieved within the window; no statistic is offered (section 10).

**B3. Interview methods and the four question types.** Open, probing, quantifying and confirming is a **teaching framework**; no retrieved source establishes it as a taxonomy (section 8). Insurer examples (illustrative; assume no facts):
- *Open:* "Walk me through what happens from the moment a claim is reported until it is paid."
- *Probing:* "You said claims are 'too slow' — slow compared with what, and who noticed first?"
- *Quantifying:* "Do you measure time from first notice to settlement today? If so, where is it recorded and who owns it?"
- *Confirming:* "So the concern is time to settlement on claims that generate complaints, not all claims — is that right?"

**B4. Beyond the Five Whys (extends pre-work).** Card argues the 5 whys "so grossly oversimplifies the process of problem exploration that it should not be used at all", because one chain yields a single root cause per pathway and different teams reach different causes [source: https://studylib.net/doc/26239290/the-problem-with-5-why-s, published 2017-08-01 (BMJ Qual Saf 26(8):671–677), accessed 2026-12-18].\[16\]\[17\] *Justification:* standard peer-reviewed critique; no newer source retrieved. *FDE consequence:* treat complaints, regulator questions and slowness as symptoms with possibly several causes; ask for evidence at each link; keep more than one candidate cause open. *Quotable:* "grossly oversimplifies the process of problem exploration" (Card).\[17\]

**B5–B6. Hypothesis, open questions and the Discovery Brief.** No documented consulting method or template was retrieved (section 10). Teaching structure (illustrative): *Observed* (what the COO said, attributed); *Assumed* (unverified); *Hypothesis* (tentative candidate cause); *Would confirm*; *Would refute*; *Open questions* (with owner and date). A hypothesis stays tentative by naming refuting evidence and writing "unknown" wherever no number was given.

**B7. LLMs in discovery and "meta-prompting".**
- *Literature:* Suzgun and Kalai define meta-prompting as scaffolding that turns one LM into a "conductor" that splits tasks among "expert" instances of itself; with GPT-4 and a Python interpreter it surpassed standard prompting by 17.1% averaged across tasks [source: https://www.semanticscholar.org/paper/Meta-Prompting:-Enhancing-Language-Models-with-Suzgun-Kalai/59eeb8a259ef2a9c981868470480f53b67854060, published 2024-01-23, accessed 2026-12-18].\[18\]\[19\]
- *Program usage differs:* "discovery as meta-prompting" means a human turns interview answers into a prompt; teach it as program terminology (section 8).
- *Risks:* invented client facts (D1); stored prompts under stateful APIs (A4); a model's guess presented as a finding. A model has no access to unrecorded client facts, so it cannot replace stakeholder conversations (an inference from A4 and D1, not a measured finding).

### Area C — Goal-oriented prompting with GCS (LO2)

**C1. Official guidance and the GCS mapping.**
- *Microsoft:* "Keep instructions unambiguous", "Avoid conflicting rules", "Make the 'fallback behavior' explicit"; "A system message influences the model, but it doesn't guarantee compliance" [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering, published undated, accessed 2026-12-18].\[20\]
- *Anthropic:* "Claude responds well to clear, explicit instructions"; the "key test" is showing the prompt to a colleague with minimal context; for research, "Provide clear success criteria" [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-18].\[21\] OpenAI and Google guides were not retrieved (section 10).
- *Mapping:* Goal → clear, explicit instructions; Context → role, audience, sources, documents; Success → success criteria and output format; the program's "constraints and sources" → Microsoft's scope, boundaries and fallback behaviour.\[22\]
- *Name:* no retrieved external source uses "GCS (Goal-Context-Success)"; it is the program's teaching framework.

**C2. Success criteria in a prompt vs acceptance criteria.** Anthropic lists clear success criteria, plus ways to test empirically against them, as prerequisites for prompt engineering [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, published undated, accessed 2026-12-18].\[23\] No controlled study showing that stating criteria *in the prompt* improves quality was retrieved (section 10). A prompt's success criterion tells the model what good looks like (illustrative: "list each cited cause of delay with document and page"); an acceptance criterion is applied afterwards by the evaluator (D4).

**C3. Vague vs structured prompts.** No in-window controlled comparison was retrieved. Teaching pair (illustrative): *Plain:* "Why are our claims slow?" *GCS:* Goal — "List the causes of claim delay that the attached documents state or imply." Context — "Three documents follow; use only them." Success — "Each cause has a quote and a document name; write 'not found' if unsupported." Effects are model- and version-dependent, which is why both variants are evaluated (D7).

**C4. Constraints, sources and "say when not found".** Microsoft advises explicit fallback behaviour and cautions that instructing "I don't know" "doesn't guarantee that the request will be honored" [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering, published undated, accessed 2026-12-18; https://learn.microsoft.com/en-ie/azure/ai-foundry/openai/concepts/advanced-prompt-engineering?view=foundry-classic, published undated, accessed 2026-12-18].\[20\]\[24\] Restricting to supplied sources narrows but does not remove hallucination, hence D1–D5.

**C5. Does the output answer the business requirement?** Fluency is not fitness: check each claim against the discovery hypothesis and the gold set (D3). Example (illustrative): an output that fluently summarises the annual report but omits complaint handling times has not addressed the COO's concern, whatever its precision.

**C6. Where a prompt lives in Foundry.** Instructions go in a system or developer message ("Developer messages … are functionally the same as system messages") [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-03, accessed 2026-12-18],\[4\] in a prompt agent's `instructions`, in the portal playground, or in code [source: https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code, published 2026-12-02, accessed 2026-12-18].\[25\] Microsoft lists the Responses API as the successor to the Assistants API, and v1 stable routes (`/openai/v1/`) as replacing monthly `api-version` parameters [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-18].\[15\] For one goal-oriented prompt, both APIs carry the same instructions; Responses adds stored state with data implications (A4).

### Area D — Evaluating LLM outputs (LO4)

**D1. Plausible is not correct.** Huang et al. define hallucination as "generating plausible yet nonfactual content" and propose a taxonomy distinguishing factuality from faithfulness [source: https://arxiv.org/abs/2311.05232, published 2023-11-09, accessed 2026-12-18].\[26\] *Justification:* peer-reviewed survey (ACM TOIS) not replaced by an in-window source.\[26\] *Program's four categories (teaching framework) mapped:* "correct" = supported by the gold fact; "wrong" = contradicts a gold or source fact (factuality or faithfulness error); "made up" = no support in supplied documents (faithfulness error); "not found" = gold fact missing from output (recall gap, not hallucination). "Confident means correct" has no retrieved source for current models (section 10). *Quotable:* "generating plausible yet nonfactual content" (Huang et al.).\[26\]

**D2. Gold sets.** A gold set is a reference list of verified facts from the documents. FActScore judges facts against "a given knowledge source" and assumes support is "undebatable" [source: https://arxiv.org/pdf/2305.14251, published 2023-05-23, accessed 2026-12-18].\[27\] No authoritative guidance on size or verifier disagreement was retrieved (section 10). *Documented risk:* tuning on the set overstates performance; Microsoft notes system messages "can overfit to specific examples" [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering, published undated, accessed 2026-12-18].\[20\] Staleness and bias are flagged as risks without measured evidence.

**D3. Fact-level precision and recall.**
- FActScore "breaks a generation into a series of atomic facts and computes the percentage of atomic facts supported by a reliable knowledge source"; ChatGPT "only achieves 58%" on biographies [source: https://arxiv.org/abs/2305.14251, published 2023-05-23, accessed 2026-12-18]; its automated estimator has "less than a 2% error rate" [source: https://ai.meta.com/research/publications/factscore-fine-grained-atomic-evaluation-of-factual-precision-in-long-form-text-generation/, published 2023-11-17, accessed 2026-12-18].\[28\]\[29\]
- *Limit:* it "considers precision but not recall"; a model that abstains more can score higher [source: https://arxiv.org/pdf/2305.14251, published 2023-05-23, accessed 2026-12-18].\[27\] *Justification:* foundational peer-reviewed atomic-fact method.
- *Worked example (illustrative teaching numbers, not a measured result):* gold set 10 facts; model states 8: 6 correct, 1 wrong, 1 made up; 4 gold facts not found. Precision = 6/8 = 0.75 (how much said is right). Recall = 6/10 = 0.60 (how much that matters was said). Accuracy needs true negatives, which do not exist for "facts not stated", so it is a different measure. Fact splitting changes both numbers; fix the rule before scoring.
- *Quotable:* "FACTSCORE considers precision but not recall" (Min et al.).\[27\]

**D4. Pass marks.** No universal threshold was found in any standard, regulator text or vendor guidance retrieved. Teach pass marks as risk-based decisions agreed with the client (e.g. stricter limits on "made up" than "not found"); this is program guidance (section 10).

**D5. Review before sharing; insurance regulation.** The NAIC Model Bulletin "Use of Artificial Intelligence Systems by Insurers" was adopted 4 December 2023; the NAIC map (status 1 April 2026) lists 25 adopting jurisdictions, from Alaska (1 February 2024) to Hawaii (10 December 2025), plus separate insurance-specific guidance in California, Colorado, New York and Texas [source: https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf, published 2026-04-01, accessed 2026-12-18].\[1\] US-only; the scenario's jurisdiction is unstated; the bulletin's detailed requirements were not read in primary text (section 10). *Justification:* regulator text in force; the map is in-window.

**D6. Token tracking across evaluation runs.** Per-run usage comes from the usage object (A7). Azure Monitor exposes "Processed Prompt Tokens" and "Generated Completion Tokens" [source: https://learn.microsoft.com/en-us/azure/foundry/openai/monitor-openai-reference, published 2026-05-19, accessed 2026-12-18] (pre-window; section 9).\[30\] In the new portal, Manage > Cost is Preview and Evaluations is "GA (some evaluators and features are Preview…)" [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability, published 2026-11-30, accessed 2026-12-18].\[31\] Repeated runs for non-determinism (A6) multiply cost linearly.

**D7. Improving prompts from findings.** Microsoft: "You still need to test and iterate", with a warning on overfitting [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering, published undated, accessed 2026-12-18].\[20\] Risks: tuning to a 10-fact gold set; one fix adding another error; single-run noise (A6) hiding or exaggerating change. Mitigation: rescore the whole set over repeated runs after each change.

**D8. Evaluation vs testing (extends pre-work).** Microsoft says system messages should be layered "with other mitigations (for example, filtering and evaluation)" [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering, published undated, accessed 2026-12-18].\[20\] No retrieved source states testing–evaluation complementarity explicitly (section 10); the pre-work position stands: evaluation does not replace testing the surrounding software.

**Misconceptions tested:** larger window, equal use — refuted (A3); more reasoning always better — refuted by vendor guidance (A5); temperature 0 identical — refuted (A6); confident means correct — unsourced; whole document always works — refuted (A3–A4); precision/recall equal accuracy — refuted (D3); looks right passes — refuted (D1); LLM can do discovery — unsupported (B7); GCS an industry standard — not supported (C1); evaluation replaces testing — unsupported (D8); added: max output is guaranteed — refuted (A2). **FDE practice changes:** ask about residency and storage before sending documents; measure tokens; report ranges across runs; label hypotheses tentative; never share an output unchecked against verified facts.

## 4. Platform and product facts

- **Name and renaming:** "Azure AI Studio / Azure AI Foundry" → "Microsoft Foundry"; Azure AI Services → "Foundry Tools"; portal "Foundry" with "Foundry (classic)" for hub-based projects; "New investments are focused on Foundry projects in the new portal"; resource model from "Hub + Azure OpenAI + Azure AI Services" to "Foundry resource (single, with projects)"; Assistants API → Responses API; monthly api-version → `/openai/v1/` [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-18].\[15\] Last updated 2026-09-24.\[15\]
- **Portal status:** "The new Microsoft Foundry portal is generally available (GA)"; hub-based (classic) projects "Not supported in the new Foundry portal"; Playgrounds GA; Monitoring Preview; Workflows retiring 1 December 2026 [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability, published 2026-11-30, accessed 2026-12-18].\[31\] **A learner starting today should use a Foundry project in the new portal.**
- **SDK and authentication:** `azure-ai-projects>=2.3.0` ("Foundry projects (new) API"; 2.x "incompatible with Azure AI Projects 1.x"); `DefaultAzureCredential` from `azure-identity` after `az login`; `project.get_openai_client()` then `responses.create(model=<deployment name>)`; instant models (preview) in West US 3 [source: https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code, published 2026-12-02, accessed 2026-12-18].\[25\] Evaluations require Microsoft Entra ID authentication [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability, published 2026-11-30, accessed 2026-12-18].\[31\] API keys work on `/openai/v1` [source: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview, published undated, accessed 2026-12-18].\[32\]
- **Deployment types:** Global Standard, Global Provisioned, Global Batch, Data Zone Standard, Data Zone Provisioned, Data Zone Batch, Standard, Regional Provisioned, Developer [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview, published undated, accessed 2026-12-18].\[33\]
- **Model catalog:** "more than 10,000 models" [source: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry, published 2026-08-13, accessed 2026-12-18];\[15\]\[34\] Microsoft doesn't recommend preview models in production [source: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure, published 2026-09-21, accessed 2026-12-18].\[2\]
- **Deprecation:** gpt-4o 2024-05-13 retires 14 January 2027 [source: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements, published undated, accessed 2026-12-18].\[35\]
- **Usage fields and reasoning controls:** see A5–A7 [source: https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning, published 2026-12-03, accessed 2026-12-18].
- **Evaluation (naming only):** Evaluations GA with some evaluators Preview; Red teaming GA; Monitoring Preview [source: https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability, published 2026-11-30, accessed 2026-12-18].\[31\]
- **Azure Machine Learning:** "isn't the primary platform for generative AI development"; direct LLM API access points to "Azure OpenAI in Microsoft Foundry" [source: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/data-science-and-machine-learning, published 2026-07-30, accessed 2026-12-18]; hub-based projects are "an implementation of Azure Machine Learning" [source: https://learn.microsoft.com/en-us/azure/foundry-classic/concepts/ai-resources, published 2025-12-24, accessed 2026-12-18].\[36\]\[37\] **Conclusion:** Azure ML is not needed for the Week 1 workflow (section 8).
- **Data handling:** see A4.

## 5. Practitioner and industry evidence

- **Long-context degradation (2026 preprint).** *Documented:* frontier-model monitors lose recall as transcripts lengthen; for Opus 4.6 (thinking), recall on a blatant attack "drops from 99.7% when such an attack is inserted in a 100K transcript to 69% when the same attack is inserted in an 800K transcript" (Martin & Roger); extended thinking, incremental monitoring and reminder prompting partly help [source: https://arxiv.org/pdf/2605.12366, published 2026-05-12, accessed 2026-12-18]. *Lesson:* do not assume a client document is "read" because it fits.
- **Insurance AI governance (NAIC map, 2026-04-01).** *Documented:* 25 jurisdictions adopted the model bulletin [source: https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf, published 2026-04-01, accessed 2026-12-18].\[1\] *Lesson:* at a US insurer, AI outputs touching regulated decisions sit inside a governance program; plan for review and traceability.
- **Documents supplied to a model in insurance/claims; discovery gone wrong; plausible-but-wrong output with consequences:** no documented, dated, attributed example retrieved (section 10).

## 6. Hands-on and mentored-session notes

- *Foundry lab connection points:* project endpoint, deployment name, `DefaultAzureCredential`, Responses call (section 4); the usage object feeds token tracking (A7, D6); plain vs GCS on the same deployment with repeated runs (A6), compared by score (D3).
- *Reasoning models:* drop temperature; leave room for reasoning tokens; check `status` for incomplete responses (A5).
- *Mentored session:* the COO interview uses B3's question types; the hypothesis structure comes from B5; the Discovery Brief's "verified client research doc" holds only facts scored "correct" against the gold set, with everything else in open questions.
- *Data handling:* confirm with the mentor (as client) which deployment type is acceptable before documents enter the prompt (A4).

## 7. Source ledger

All accessed 2026-12-18.

| # | URL | Title | Publisher | Type | Published | Updated | Supports |
|---|---|---|---|---|---|---|---|
| 1 | https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry | What is Microsoft Foundry? | Microsoft | official | 2026-08-13 | 2026-09-24 | A8, C6, §4 |
| 2 | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning | Azure OpenAI reasoning models | Microsoft | official | 2026-12-03 | 2026-12-03 | A2, A5–A7, C6, D6 |
| 3 | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy | Data, privacy, and security for Foundry Models sold by Azure | Microsoft | official | 2026-05-18 | 2026-06-05 | A4 |
| 4 | https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code | Quickstart: Microsoft Foundry SDK | Microsoft | official | 2026-12-02 | 2026-12-02 | C6, §4 |
| 5 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure | Foundry Models sold by Azure | Microsoft | official | 2026-09-21 | 2026-11-24 | A1, A2, A4, A5 |
| 6 | https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability | Foundry portal GA overview | Microsoft | official | 2026-11-30 | 2026-11-30 | D6, §4 |
| 7 | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/data-science-and-machine-learning | Microsoft AI and ML products | Microsoft | official | 2026-07-30 | 2026-12-08 | §4 |
| 8 | https://learn.microsoft.com/en-us/azure/foundry-classic/concepts/ai-resources | Hubs and hub-based projects (classic) | Microsoft | official | 2025-12-24 | 2026-05-18 | §4 |
| 9 | https://learn.microsoft.com/en-us/azure/foundry/openai/monitor-openai-reference | Monitoring data reference for Azure OpenAI | Microsoft | official | 2026-05-19 | 2026-05-19 | D6 |
| 10 | https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output | Reproducible output (classic) | Microsoft | official | undated | undated | A6 |
| 11 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering | System message design | Microsoft | official | undated | undated | C1, C4, D2, D7, D8 |
| 12 | https://learn.microsoft.com/en-ie/azure/ai-foundry/openai/concepts/advanced-prompt-engineering?view=foundry-classic | Design system messages (classic) | Microsoft | official | undated | undated | C4 |
| 13 | https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview | Foundry Models overview | Microsoft | official | undated | undated | §4 |
| 14 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements | Models lifecycle and support | Microsoft | official | undated | undated | §4 |
| 15 | https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview | Foundry SDKs and endpoints | Microsoft | official | undated | undated | §4 |
| 16 | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-gov | Models sold by Azure in Azure Government | Microsoft | official | undated | undated | A2 |
| 17 | https://azure.microsoft.com/en-us/pricing/details/azure-openai/ | Azure OpenAI pricing | Microsoft | official | undated | undated (build 2026-12-17) | A7 |
| 18 | https://platform.openai.com/docs/guides/advanced-usage | Advanced usage | OpenAI | official | undated | undated | A6 |
| 19 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | Prompting best practices | Anthropic | official | undated | undated | C1, C2 |
| 20 | https://www.anthropic.com/research/building-effective-agents | Building effective agents | Anthropic | practitioner (vendor) | 2024-12-19 | undated | A4, A8 |
| 21 | https://arxiv.org/abs/2307.03172 | Lost in the Middle | Liu et al., TACL | peer-reviewed | 2023-07-06 | undated | A3 |
| 22 | https://github.com/chroma-core/context-rot | Context Rot (report repo) | Chroma (Hong, Troynikov, Huber) | other (technical report) | 2025-07-14 | undated | A3, A4 |
| 23 | https://arxiv.org/pdf/2605.12366 | Classifier Context Rot | arXiv (Martin & Roger) | peer-reviewed (preprint) | 2026-05-12 | undated | A3, §5 |
| 24 | https://arxiv.org/abs/2305.14251 | FActScore | Min et al., EMNLP 2023 | peer-reviewed | 2023-05-23 | 2023-10-11 | D2, D3 |
| 25 | https://arxiv.org/pdf/2305.14251 | FActScore (PDF) | Min et al. | peer-reviewed | 2023-05-23 | 2023-10-11 | D2, D3 |
| 26 | https://ai.meta.com/research/publications/factscore-fine-grained-atomic-evaluation-of-factual-precision-in-long-form-text-generation/ | FActScore publication page | Meta | peer-reviewed (listing) | 2023-11-17 | undated | D3 |
| 27 | https://arxiv.org/abs/2311.05232 | Survey on Hallucination in LLMs | Huang et al., ACM TOIS | peer-reviewed | 2023-11-09 | 2024-11-19 | D1 |
| 28 | https://www.semanticscholar.org/paper/Meta-Prompting:-Enhancing-Language-Models-with-Suzgun-Kalai/59eeb8a259ef2a9c981868470480f53b67854060 | Meta-Prompting | Suzgun & Kalai | peer-reviewed (preprint) | 2024-01-23 | undated | B7 |
| 29 | https://studylib.net/doc/26239290/the-problem-with-5-why-s | The problem with '5 whys' (copy) | Card, BMJ Qual Saf | other (copy of peer-reviewed) | 2017-08-01 | undated | B4 |
| 30 | https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf | Implementation of NAIC Model Bulletin | NAIC | official (regulator body) | 2026-04-01 | 2026-04-01 | D5, §5 |
| 31 | https://www.trychroma.com/research/context-rot | Context Rot: How Increasing Input Tokens Impacts LLM Performance | Chroma (Hong, Troynikov, Huber) | other (technical report) | 2025-07-14 | undated | A3 |

## 8. Claim verification matrix

| Claim (unit wording) | Status | Source(s) |
|---|---|---|
| Context windows | Supported | #5, #2 |
| Reasoning vs non-reasoning models | Supported | #2, #5 |
| "Hybrid" models as a category | Partly supported (term not found officially; switchable reasoning documented) | #2, #5 |
| Non-determinism | Supported | #10, #18 |
| Token cost | Supported (mechanism); prices not retrieved | #2, #17 |
| Long context: cost and lost details | Supported | #5, #21, #22, #23 |
| Documents in the prompt: when it works, when it breaks | Partly supported (scans/unstructured unsourced) | #21, #22, #3 |
| Problems where goal-oriented prompting (Stage 1) is enough | Partly supported (external guidance exists; Stage 1 is program framing) | #20, #1 |
| GCS (Goal-Context-Success) pattern | Partly supported (components sourced; name is program's own) | #11, #19 |
| Goals, constraints, sources, definition of success | Supported as guidance components | #11, #19 |
| Plain prompt vs GCS prompt | Partly supported (no controlled comparison retrieved) | #11, #19 |
| Run them on a Foundry model | Supported | #4 |
| Foundry SDK: projects, model deployments, model calls | Supported | #4, #1 |
| Microsoft Foundry (model deployments) is the current name | Supported | #1, #6 |
| Azure ML relevant this week | Partly supported (not primary for GenAI; needed only for hubs/custom ML) | #7, #8 |
| Python, VS Code, Claude Code as tools | Supported (named Foundry surfaces) | #1 |
| Discovery separates symptoms from root causes | Partly supported (Five Whys limits documented) | #29 |
| Four question types: open, probing, quantifying, confirming | Not supported as established taxonomy (teaching framework) | none found |
| Executive sponsor interview; vague client briefs | Not supported (no source retrieved) | none found |
| Discovery as meta-prompting | Not supported as literature usage | #28 |
| Evaluate against a gold set | Partly supported (knowledge-source scoring documented) | #24 |
| Fact-level precision and recall | Partly supported (precision documented; recall left as future work) | #24, #25 |
| Scoring: correct, wrong, made up, not found | Partly supported (maps onto taxonomy; scheme is program's own) | #27 |
| Pass marks: acceptable vs unacceptable | Not supported (no universal threshold found) | none found |
| Identify hallucinations before outputs are shared | Partly supported (governance context; instructions don't guarantee) | #30, #12 |
| Token tracking per run | Supported | #2, #9 |

## 9. Contradictions, undated sources, unread sources and unsupported claims

**Contradictions.** (1) *Evaluation status (D6):* classic evaluation pages say evaluation in the "Foundry portal [is] in public preview" (seen only in a search snippet); the GA overview (2026-11-30) lists Evaluations GA.\[31\]\[38\] **GA overview preferred** as primary and more recent. (2) *NAIC count (D5):* the fetched map (status 2026-04-01) lists 25 jurisdictions; secondary sites cite later NAIC map versions of 29 (8 October 2026) and 30 (13 November 2026), not retrieved; the brief uses 25.\[1\]\[39\]\[40\] (3) *Data-privacy page:* metadata gives ms.date 2026-05-18 (updated 2026-06-05); a secondary site claims a 17 November 2026 update restricting modified abuse monitoring for models released from 1 November 2026, unverified.\[41\] (4) *A3:* position effects reported by Liu et al. but, per secondary summaries, not on Chroma's own task.\[42\]

**Undated sources and currency.** #10–#16 and #18–#19 are live official docs with no visible date, confirmed current by retrieval at their live canonical addresses on 2026-12-18 (#10 and #12 via the "(classic)" view selector); used only for stable behaviours. #17 showed a build stamp of 2026-12-17 but no prices. #3 and #9 predate the product window; used as the live canonical pages on the access date and flagged for re-check. #23 is dated 12 May 2026 from its arXiv v1 stamp.

**Unread or not fully read.** BMJ original (copy used); Foundry prompt-caching and cost-planning pages; full deployment-types page; NAIC bulletin full text; OpenAI and Google prompting guides.

**Not Supported or unverified.** Four question types as a taxonomy; executive-sponsor interview and vague-brief practices; "discovery as meta-prompting" as literature usage; universal pass marks; token-to-character ratio; gpt-5-mini price (third-party figures of about $0.25 input, $0.025 cached input and $2.00 output per 1M tokens on Global not used);\[43\]\[44\]\[45\] Chroma's "194,480 calls" (secondary only).\[46\]

**Teaching frameworks (labelled):** GCS; four question types; four scoring categories; Stage 1 framing; B5 hypothesis structure. **Worked examples:** all illustrative; none documented.

## 10. Evidence gaps and adjacent findings

**Unanswered or partly answered:** A2 (complete per-family limit table not compiled); A4 (no official guidance on scanned/unstructured documents); A7 (prices did not render); B1, B2 (no in-window requirements-engineering or AI-failure study; no statistics offered); B3 (no interviewing-methods source; established equivalents not named); B5, B6 (no documented hypothesis method or brief template); C1 (OpenAI and Google guides not retrieved); C2, C3 (no controlled study); D2 (no gold-set size or verifier-agreement guidance); D4 (no threshold guidance); D5 (bulletin requirements not read in primary text; no non-US regulator text); D8 (no explicit external source); industry examples (none traceable); "confident means correct" (no source).

**Adjacent findings (out of scope, not taught):** Foundry Agent Service, prompt and hosted agents; Workflows retiring 1 December 2026; `reasoning.mode: pro` and `reasoning.context`; "on your data" retrieval processing; modified abuse monitoring and zero data retention (security week).

## Sources

1. <https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf>
2. [Foundry Models sold by Azure - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure)
3. [Foundry Models sold by Azure in Azure Government - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-gov)
4. [Azure OpenAI reasoning models - GPT-6 Astra and GPT-5 - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning)
5. [\[2307.03172\] Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172)
6. [Lost in the Middle: How Language Models Use Long Contexts Nelson F. Liu1∗ |](https://arxiv.org/pdf/2307.03172)
7. [Engineering at Anthropic Building effective agents](https://www.rivista.ai/wp-content/uploads/2025/04/1745417062265.pdf)
8. [Agent Loops Are Twenty Lines. Knowing When Not to Write One Is the Job - DEV Community](https://dev.to/grimicorn/agent-loops-are-twenty-lines-knowing-when-not-to-write-one-is-the-job-1mc1)
9. [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy)
10. [Advanced usage](https://platform.openai.com/docs/guides/advanced-usage)
11. [How to generate reproducible output with Azure OpenAI in Microsoft Foundry Models (classic) - Microsoft Foundry (classic) portal](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output)
12. [Fixed: Unsupported parameter: 'temperature' is not supported with this model.](https://devblogs.dewiride.com/blog/fixed-unsupported-parameter-temperature-is-not-supported-with-this-model)
13. [Azure OpenAI Service - Pricing](https://azure.microsoft.com/en-us/pricing/details/azure-openai/)
14. [When Not to Build AI Agents: Anthropic's Workflow-vs-Agent Playbook - Mervin Praison](https://mer.vin/2026/05/when-not-to-build-ai-agents-anthropics-workflow-vs-agent-playbook/)
15. [What is Microsoft Foundry? - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
16. [5 Whys Template and Technique: Steps, Example, and Limits](https://www.rock.so/blog/5-whys)
17. [The Problem with '5 Whys': Root Cause Analysis Critique](https://studylib.net/doc/26239290/the-problem-with-5-why-s)
18. [Meta-Prompting: Enhancing Language Models with Task-Agnostic Scaffolding](https://www.alphaxiv.org/overview/2401.12954)
19. [Meta-Prompting: Enhancing Language Models with Task-Agnostic Scaffolding \[Quick Review\]](https://liner.com/review/metaprompting-enhancing-language-models-with-taskagnostic-scaffolding)
20. [System message design for Azure OpenAI - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering)
21. [Prompting best practices - Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
22. [Safety system messages - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/system-message)
23. [Anthropic Prompt Engineering Overview](https://www.scribd.com/document/864113266/Prompt-Engineering-Overview-Anthropic)
24. [Design system messages with Azure OpenAI - Azure OpenAI in Microsoft Foundry Models](https://learn.microsoft.com/en-ie/azure/ai-foundry/openai/concepts/advanced-prompt-engineering?view=foundry-classic)
25. [Quickstart: Get started with Microsoft Foundry SDK - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code)
26. [A Survey on Hallucination in Large Language Models: Principles, Taxonomy, Challenges, and Open Questions](https://arxiv.org/abs/2311.05232)
27. [FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation](https://arxiv.org/pdf/2305.14251)
28. [\[2305.14251\] FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation](https://arxiv.org/abs/2305.14251)
29. [FactScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation](https://ai.meta.com/research/publications/factscore-fine-grained-atomic-evaluation-of-factual-precision-in-long-form-text-generation/)
30. [Monitoring data reference for Azure OpenAI - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/monitor-openai-reference)
31. [Microsoft Foundry portal general availability overview - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability)
32. [Get started with Microsoft Foundry SDKs and endpoints - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/sdk-overview)
33. [Microsoft Foundry Models overview - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview)
34. [Microsoft Foundry: An Enterprise AI Guide](https://www.engineerup.com/post/microsoft-foundry-enterprise-ai-guide)
35. [Foundry Models lifecycle and support policy - Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements)
36. [AI and Machine Learning Products - Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/data-science-and-machine-learning)
37. [Hubs and hub-based project overview (classic) - Microsoft Foundry (classic) portal](https://learn.microsoft.com/en-us/azure/foundry-classic/concepts/ai-resources)
38. [Agent Evaluation with the Microsoft Foundry SDK (classic) - Microsoft Foundry (classic) portal](https://learn.microsoft.com/en-us/azure/ai-foundry/how-to/develop/agent-evaluate-sdk?view=foundry-classic)
39. [Where the NAIC AI Model Bulletin Stands in 2026 and What Insurers Should Have in Place](https://medium.com/@brilliotechnologies/where-the-naic-ai-model-bulletin-stands-in-2026-and-what-insurers-should-have-in-place-cfe3aab6350f)
40. [NAIC AI Model Bulletin: Requirements and State Adoption](https://vdf.ai/blog/naic-ai-model-bulletin/)
41. [DANA CEO Builds 24/7 AI Agent: Microsoft Foundry Security and Data Retention Risks](https://windowsforum.com/news/dana-ceo-builds-24-7-ai-agent-microsoft-foundry-security-and-data-retention-risks.456074/)
42. [Context Rot in LLM Agents: Length Tests, Compaction, and Evals](https://futureagi.com/blog/context-rot-llm-agents/)
43. [Azure OpenAI & AI Model Pricing](https://www.azurespeed.com/AzureAiModelPricing)
44. [GPT-5 mini on Azure OpenAI: price per token and PTU sizing](https://cld2day.com/tools/azure-ai-cost/gpt-5-mini)
45. [OpenAI GPT-5 API pricing: every model, September 2026](https://www.glamdringresearch.com/post/gpt-5-api-pricing)
46. [What Is Context Rot, and Why Do LLMs Get Worse as Input Gets Longer?](https://rlm.md/blog/what-is-context-rot-why-llms-get-worse-with-longer-input.html)
