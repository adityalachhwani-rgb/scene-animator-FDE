# 10. Stakeholder decisions

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

24 decisions, each with one owner. None is recorded; each needs a named person's attributable instruction. Related ids are the same question and are answered once but recorded under each id.

## 1. Decisions that need a person

### A. Structure and design

| Id | Decision required | Recommended answer | Reason | Impact if rejected | Decision owner | Related |
|---|---|---|---|---|---|---|
| G1-01 | Keep seven videos with the agent introduction in Video 2 and the rationale in Video 5 (Option A), or add an eighth video (Option B). | Option A | Each video holds one decision and about nine minutes; an eighth video would split the agent introduction from its rationale. | Accept: seven videos of about nine minutes, with V2 and V5 dense. Reject: eight videos, about nine more minutes, and scope beyond the sheet. | Vishnu, Nishchay |  |
| G1-11 | Whether Week 1 needs a separate module close. | No: Key Takeaways of Video 7 only | Key Takeaways already closes each video. | A close adds a scene or a separate asset. | Academic owner |  |
| G1-12 | Confirm the working baselines (8 to 10 minutes of main speech, 12 minute ceiling, 144 words a minute, 130 words per main scene, 65 to 88 word presenter and outro) as estimates. | Confirm as estimates | The budgets are estimates until voiced. | Different baselines change the budgets in 01 and in every plan. | Academic owner |  |
| G1-16 | Proposed FDE override of the design guide rule that every ground cue names the running example. For FDE, the presenter, every scene before the case enters and the closing bridge need not name the MLS case; the presenter names the topic and the decision; the first teaching scene explains the mechanism and why it matters, grounded in a learner need, risk or constraint; no story, analogy, agenda or case is forced into an opening; the last main scene lands on an applied decision without repeating the outro (12). The shared guide is not edited. | Accept | Shared rule 7 names the running example in every ground cue, which conflicts with concept-before-case; an explicit scoped override avoids silent exceptions. | Rejecting it restores the shared rule: each ground cue names the insurer, which pushes the case into the opening scenes and brings back the case-first openings rejected on 22 December. | Vishnu, Nishchay | G1-17 |
| G1-17 | The last teaching scene ends with a bridge into the separate Key Takeaways asset and no summary scene (12). | Accept | A summary scene would repeat the outro. | Rejecting it needs a different close, and a summary scene would repeat the outro. | Vishnu, Nishchay | G1-16 |

### B. Curriculum proposals (each independently decidable)

| Id | Decision required | Recommended answer | Reason | Impact if rejected | Decision owner | Related |
|---|---|---|---|---|---|---|
| G1-02 | P1 (W1-23): add the conceptual topic Evaluating LLM outputs to the sheet, with the proposed wording in 14. | Accept | Outcome four is in the sheet but has no conceptual topic, so two videos have nothing to map to. | Accept: Videos 6 and 7 map to the new topic and NO_TOPIC clears once the sheet gains it. Reject: use a fallback in 14 (outcome-only mapping by written owner decision, one reduced video, or remove both); no plan is silently remapped. | Nishchay, sheet owner | W1-23 |
| W1-23 | Carried id: whether the sheet gains a conceptual topic for outcome four at all (a curriculum amendment). G1-02 approves the proposed topic wording; W1-23 is the decision to amend the sheet. Both are needed; neither is inferred from the other. | Accept together with G1-02 | See G1-02. | As G1-02: NO_TOPIC stays for Videos 6 and 7 and a fallback in 14 is needed. | Sheet owner | G1-02 |
| G1-03 | P2: make Goal-oriented prompting (GCS) its own numbered topic. | Accept | GCS is taught as its own topic in Video 5; the sheet nests it under another topic. | Reject: Video 5's mapping stays under the lines inside Client discovery; no content change. | Sheet owner |  |
| G1-04a | P3: add how LLMs process information, and deciding whether goal-oriented prompting is enough, as subtopics of topic 1. | Accept | Video 1 scenes 1 to 4 and Video 2 scenes 6 to 9 teach content the sheet lists only inside outcome wording. | Reject: Video 1 scenes 1 to 4 and Video 2 scenes 6 to 9 carry no sheet mapping and stay scope additions. | Sheet owner | G1-02 (independent) |
| G1-04b | P4: add problem hypothesis and open questions as subtopics of Client discovery. | Accept | Hypothesis and open questions are named in the MLS deliverable, not as topics. | Reject: Video 4 scenes 5, 6 and 8 stay scope additions. | Sheet owner |  |
| G1-05a | P5: give the MLS case a title. | Decide separately | The case has no title in the sheet; independent of every video. | No effect on videos. | Sheet owner |  |
| G1-05b | P6: clarify or remove Azure ML in the Week 1 tools list. | Decide separately | Azure ML is listed in the tools but never taught. | No effect on videos; it is not taught. | Sheet owner |  |
| G1-06 | P7: add understanding stakeholder expectations as a subtopic of Client discovery. | Accept | Video 3 scene 3 teaches stakeholder expectations, which the sheet does not list. | Reject: Video 3 scene 3 is cut or folded; about 140 words come out. | Vishnu |  |
| G1-07 | P8: record the first-level introduction to the term agent, and the rationale for goal-oriented prompting with agentic systems, as in scope. | Accept | The stakeholder requirement for a first-level agent introduction needs sheet scope. | Reject: Videos 2 and 5 lose their agent scenes and the stakeholder requirement is unmet. | Vishnu, Nishchay |  |
| G1-10 | W1-13: the sheet's term discovery as meta-prompting. | Plain words in narration | The sheet's term is not needed to teach the idea. | Keeping the term requires defining it, about two sentences. | Academic owner | W1-13 |
| W1-13 | Carried id: the sheet's term 'discovery as meta-prompting'. The same question as G1-10; one answer closes both, but the answer must be recorded under each id with its own named person and instruction. | Same as G1-10: plain words in narration | See G1-10. | As G1-10. | Academic owner | G1-10 |

