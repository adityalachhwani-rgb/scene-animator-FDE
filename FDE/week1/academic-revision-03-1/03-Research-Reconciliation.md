# 03. Research reconciliation

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

## 1. What was reconciled and how

51 claim records exist in all (factual, lesson, search-limitation, optional and removed records). Each record is tied to a registered source and to one located passage, in one of the three original briefs or in 04b (the supplementary evidence read from primary pages). Locating was done by read-only passes and every anchor was re-verified mechanically against the document text. Located does not mean verified. The earlier register (32 sources) was kept and extended (S33 to S45; S45 is a course definition, never evidence).

**Not done.** No primary source was re-fetched. The briefs summarise the sources, so a located passage shows what a brief says, not what the source says. Where a brief and the register disagree, the narrower claim was kept and the disagreement recorded. External verification is therefore marked pending throughout, never claimed.

## 2. Result

| Verdict | Claims |
|---|---|
| SUPPORTED | 32 |
| PARTIAL | 18 |
| SEARCH_LIMIT | 1 |
| NOT_FOUND | 0 |
| CONTRADICTED | 0 |

A claim marked PARTIAL has a located passage for a narrower statement than the original plan made; its residual is listed as unresolved. No claim was dropped silently.

### Classes (the seven kinds the review asked to separate)

| Class | Claims | Ids |
|---|---|---|
| 1 verified factual claim (as a brief reports it) | 27 | V1-C3, V1-C4, V1-C5, V2-C2b, V2-C3, V2-C4, V2-C5, V3-C1, V3-C2, V3-C3, V4-C1, V4-C2, V5-C2, V5-C3, V5-C4, V5-C5, V5-C6, V6-C1, V6-C2, V6-C3, V6-C4, V6-C5, V7-C1, V7-C6, V7-C7, V6-C1b, V2-C3b |
| 2 established conceptual explanation | 1 | V7-C3 |
| 5 current Microsoft product fact | 20 | V1-C1, V1-C1b, V1-C2, V1-C6, V1-C7, V2-C1, V2-C2, V2-C6, V2-C7, V5-C1, V5-C7, V5-C8, V5-C10, V7-C4, V7-C5, V2-C6b, V2-C6c, V2-C9, V2-C10, V5-C11 |
| 6 academic recommendation | 2 | V6-C6, V7-C8 |
| 7 search limitation (not a claim) | 1 | V6-C7 |
| 3 illustrative example | 7 | V1-I1 to V7-I1 (one worked example per video; all figures and dialogue illustrative) |
| 4 hypothetical business scenario | 7 | the insurer examples listed in 07; labelled hypothetical |

## 3. Findings that change earlier assumptions

1. **Two figures the earlier plans used are out.** That material closer to the question leaves less room for error (S19) is in no brief. The numerical comparison for the May 2026 preprint (S10) stays out of learner copy; the claim is narrowed to the qualitative result the paper's abstract states.
2. **Hybrid models.** The briefs conflict on origin. The video says some vendors use the label, gives no origin or date, and Microsoft's documentation usually says reasoning models (G1-14).
3. **The agent.** Microsoft's Agent Framework and Architecture Center pages describe agents, frame the choice as who decides what happens next, and name a direct model call the least complex option (04b). They give no formal definition of agent. The course teaches a first-level description and says so.
4. **Permissions.** One Microsoft page supports allowing only needed tools and checking authorization downstream rather than relying on the orchestrator alone. It does not say prompts are insufficient. The prompt-versus-enforcement distinction across layers is an academic synthesis.
5. **Prices:** no price is quoted anywhere; every cost example uses labelled hypothetical rates.
6. **Limits by deployment type:** the Claude and Gemini briefs disagree; only the by-model statement is used.
7. **Underspecification (S12):** the paper's abstract supports the twice-as-likely statement; it says nothing about a goal, context and success structure, so no GCS benefit is claimed.
8. **Deloitte amount and NAIC count conflict across briefs.** Neither is stated; the NAIC claim is out of the scenes.
9. **Gold set size:** no authoritative source was retrieved. This is a limit of the search, not a finding that none exists.
10. **Evaluation versus testing:** the briefs support that the two are coupled; the plan says coupled only.
11. **Precision versus recall (S25):** the paper reports models do better on precision; it is not needed and stays out.
12. **Court case and consulting report:** optional and used in no scene; Video 6 builds on the insurer exercise.
13. **S16 (NaPiRE):** the earlier text both used it in a scene and said it was not relied on. It is now used in no scene, and S15 likewise.

## 4. Source decisions

