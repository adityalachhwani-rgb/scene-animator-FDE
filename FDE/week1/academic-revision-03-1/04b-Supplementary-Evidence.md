# 04b. Supplementary evidence (targeted reading, 23 December 2026)

**Status: PROPOSED supplementary evidence, reviewed by nobody.** It supplements, and does not replace, the three research briefs, which are unchanged. It exists because targeted gaps G1, G2, G4 and G6 asked for primary pages and papers.

**How these passages were obtained.** The pages and abstracts below were read on 23 December 2026 by a delegated reader (a read-only web-fetch agent) that reported each passage verbatim. The author of this file did not re-read the live pages. Each passage is therefore recorded as located by a delegate and awaits one human confirmation against the live page before it is called verified. Where the reader could only see a model-extracted summary of part of a page, that text is excluded here. No passage is paraphrased as a quotation. Quotation marks wrap exactly what the reader reported; where the second pass (below) found a difference the entry was corrected and the first-pass wording is kept in the pass table, so original observations and updated checks stay apart.

**Dates.** Two kinds of date are kept apart. A *visible* date is one a reader sees on the live page. A *front matter* `updated_at` is metadata that is not displayed. On the second pass the text reader saw no visible Last updated date on any Microsoft page, and recorded the front matter values (S41 28 Oct 2026, S42 25 Aug 2026, S43 9 Dec 2026, S44 15 Nov 2026). The reviewer's own 23 December look at the live pages reported visible dates (S43 12 Feb 2026, S44 4 Nov 2026) that the text reader could not see. The register records both labelled as such; a person confirms the visible date on the live page (G1-08, G1-13).

## Passages

**SUP-01** | source S41 | Microsoft Agent Framework Overview | section: When to use agents vs workflows | read by delegate 23 December 2026 | "If you can write a function to handle the task, do that instead of using an AI agent."

**SUP-02** | source S41 | Microsoft Agent Framework Overview | section: When to use agents vs workflows (table, right-hand cell of the row whose left-hand cell reads "You need autonomous tool use and planning") | read by delegate 23 December 2026, section label corrected on the second pass | "You need explicit control over execution order."

**SUP-03** | source S41 | Microsoft Agent Framework Overview | section: opening table, row Agents | read by delegate 23 December 2026 | "Individual agents that use LLMs to process inputs, call tools and MCP servers, and generate responses."

**SUP-04** | source S42 | Workflows (Agent Framework journey) | section: tip before the first section | read by delegate 23 December 2026 | "Before reaching for workflows, we recommend you first try simpler patterns to see if they meet your needs."

**SUP-05** | source S42 | Workflows (Agent Framework journey) | section: introduction | read by delegate 23 December 2026 | "All of these patterns share a common trait: the LLM decides what happens next."

**SUP-06** | source S42 | Workflows (Agent Framework journey) | section: Choosing the right pattern | read by delegate 23 December 2026 | "The key question is: who should decide what happens next?"

**SUP-07** | source S42 | Workflows (Agent Framework journey) | section: Journey recap | read by delegate 23 December 2026 | "The best agent systems use the simplest pattern that meets their requirements, and reach for more powerful patterns only when the scenario demands it."

**SUP-08** | source S42 | Workflows (Agent Framework journey) | section: Choosing the right pattern, row When to ask a human? | read by delegate 23 December 2026 | "Tool approval — reactive, per-tool" (the live cell uses an em dash and has no final full stop; section Choosing the right pattern, row "When to ask a human?", column "If the answer is 'the model'"; corrected on the second pass)

**SUP-09** | source S43 | AI Agent Orchestration Patterns (Azure Architecture Center) | section: Sequential orchestration | read by delegate 23 December 2026 | "The choice of which agent gets invoked next is deterministically defined as part of the workflow and isn't a choice given to agents in the process."

**SUP-10** | source S43 | AI Agent Orchestration Patterns (Azure Architecture Center) | section: Start with the right level of complexity, row Direct model call | read by delegate 23 December 2026 | "The least complex option. If prompt engineering can solve the problem, you don't need an agent."

**SUP-11** | source S43 | AI Agent Orchestration Patterns (Azure Architecture Center) | section: Start with the right level of complexity, row Single agent with tools | read by delegate 23 December 2026 | "One agent that reasons and chooses from available tools, knowledge sources, and APIs."

**SUP-12** | source S44 | Least privilege for AI agents with Microsoft Entra Agent ID | section: Context and problem | read by delegate 23 December 2026 | "Without a first-class identity model, explicit scoping, and enforceable authorization checks, agents might accumulate excessive permissions, operate outside intended boundaries, or create unclear accountability for actions taken." (completed on the second pass; the first pass ended the quotation at "permissions")

**SUP-13** | source S44 | Least privilege for AI agents with Microsoft Entra Agent ID | section: Guidance, row agent summarizes documents across a workspace | read by delegate 23 December 2026 | "Allowlist retrieval tools and actions only; verify downstream authorization on each call (don't rely on the orchestrator alone)."

**SUP-14** | source S44 | Least privilege for AI agents with Microsoft Entra Agent ID | section: Outcomes, Trade-offs, Dependency on downstream enforcement | read by delegate 23 December 2026 | "Security posture relies on integrated systems correctly re-validating authorization."

**SUP-15** | source S10 | Positional Failures in Long-Context LLMs (arXiv 2605.23170 v1) | section: abstract | read by delegate 23 December 2026 | "Models can drop sharply when the target task moves from end to middle, and the drop grows worse with context length for vulnerable models."

