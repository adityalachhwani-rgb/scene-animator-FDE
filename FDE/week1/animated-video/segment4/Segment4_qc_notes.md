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

---

# Draft 1.1 (21 December 2026)

**Status:** internal review draft, rebuilt with voice and `--ignore-gates`. Gates remain pending. Automated results are "Automated Pass" at most.

## 1.1-1 Build, opening and runtime

| Item | Draft 1 | Draft 1.1 |
|---|---|---|
| Scenes | 10 | 10 (unchanged structure; baseline scene kept) |
| Subtitle lines | 135 | 130, longest 70 characters |
| Narration words | 1,265 | 1,196 |
| Cover + agenda | 16.9 + 27.0 = 43.9 s | 16.2 + 18.0 = **34.2 s** (target 28 to 38) |
| Main video | 9:11.3 | **8:43.2** (target about 8:50 or less) |
| Scene lengths (s) | 16.9, 27.0, 59.7, 75.8, 68.7, 57.7, 72.9, 61.6, 53.3, 58.4 | 16.2, 18.0, 59.5, 63.3, 70.7, 57.6, 68.9, 59.6, 53.3, 56.2 |

Assembled estimate: intro about 0:29 + main 8:43 + outro about 0:40 = about 9:52. Intro + cover + agenda about 63 s (target 55 to 70).

## 1.1-2 Commands run and results (final build)