| Source | Decision | Reason |
|---|---|---|
| S1, S2, S4, S5, S7, S31 | Use; recording-date check | Microsoft product facts; S5 shows a 15 December 2026 change-log row and is inside the product window |
| S3, S19, S26 (and S33, S43 if the owners treat them as product pages) | Use with exception review | Stable Microsoft statements updated before the product window opened or in 2025 |
| S8, S9, S11, S14, S23, S24, S28, S30, S32 | Use as dated foundational or illustrative sources; each needs a recorded exception | Outside the evidence window; justified in the register |
| S10, S12, S13, S25, S18, S29, S21 | Use | Inside the evidence window |
| S15, S16, S37, S38 | Registered, not relied on | Outside the window or unverified |
| S17 | Use with exception review | 2017 healthcare critique; the only source for the limits of the Five Whys |
| S20, S22, S40, S6 | Use with date confirmation | Undated pages; confirm currency at recording |

## 5. Recency and exceptions requiring review (effective list)

This is the list of exceptions the plans actually need, computed from the claims attached to scenes. Sources used only by optional or removed claims are not on it. G1-08 decides each; none is granted or assumed.

| Source | Title | Status at 23 December 2026 | Published / updated as recorded | Claims in scenes | Decision | If refused | Owner decision (blank) |
|---|---|---|---|---|---|---|---|
| S3 | Reproducible output in Azure OpenAI and Foundry | outside window: exception requires review | 26 Nov 2025 / visible date reported by the reviewer on 23 Dec 2026: 27 Feb 2026; front matter updated_at 5 Jun 2026 (not displayed) | V2-C2 | G1-08 | the claim is removed or replaced |  |
| S6 | Pricing details for Foundry Models from Microsoft | undated: confirm currency | not dated / not dated | V2-C7 | G1-08 | the claim is removed or replaced |  |
| S8 | Lost in the Middle (Liu et al.) | outside window: foundational, exception requires review | Jul 2023 / 2024 | V1-C3 | G1-08 | the claim is removed or replaced |  |
| S9 | Context Rot | outside window: exception requires review | 14 Jul 2025 / not recorded | V1-C4 | G1-08 | the claim is removed or replaced |  |
| S11 | Defeating Nondeterminism in LLM Inference | outside window: exception requires review | 10 Sep 2025 / no updated date seen | V2-C3, V2-C3b | G1-08 | the claim is removed or replaced |  |
| S14 | Claude 3.7 Sonnet announcement | outside window: foundational, exception requires review | 24 Feb 2025 / not recorded | V2-C4 | G1-08 | the claim is removed or replaced |  |
| S17 | The problem with 5 whys (Card) | outside window: foundational, exception requires review | 2017 / 2017 | V4-C1 | G1-08 | the claim is removed or replaced |  |
| S20 | Prompt engineering (OpenAI API guide) | undated: confirm currency | not dated / not dated | V5-C2 | G1-08 | the claim is removed or replaced |  |
| S22 | Prompt engineering overview | undated: confirm currency | not dated / not dated | V5-C4 | G1-08 | the claim is removed or replaced |  |
| S23 | A Survey on Hallucination in Large Language Models (Huang et al.) | outside window: foundational, exception requires review | 9 Nov 2023 / v2 19 Nov 2024 | V6-C1, V6-C1b | G1-08 | the claim is removed or replaced |  |
| S24 | FActScore (Min et al.) | outside window: foundational, exception requires review | May 2023 / 2023 | V6-C2 | G1-08 | the claim is removed or replaced |  |
| S26 | Test and evaluate AI workloads on Azure (Well-Architected) | outside window: foundational, exception requires review | 27 Aug 2025 / 30 Oct 2025 | V6-C3 | G1-08 | the claim is removed or replaced |  |
| S28 | EIOPA Opinion on AI governance and risk management | outside window: foundational, exception requires review | 6 Aug 2025 / 6 Aug 2025 | V7-C7 | G1-08 | the claim is removed or replaced |  |
| S32 | Building effective AI agents | outside window: foundational, exception requires review | 19 Dec 2024 / not recorded | V2-C5 | G1-08 | the claim is removed or replaced |  |
| S33 | Advanced prompt engineering (Microsoft Foundry and Azure OpenAI) | outside window: exception requires review | not recorded / visible date reported by the reviewer on 23 Dec 2026: 13 May 2026; front matter updated_at 5 Jun 2026 (not displayed) | V1-C6, V5-C1, V5-C10 | G1-08 | the claim is removed or replaced |  |
| S34 | OpenAI chat reference, seed parameter | undated: confirm currency | not recorded / not recorded | V2-C2b | G1-08 | the claim is removed or replaced |  |
| S36 | IIBA BABOK Guide v3, elicitation interviews (via secondary copy) | outside window: foundational, exception requires review | 2015 / not recorded | V3-C3 | G1-08 | the claim is removed or replaced |  |
| S43 | AI Agent Orchestration Patterns (Azure Architecture Center) | outside window: exception requires review | not printed in text read / visible date reported by the reviewer on 23 Dec 2026: 12 Feb 2026; front matter updated_at 9 Dec 2026 (not displayed) | V2-C6c, V2-C9 | G1-08 | the claim is removed or replaced |  |