### C. Evidence and sources

| Id | Decision required | Recommended answer | Reason | Impact if rejected | Decision owner | Related |
|---|---|---|---|---|---|---|
| G1-08 | Recency exceptions for the sources in the effective exception list (03 section 5): decide each one. | Accept the foundational items; replace nothing yet | Each source outside its window supports a named claim; no exception is assumed. One decision per source (03 section 5). | Each refusal removes the claim it supports. No exception is assumed. | Academic owner | G1-13, G1-20 |
| G1-13 | Accept the supplementary evidence in 04b (Microsoft pages and four papers read by a delegated reader on 23 December 2026) as evidence, after one human confirmation of the passages against the live pages. | Accept after confirmation | 04b was read by a delegate; a person confirms the passages against live pages. | Without it the agent description, the workflow choice, the permissions guidance, the position effect, the underspecification result, the recall point and the survey definitions fall back to the briefs or are removed. | Academic owner | G1-08 |
| G1-18 | Dispositions for the remaining research gaps G3, G5, G7, G8 and G9 (03 section 7). | Accept the listed dispositions | Dispositions keep unsupported material out of the plans. | Changing a disposition changes which claims the plans may use. | Academic owner | G1-08 |
| G1-19 | Whether the approved AINP teaching reference may be read to check Video 5 for alignment. | Allow reading, no import of examples | Reading the AINP reference is not explicitly allowed. | Without permission the comparison stays pending and Video 5 is not checked against it. | Vishnu, Nishchay |  |
| G1-20 | Optional or removed claims: S16 (NaPiRE) and S15 (RAND) unused; the court case and the consulting report optional; the NAIC count removed. | Accept | These claims are unused or removed; restoring them needs evidence. | Restoring any of them needs its evidence settled first. | Academic owner | G1-08, G1-09 |
| G1-09 | W1-26: whether Video 6 names any public incident. Revision 03.1 builds the video on the insurer exercise and leaves the incidents optional. | Leave optional; at most one sentence, with sources | The incidents are optional; the video builds on the insurer exercise. | If restored, one sentence of about 30 words returns to scene 8 of Video 6. | Academic owner | G1-20 |
| G1-14 | Hybrid models: say hybrid is a label some vendors use, with no origin or date, or drop the term. | Say some vendors use it; no date | The term hybrid is in the sheet and vendors disagree on its origin. | Dropping it leaves the sheet's own word undefined. | Academic owner |  |

### D. Method

| Id | Decision required | Recommended answer | Reason | Impact if rejected | Decision owner | Related |
|---|---|---|---|---|---|---|
| G1-15 | W1-17: the counting convention for precision and recall in 13 (proposed rule, two examples). | Approve the proposed rule | The counting rule is the course's proposal; the arithmetic is checked in 13. | Rejecting it needs another rule before Video 7 scenes 5 to 7 can be written; the arithmetic in 13 changes with it. | Vishnu, Nishchay |  |

## 2. Evaluation under outcome four (Videos 6 and 7): P1 (G1-02) and W1-23

Recommendation: accept P1. Outcome four is stated in the sheet as a learning outcome, but its supporting content appears only under Hands-on item 2 and the case text. If P1 is rejected, the owner chooses one of the fallbacks A, B or C in `14-P1-Proposed-Sheet-Language.md` section 4; they are not repeated here.

## 3. Technical corrections already completed (no decision needed)

- Insurer first appearance verified from the scene data and cross-checked across documents, plans and the workbook.
- Claim records complete; no clipped text; V2-C3 direction corrected against the primary page; V7-C3 narrowed; V6-C6 and V6-C7 no longer cite the classification page.
- Visible dates, front matter dates and canonical URLs recorded apart; the exception list recomputed from the active claims.
- Decision records reconciled: all 24 ids appear in the workbook, doc 10 and decisions.yaml.
- Gate 1 preflight, package digest, CRLF and LF handling and the review-set binding tested on synthetic fixtures.

## 4. Sign-off (left blank on purpose)

| Item | Who | Date | Decision |
|---|---|---|---|
| Academic content and lesson designs, Week 1 | Nishchay |  |  |
| Academic content and lesson designs, Week 1 | Vishnu |  |  |
| All 24 ids above (G1-01 to W1-23) |  |  |  |