| Command | Result | Status |
|---|---|---|
| `build_scenes.py ... --ignore-gates` (with voice) | 10 scenes; s01 to s08 and s10 re-voiced (wording changed), s09 from cache | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 16 warnings (justified below) | Automated Pass |
| `verify.py check ... --strict` | 5,236 frames: no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets ...` | 10 sheets regenerated (old frames deleted first); changed scenes 1, 2, 3, 4, 5, 6, 7, 8, 10 read | Automated Pass (generated); visual judgment pending a person |
| `sync_matrix.py ...` | 155 anchors, 0 FAIL, 0 CHECK, 0 page errors; every media row OK; largest drift +0.34 s (s10 `foot`) | Automated Pass |

Sync history: first voiced 1.1 build had 0 FAIL, 0 CHECK and 14 anchors between 0.35 and 0.53 s; nudges equal to minus the measured drift were set on those anchors (and nudges on reworded lines from Draft 1 were removed). Final largest drift 0.34 s.

## 1.1-3 Warnings justified

| Warning | Justification |
|---|---|
| Cover 17 s under 30 s floor; agenda 14 s of words under 20 s floor | Required by the Draft 1.1 brief (cover + agenda 28 to 38 s). |
| Agenda opener "First we sort the notes." reads as a label | It is the first agenda item, said as a plain step. |
| No top-level `motif` | Not used in Week 1 specs. |
| First lines without a connector (scenes 2 to 10) | Advisory. Each scene opens from the previous one's last point in plain words (for example s06 "Evidence needs a starting point" after "Until that evidence is in"; s10 "Once that's settled" after the confidentiality point). Adding "So" would break the at-most-two "So" openers rule. |
| Passive voice: "is called", "are recorded", "is written" | Term introduction and natural usage; no agent worth naming. |

## 1.1-4 Changes, with reasons

| Scene | Before | After | Reason |
|---|---|---|---|
| 1 | "...write the guess in a form the evidence can test." | "...write the guess so evidence can support it or challenge it." | Support/challenge language (correction 2); picks up the intro's last line. |
| 2 | Six lines, preamble "We take things in the order the work itself runs"; item 2 "...and test the Five Whys"; item 3 "with its evidence" | Four lines, no preamble; item 2 "Separate the symptom from its possible causes."; item 3 "Write one hypothesis, the evidence it needs and a baseline." | Opening length; "test the Five Whys" and "its evidence" implied testing or evidence in hand. |
| 3 | Ends "nothing in our notes yet says where it comes from" | "we don't yet know what produces it" | Repeated the cover's point. |
| 4 | BMJ Quality and Safety 2017 paper (two lines, source chip, red stop badge, caption) | Removed; limitation stated as practice: "A single chain of whys can oversimplify, though, since a slow claims process can have several causes at once." New caution tile "One line of reasons, when there may be several." | S17 outside the 12-month window, primary still unreadable, no recent primary found; the teaching point is program practice (profile writing.md). Saves about 12 s. |
| 4 | "so we keep the habit of asking why and let the answers branch"; "we test it against evidence"; tile "Each branch is tested against evidence." | "The habit of asking why stays; it just runs down several branches."; "it needs evidence of its own"; tile "Each branch needs its own evidence." | Repeated branching construction (correction 3); no implication of testing (correction 1). |
| 5 | "Confirmed if / Refuted if" rows with green tick and red stop badges; "It is confirmed if...", "It is refuted if..."; three "So" openers | "Would support / Would challenge" rows, no tick or stop badges; "Claims waiting longest at that review would support it", "A long wait at another stage would challenge it"; "how confident we are"; "Until that evidence is in, it isn't a finding, and we never report it as the cause" with a yellow outline on the Proposed cause row; tagline "...so evidence can support or challenge it"; "Not a finding yet." kept | Corrections 1 and 2; "So" tic. The green tick and red badge read as results. |
| 6 | "We would ask...", "We want recent months", no contractions | "we'd ask", "It should come split by claim type", "it should cover recent months"; contractions | Repeated "We" openers; plain speech. |
| 7 | Title "An assumption tested by discovery"; "faced the same question"; "The assumption was reasonable, and..."; "For the insurer, our second review sits in exactly that position" | Title "Another team's guess about a slow step"; "made the same kind of guess about a different process"; one-clause bridge; "Our second review for the insurer is in that position now, a reasonable guess still waiting for its evidence." | Keeps "tested" off the screen near the insurer's hypothesis; trims; "For the insurer" opener. |
| 8 | "the hypothesis with its confidence and evidence"; section "Hypothesis, confidence, evidence" | "the hypothesis and the evidence it still needs"; section "Hypothesis and evidence needed" | No evidence is in hand yet (correction 1). |
| 10 | "So everything we gathered ends up as..."; "With a hypothesis, its evidence and a baseline in hand, most of the prompt is written..." | "Once that's settled, what we gathered feeds a prompt..."; "A hypothesis, the evidence it needs and a baseline to ask for write most of the prompt before anyone types a word." | "So" and "With ... in hand" tics; no evidence in hand. |
| Spec | `pronounce: BMJ`, BMJ voice note, S17 `sources` entry | Removed | BMJ no longer spoken. |

Opener check (narration, first two words): none appears more than twice; "So" opens one sentence (s09). "Forward Deployed Engineer" and "FDE" are not spoken.

Nothing in narration or on screen now says or implies that the insurer's hypothesis was tested, confirmed or refuted, or that a cause is established. "Confirmed" appears only for the MHCLG team's own findings (its wording).

## 1.1-5 Visual check of changed scenes (sheets)

- s02: new item texts fit on one line; connector and Prompt pill as before.
- s04: phase 1 now ends with the navy chain outline, a caution badge and the yellow-edged tile; the space the source chip used is filled by the tile; no stray elements from the removed chip and stop badge; phase 2 tile reads "Each branch needs its own evidence."
- s05: "Would challenge" label ends about 50 px before the value column; two-line challenge value aligned; no badges; yellow outline on Proposed cause appears last, after the Confidence outline fades.
- s07, s08, s10: new title, section text and end states read correctly; no overlaps.
- s01, s03, s06: wording only; end frames unchanged.

## 1.1-6 Arithmetic

No number about the insurer. Figures on screen: "9" local housing authorities and dates from S18, consistent between narration, screen and caption. No calculation.

## 1.1-7 Open items (Draft 1.1)

1. S17 removed from narration and screen. If the academic owners want the 2017 critique back, it needs a person with journal access to read it, and stays "Exception pending academic approval" (outside the 12-month window).
2. "A single chain of whys can oversimplify" is now stated as practice with no outside source; confirm.
3. Earlier open items 1, 3, 4, 5, 6 stand.
4. Pronunciation: listen to scene 1 and "Ministry of Housing, Communities and Local Government", "Local AI Incubation team" (W1-20).