**SUP-16** | source S10 | Positional Failures in Long-Context LLMs (arXiv 2605.23170 v1) | section: abstract | read by delegate 23 December 2026 | "We audit 11 long-context benchmarks and find none jointly controls task position, filler content, and context length for reasoning."

**SUP-17** | source S12 | What Prompts Don't Say (arXiv 2505.13360 v3) | section: abstract | read by delegate 23 December 2026 | "Under-specified prompts are 2x as likely to regress across model or prompt changes, sometimes with accuracy drops exceeding 20%."

**SUP-18** | source S12 | What Prompts Don't Say (arXiv 2505.13360 v3) | section: Section 3.3, Implications | read by delegate 23 December 2026 | "LLM updates are more likely to improve on specified requirements (through stronger instruction-following) but can hurt unspecified requirements (with different default behaviors)."

**SUP-19** | source S25 | Beyond Precision: Importance-Aware Recall (arXiv 2604.03141 v1) | section: abstract | read by delegate 23 December 2026 | "However, this overlooks an equally important dimension of factuality: recall, whether the generated response covers the relevant facts that should be included."

**SUP-20** | source S25 | Beyond Precision: Importance-Aware Recall (arXiv 2604.03141 v1) | section: Section 3.4, Factual Recall | read by delegate 23 December 2026 | "To assess completeness, we measure whether the generated claim set C covers the extracted facts F⋆(q)." (restored on the second pass with the paper's notation: C is the generated claim set and F⋆(q) the reference facts that should be included; the paper then defines recall as the share of F⋆(q) marked Covered, Eq. 4, and an importance-weighted version, Eq. 5. This is the paper's measure against retrieved reference facts, not the course counting rule in 13.)

**SUP-21** | source S23 | A Survey on Hallucination in Large Language Models (arXiv 2311.05232 v2) | section: Section 1, Introduction | read by delegate 23 December 2026 | "We categorize hallucination into two primary types: factuality hallucination and faithfulness hallucination."

**SUP-22** | source S23 | A Survey on Hallucination in Large Language Models (arXiv 2311.05232 v2) | section: Section 1, Introduction | read by delegate 23 December 2026 | "Factuality hallucination emphasizes the discrepancy between generated content and verifiable real-world facts"

**SUP-23** | source S23 | A Survey on Hallucination in Large Language Models (arXiv 2311.05232 v2) | section: Section 1, Introduction | read by delegate 23 December 2026 | "faithfulness hallucination captures the divergence of generated content from user input or the lack of self-consistency"

**SUP-24** | source S11 | Defeating Nondeterminism in LLM Inference (Thinking Machines, 10 September 2025) | section: the 1,000-completion experiment | read by delegate 23 December 2026 (second pass) | "Surprisingly, we generate 80 unique completions, with the most common of these occuring 78 times." (the page misspells "occurring"; the reader reported the experiment as Qwen/Qwen3-235B-A22B-Instruct-2507, prompt "Tell me about Richard Feynman", 1,000 tokens each, and that completions are identical for the first 102 tokens; those details are the reader's report, not quoted passages)

**SUP-25** | source S11 | Defeating Nondeterminism in LLM Inference (Thinking Machines, 10 September 2025) | section: the same experiment, batch-invariant kernels | read by delegate 23 December 2026 (second pass) | "when we enable our batch-invariant kernels, all of our 1000 completions are identical."

## Second pass, 23 December 2026: all 23 first-pass entries against the live primary text

First pass: recorded by the first delegated reader. Second pass: a second read-only fetch of the same primary pages. Result per entry (original observations are kept apart from this update; no entry is marked human-confirmed).

| Entry | Second pass | What changed in this file |
|---|---|---|
| SUP-01, 03, 04, 05, 06, 07, 09, 10, 11, 13, 14, 15, 16, 17, 18, 21, 22, 23 | Verbatim | nothing (SUP-22 and SUP-23 are exact substrings of longer sentences) |
| SUP-02 | Verbatim; the section label was imprecise | label corrected to the table cell |
| SUP-08 | Different: em dash, no final full stop | quotation corrected |
| SUP-12 | Different: the live sentence continues after "permissions" | quotation completed |
| SUP-19 | Verbatim on the abstract page; the HTML render shows an en dash after "recall" | none; wording taken from the abstract page |
| SUP-20 | Wording identical, mathematical notation had been dropped | restored with notation, with the paper's formula noted |

The second reader's first summaries wrongly reported some passages on the Azure Architecture Center, S12, S23 and S25 pages as not found; the verbatim text contained them, and the table above uses the verbatim text.

## Pages read for date and scope only (second pass)

| Source | Visible date seen by the text reader | Reported by the reviewer | Canonical URL and scope |
|---|---|---|---|
| S3 reproducible output | none visible; front matter 5 Jun 2026 | 27 Feb 2026 | canonical in front matter: foundry-classic path; applies only to the Foundry (classic) portal; seed and determinism not guaranteed |
| S5 data privacy | newest visible change-log row 15 Dec 2026 | 15 Dec 2026 | same URL; models sold directly by Azure, abuse monitoring |
| S33 advanced prompt engineering | none visible; front matter 5 Jun 2026 | 13 May 2026 | same URL; system message design for chat models; broader guidance on a separate page |
| S35 Google crash course | none visible | 12 Jan 2026 | no canonical link; classification definitions only, nothing on free text |
| S18 MHCLG digital blog | Posted 11 Dec 2026 | 11 Dec 2026 | full URL confirmed; "Where the biggest problems lay depended on the size and profile of the authority." |

## Not recorded as passages

 Passages the reader marked as summary only (for example the Security section of the Azure Architecture Center page) and any figures from the preprints beyond the sentences above. Figures from the preprints stay out of learner copy unless a person decides they are essential.