**Recording-date checks still pending** (product facts, from the claims in scenes):

| Source | Title | Claims |
|---|---|---|
| S1 | Foundry Models sold directly by Azure (limits) | V1-C1, V1-C1b |
| S2 | Reasoning models in Microsoft Foundry | V1-C2, V2-C1, V7-C4 |
| S3 | Reproducible output in Azure OpenAI and Foundry | V2-C2 |
| S4 | General availability and preview status of Foundry features | V7-C5 |
| S5 | Data, privacy and security for models sold directly by Azure | V1-C7 |
| S6 | Pricing details for Foundry Models from Microsoft | V2-C7 |
| S11 | Defeating Nondeterminism in LLM Inference | V2-C3, V2-C3b |
| S18 | Testing whether an AI agent can help match households to temporary accommodation | V4-C2 |
| S20 | Prompt engineering (OpenAI API guide) | V5-C2 |
| S21 | Prompt design strategies (Gemini API) | V5-C3 |
| S22 | Prompt engineering overview | V5-C4 |
| S26 | Test and evaluate AI workloads on Azure (Well-Architected) | V6-C3 |
| S31 | What is Microsoft Foundry | V5-C7 |
| S33 | Advanced prompt engineering (Microsoft Foundry and Azure OpenAI) | V1-C6, V5-C1, V5-C10 |
| S34 | OpenAI chat reference, seed parameter | V2-C2b |
| S41 | Microsoft Agent Framework Overview | V2-C10 |
| S42 | Workflows (Agent Framework journey) | V2-C6, V2-C6b |
| S43 | AI Agent Orchestration Patterns (Azure Architecture Center) | V2-C6c, V2-C9 |
| S44 | Least privilege for AI agents with Microsoft Entra Agent ID | V5-C11 |

S43: the reviewer reported a visible date of 12 February 2026; front matter says updated_at 9 December 2026 and the text reader saw no displayed date. On the visible date the page is outside the six-month product window and inside the twelve-month evidence window, so whether architecture guidance counts as product or evidence is a choice for a person under G1-08. S44 (visible 4 November 2026, front matter 15 November 2026) and S5 (15 December 2026) are inside the product window; S3 (visible 27 February 2026, classic portal only) and S33 (visible 13 May 2026, system message scope) are outside it.

## 6. Targeted gaps read in this revision

Sources for G1, G2, G4 and G6 were read on 23 December 2026 by a delegated reader and are recorded passage by passage in `04b-Supplementary-Evidence.md`. The three briefs are unchanged. The author did not re-read the live pages, so each passage awaits one human confirmation (G1-13).

## 7. Dispositions for every gap

| Gap | Need | Claims affected | Disposition | Rationale |
|---|---|---|---|---|
| G1 | A primary description of agent, workflow and direct call | V2-C6, V2-C6b, V2-C6c, V2-C9, V2-C10, V2-C5 | Verify (done by delegate reading, confirmation pending) | S41 to S43 give a description of agents, who decides the next step, deterministic sequencing and the direct call. No formal definition of agent exists in them; the course says so. |
| G2 | Permissions enforced by the application, not the prompt | V5-C10, V5-C11 | Qualify | S44 supports allowlisting tools and checking authorization downstream. Prompt-versus-enforcement layering across application, identity and resource layers is an academic synthesis, labelled so. |
| G3 | Elicitation interview sources | V3-C3 (V3-C1, V3-C2 unused) | Qualify | Taught as the program's working practice; the open, closed and probing grouping has only secondary support; no further search now. |
| G4 | Three preprints | V1-C5, V5-C5, V7-C1 | Verify (done by delegate reading, confirmation pending) | Narrowed to what the papers say; numerical comparison kept out of learner copy; none supports a GCS benefit. |
| G5 | Gold set design guidance | V6-C6, V6-C7 | Qualify | Taught as the course's own definition; no size stated; the search limitation is stated as one. |
| G6 | The hallucination survey | V6-C1, V6-C1b | Verify and decide recency | Definitions read from the paper (TOIS journal article, arXiv November 2024); outside the 12 month window, so G1-08 must decide. |
| G7 | Product facts on the recording date | V1-C1, V1-C1b, V1-C2, V1-C6, V1-C7, V2-C1, V2-C2, V2-C2b, V2-C7, V2-C6, V2-C6b, V2-C6c, V2-C9, V2-C10, V5-C7, V5-C8, V5-C10, V5-C11, V7-C4, V7-C5 | Defer | Recording-date check stays pending for every product fact; none is treated as checked. |
| G8 | Contested figures | V7-C6 (NAIC count), V6-C5 (Deloitte amount) | Remove | Neither figure is stated; V7-C6 is out of the scenes and V6-C5 is optional with no amount. |
| G9 | Tokenizer guidance | none | Qualify | No tool is named and no characters-per-token ratio is taught; verify only if a tool is named later. |
