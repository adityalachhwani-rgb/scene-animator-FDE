# QC notes: Video 4, From Symptoms to a Testable Hypothesis

**Status:** internal review draft (Draft 1), built with voice and `--ignore-gates` on 21 December 2026. Gate 1 (Nishchay and Vishnu), pilot approval, Gate 2 and release are pending. Nothing here is a human Pass; every automated result is marked "Automated Pass" or "Fail".

## 1. Build

| Item | Value |
|---|---|
| Scenes | 10 (cover, agenda, 8 teaching scenes; 9 content scenes counting the cover, at the cap) |
| Subtitle lines | 135, longest 70 characters |
| Narration words | 1,265 |
| Voiced runtime | 9:11.3 (page timeline), Edge `en-US-AndrewMultilingualNeural`, `-10%` |
| Scene lengths (s) | 16.9, 27.0, 59.7, 75.8, 68.7, 57.7, 72.9, 61.6, 53.3, 58.4 |

## 2. Commands run and results (final build)

| Command | Result | Status |
|---|---|---|
| `build_scenes.py FDE/week1/animated-video/segment4 --ignore-gates` | built; 10 scenes voiced (one re-voiced after the agenda edit), the rest from cache | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 16 warnings (justified in section 3) | Automated Pass |
| `verify.py check ... --strict` | 5,517 frames: no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets ...` | 10 sheets, 270 frames; every scene read (section 4) | Automated Pass (sheets generated); visual judgment pending a person |
| `sync_matrix.py FDE/week1/animated-video/segment4` | 157 anchors, 0 FAIL, 0 CHECK, 0 page errors; every media row OK; largest drift 0.34 s (scene 2) | Automated Pass |

Sync history: the first voiced matrix had 2 FAIL (scene 8 `s1` -0.64 s, scene 10 `sv` +0.63 s) and 30 anchors over 0.3 s. Nudges equal to minus the measured drift were added to those anchors in `SYNC`; the second matrix had 0 FAIL, all drifts within 0.30 s; after the agenda re-voice the largest is 0.34 s.

## 3. Warnings justified

| Warning | Justification |
|---|---|
| Scene 1 cover 17 s, under the 30 s floor | Required by the Draft 1 brief: the cover runs 15 to 25 s and continues straight from the presenter intro. Accepted. |
| No top-level `motif` | Not used in the Week 1 specs (Video 1 also has none). |
| First line of scenes 2, 3, 4, 6, 7, 8, 9 has no connector | Advisory (SKILL.md). Each opens with a full sentence that follows from the scene before: the agenda states the order; scene 3 defines discovery; scene 4 picks up "where it comes from" with "Slow is a symptom"; scene 6 "Evidence needs a starting point" follows "until the evidence arrives"; scene 7 introduces a parallel case; scene 8 follows "still waiting for its evidence"; scene 9 follows "what we will do next". Adding "So" further would break the "so opens at most two scenes" rule. |
| Possible passive voice (7 lines) | "is confirmed if", "is refuted if" are the hypothesis vocabulary being taught; "is called a baseline" introduces the term; "are recorded", "be used", "is written" (twice) read naturally and have no agent worth naming. |

## 4. Visual defects found on the sheets and fixed

| Scene | Defect | Fix |
|---|---|---|
| 1 | (first draft) cover retold the presenter intro ("our notes say slow again and again") | Cover rewritten to open on the gap: "Nothing in those notes says which step of a claim is slow, or what makes it slow." |
| 3 | Example text wrapped to a one-word widow ("file.", "slow."); takeaway tile halves far apart | Wrap estimate corrected (0.52 em); tile narrowed to 1,040 px |
| 4 | "Answer three" touching its box edge; three "Why?" labels sat on the branch curves; red stop badge had no on-screen meaning | Boxes widened and text 22 px; labels moved above the arrow heads; added "Advises against it there." beside the badge |
| 6 | Tagline repeated the baseline definition word for word; the "?" under Before carried no words | New tagline; "Faster than what?" label; Before box reads "Never measured." |
| 8 | Stakeholder figure unconnected to the summary | Arrow from the summary to the stakeholder; card height trimmed |
| 9 | "It cannot hold the conversations for / us." widow | Wrap fix |
| 10 | Three arrows started from the gaps between stack items | Bracket gathers the four items; arrows leave the bracket |

Checked on every scene: no stray lines, no element from an old phase behind a new one (phase fades in scenes 4, 6, 7, 8), nothing in the subtitle band, labels 22 px or larger, red, green and yellow only as stop, success and warning, no logo. Mid-motion overlaps covered by `verify.py check` at 0.1 s steps.

## 5. Deviations from the plan, with reasons

| Plan | Draft 1 | Reason |
|---|---|---|
| Scene 10 summary | Removed | `intro_outro: true`; the outro is the only recap. Nothing in it was unique to the summary. |
| Cover 49 s, plan narration | 17 s, two sentences | Brief section 2.4: continue from the presenter intro, no retelling. |
| Agenda 41 s | 27 s, four items | Brief section 2.4. |
| Scene 3 defines observation, assumption, hypothesis, with "told" as a faint fourth label | Observed, Told, Assumed as three columns; hypothesis defined where it is built (scene 5) | The user asked for a visible distinction; "told" is where slow sits, so it gets its own column. |
| Scene 4 one two_card | Phase 1 one chain of whys with the 2017 critique; phase 2 the symptom branching into three illustrative causes, each a hypothesis | Shows symptom against potential causes; Five Whys given its origin and "five is a starting point". |
| Paper "recommends mapping branching causes" | Not attributed to the paper | Not confirmed on re-read (see `Segment4_source_attribution.md`); branching stated as our practice. |
| (none) | New scene 6, "The baseline we ask for" | User request: name the baseline measure needed before any change, as something to ask for, never a number. Fits the nine-content-scene cap because the summary was removed. |
| Scene 7 (government case) | Adds "mainly a problem at scale" and "not the main pain point for many authorities"; closes on the insurer's second review | Re-read source wording; keeps the case tied to the running example. |
| Plan's last content scene ended "discovery comes first" | Ends "most of the prompt is written before anyone types a word" | End on the teaching point; no forward pointer to the Goal, Context, Success video. Goal, context and success are named in plain words only. |
| Estimated 8.1 min | 9:11 | Baseline scene added (about 1 min); the opening is shorter and the summary gone. Under the 10 min advice. |

## 6. Facts re-verified (21 December 2026)

- **S18 (MHCLG blog, 11 December 2026):** re-read with WebFetch. Date, team, nine local housing authorities, interviews and a survey in June and July 2026, the assumption, "only partly true, because it's mainly a problem at scale", "wasn't the main pain point" for many, and "fragmented systems, patchy property data and heavy paperwork were all confirmed" all confirmed. Narration changed to "local housing authorities" and the two qualifiers added.
- **S17 (Card, BMJ Quality and Safety 26(8), 2017):** publisher page returned HTTP 403; PubMed returned a cookie page. Checked through AHRQ PSNet's secondary account and the Claude brief's direct quotation. Single chain, oversimplification and "should not be used for health care RCAs" confirmed; the branching-map recommendation was not, and was removed from the attribution. A person with journal access should confirm once (open item).
- No model limits, pricing, Foundry naming or privacy terms appear in this video.

## 7. Arithmetic

No number about the insurer appears. The only figures are dates and the count of nine authorities from S18 (narration "nine", screen "9", caption "Nine"; consistent). "Five" refers to the Five Whys. No calculation to recompute.

## 8. Open items for the academic owners (Nishchay and Vishnu)

1. Approve adding the baseline scene (scene 6) and removing the plan's summary.
2. S17: confirm the paper's wording against the journal copy; decide whether "argues it should not be used for those healthcare reviews at all" is the side we take.
3. The three illustrative causes (second review, documents from the claimant, queue between teams) and the illustrative claim path (Reported, Assessed, Second review, Paid): confirm they suit the MLS case and do not pre-empt the mentored session.
4. The "Who can answer" example ("whoever runs the claims system") is illustrative; confirm.
5. Proposal P4 scope additions (evidence-backed hypothesis, open questions) remain pending Gate 1.
6. W1-11, W1-18, W1-19, W1-20 as in the plan.

## 9. Pronunciation (W1-20)

- `pronounce` map: `Chroma: Kroma` (shared), `BMJ: B M J`.
- To confirm by ear: "BMJ Quality and Safety", "Ministry of Housing, Communities and Local Government", "Local AI Incubation team" (A I as letters), "Five Whys", "error-prone", "summarise". The first scene has not been listened to by a person; it needs a listen before review.
- "Forward Deployed Engineer" and "FDE" are not spoken in this video.
