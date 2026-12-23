# 13. Proposed counting rule for precision and recall (G1-15)

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

**The scoring policy below is a proposal for the academic owners, not a published standard and not approved. All counts are illustrative.** It replaces the earlier text of G1-15, which only said to approve a simpler convention. Video 7 scenes 5 to 7 depend on it.

## 1. Proposed rule

1. **Required facts.** The reference set is fixed before the run. Each required fact is atomic and is marked critical or not. The number of required facts is the recall denominator and it must be at least one.
2. **Claims.** The answer is split into atomic claims. Claims that repeat the same statement, in the same or other words, are counted once. The number of distinct claims is the precision denominator.
3. **Supported claim.** A claim the supplied material supports. Precision is supported claims over distinct claims made.
4. **Matching.** A required fact is matched when one distinct supported claim states all of it. Matching is one to one: a fact matches at most one claim and a claim matches at most one fact. Recall is matched required facts over required facts.
5. **Partial answers.** A claim that states only part of a required fact earns no half credit. If partial credit matters the fact is split into smaller facts before the run.
6. **Extra supported facts.** A supported claim that is not a required fact counts as supported in precision and does not count in recall.
7. **Unsupported and contradicted claims.** Both count as not supported in precision. A contradicted claim is also flagged; a contradiction of a critical fact blocks release.
8. **Unanswerable items.** A required fact whose correct answer is that the evidence is unavailable is matched only by a claim saying so. Filling it with content is an unsupported claim.
9. **Zero denominators.** No claims: precision is reported as no claims, never as a perfect score. No required facts: the run is not scorable and the reference set is corrected first.
10. **Critical omissions.** If any critical required fact is omitted, the answer cannot be released whatever its percentages.

## 2. Two comparable examples on the same four required facts

Required facts for an illustrative insurer claim document: F1 the loss date; F2 the policy section that applies; F3 the required approval step (critical); F4 the appeal window.

- **Answer A** makes three distinct claims: it states F1 and F2 correctly and invents one further assertion; it omits F3 and F4.
- **Answer B** makes three distinct claims, all supported: it states F1, F2 and F4 and adds no assertion; it omits F3.

| Answer | Distinct claims | Supported | Invented | Facts matched | Facts omitted | Precision | Recall |
|---|---|---|---|---|---|---|---|
| Answer A | 3 | 2 | 1 | 2 | 2 | 2/3 = 0.667 | 2/4 = 0.500 |
| Answer B | 3 | 3 | 0 | 3 | 1 | 3/3 = 1.000 | 3/4 = 0.750 |

## 3. Checked arithmetic

Both examples were computed by script from the counts above with exact fractions: A gives 2/3 and 2/4, B gives 3/3 and 3/4. The script also asserts that matched plus omitted equals four for each answer.

## 4. A mandatory approval can still block release

F3 is the required approval step and is marked critical. Answer B scores 3/3 and 3/4 and looks better than A on both numbers, yet it omits F3, so under rule 10 it cannot be released. The percentages inform the next prompt change; they do not override a critical omission. A pass mark for the percentages is a separate risk decision agreed with the client (V7-C8).

## 5. What the rule is not

It is not the scoring method of any cited paper. The 2026 recall preprint measures recall against facts extracted from retrieved documents and weights them by importance; the course rule uses a fixed reference set and does not weight (V7-C1 records the difference).
