# Program-level open decisions and discrepancies

Found while customizing the pipeline. Nothing here is resolved by the pipeline; each item names who decides. Unit-level decisions live in `FDE/week{N}/animated-video/plan/open-decisions.md` once planning has run. Order of authority used when flagging: the latest master sheet, then the final V6 presentations, then the repository, then the 16 December walkthrough, then stakeholder feedback.

## Academic decisions

| # | Item | What the sources say | Options | Proposed default | Decider |
|---|---|---|---|---|---|
| A1 | **Update 18 December 2026:** the program owner scoped Week 1 research to teach Area D (evaluation concepts) conceptually and keep practical evaluation in hands-on, which is option (c). The sheet is unchanged; the proposal to add the topic is P1 in `FDE/week1/academic-scope.md`, still awaiting approval. Original item: Week 1 learning outcome 4 (evaluate outputs with a gold set, fact-level precision and recall, hallucination checks) has no conceptual topic. Its content appears only under Hands-on (item 2) and in the MLS text. | Sheet, Week 1. The generic pipeline defers Hands-on, so no video would teach the idea. | (a) add a conceptual evaluation topic to the sheet, so a video teaches the idea and the hands-on applies it; (b) keep it hands-on only and accept that no video prepares for it; (c) both: a short conceptual video plus the practical activity. | (c) is the lowest-risk reading of the outcome, but it changes the sheet's allocation, so nothing changes until academic review. The pipeline warns on every run until the sheet or the decision changes. | Academic owner |
| A2 | Pre-work learning outcome 1 names an engagement lifecycle "discover, scope, build, deploy, adopt, expand" (six stages). The V6 decks teach three connected spaces. | Sheet versus decks. | Align the sheet to the decks, align the decks to the sheet, or state how the six stages sit inside the three spaces. | Do not change either; record the mapping once decided. | Academic owner |
| A3 | **Update 18 December 2026:** research scope treats GCS as Area C, separate from discovery; the sheet is unchanged (proposal P2). Original item: Week 1 topic 2 contains the line "Goal-oriented prompting (GCS)" with its own sub-bullets. It reads like a missing third topic number. | Sheet, Week 1. | Keep as a subtopic of Client discovery, or make it topic 3, which changes the number of videos. | Intake keeps it as a subtopic and warns. | Academic owner |
| A4 | Pre-work outcomes 2 to 5 (GenAI and agents foundations, Python, Claude Code, Azure lab) and topic 2 are not covered by the eight decks. | Sheet versus decks. See `prework-coverage.md`. | Produce that pre-work content separately, or confirm it is covered elsewhere. | Out of scope for the pipeline. | Academic owner |
| A5 | The decks' five solution options (rule, classic model, one model call, workflow, agent) have no ranking; the sheet's stages run from prompting to deep agents. | Decks versus sheet. | Present stages as the program's learning sequence and the options as choices weighed on a real problem. | Documented in `profiles/fde/writing.md`; confirm. | Academic owner |
| A6 | The Week 1 MLS cell begins "Business case overview:" with no case title, unlike the titled cases of later weeks. The insurer is described only as a mid-size general insurer; its COO says claims are "too slow". | Sheet. | Add a case title. Until then, use only the stated details and invent nothing about the insurer. | As stated. | Academic owner |
| A7 | Whether Week 1 should name Azure products in conceptual videos. The decision of 14 December 2026 said no cloud-provider service names in conceptual videos; the newer instruction says teach Microsoft Foundry and Azure items where outcomes require them. | Stakeholder decision versus Prompt 1. | The profile applies the newer instruction: neutral by default, name the products the unit's outcomes or topics name. | As stated; confirm for Week 1 (Foundry appears in outcome 2). | Academic owner |
| A8 | The earlier rule that five pre-work cases are the only recurring example thread is superseded: from Week 1 the sheet's MLS case anchors examples. | Earlier decision versus the sheet. | Follow the sheet. | As stated. | Academic owner |
| A9 | Whether intro and outro are produced for a unit. | Walkthrough: configurable. | Enable per unit after the content team confirms. | Off (`intro_outro: false`). | Content team |
| A10 | The IndiGo outage was approved for the pre-work only. | Stakeholder feedback. | Verify the dates, scope and recovery again before any other use. | Do not reuse without verification. | Academic owner |

## Repository discrepancies found and what was done

| # | Finding | Action |
|---|---|---|
| R1 | `writing_additions`, `research_prompt` and `seed_material` in a profile were never read by any script; `SKILL.md` hardcoded the writing path and the research prompt was not part of the workflow. | The profile loader now resolves them, refuses to load when a file named in `require_files` is missing, and prints a reading order with `profile.py <name> --context`. `SKILL.md` runs it. |
| R2 | The AINP research prompt hardcodes a date and AINP content. | The FDE template has fields; `research_prompt.py` requires the date and refuses leftovers. AINP's file is unchanged. |
| R3 | One consolidated segment plan; workers receive the table pasted verbatim and read every brief. | Profiles can set `plans.individual`; FDE does. `plan_check.py` and `worker_context.py` support it. AINP keeps the consolidated plan. |
| R4 | `test_profile_checks.py` failed on the unmodified repository: it loads profile `ainp`, the folder is `ainp_sample`. | Test updated to `ainp_sample`. |
| R5 | `intake.py` kept only the first line of numbered topics, dropped `-` subtopics, comma-joined tools, and could not select a row without a week number. | Rewritten, backward compatible; `validate-sheet` proves no mapped line is lost. |
| R6 | `visual-qa.md` mentions the logo top right. | FDE output is logo-free; the FDE QC rows cover it. The shared file is unchanged. |
| R7 | `check_animate` required a 3 to 8 minute runtime and a fixed frame for every profile. | Limits come from the profile; FDE sets a 12-minute stop and a 10-minute advisory. The frame rule remains. |
| R8 | Claude Code looks for skills in `.claude/skills/`. | The pipeline now lives at `.claude/skills/module-animator/` (moved from `module-animator/`, as in scene-animator PR 5), so no junction is needed. Not tested here. |

## Week 1 decisions (added 18 December 2026)

| # | Item | Options | Proposed default | Decider |
|---|---|---|---|---|
| W1-1 | Number and grouping of Week 1 videos. The four areas are research groupings only. | After reconciliation: one video per area; split the larger areas; or follow the insurer storyline across the week. Each must be taught coherently and not padded; above ten minutes needs a justified split. | Decide at Gate 1 from the reconciled evidence and the concept counts the research reports. | Academic owner |
| W1-2 | Sheet refinements P1 to P6 (`FDE/week1/academic-scope.md`, section 8). | Approve and have the sheet owner apply, approve some, or keep the sheet as is. | None applied. Research and planning proceed on the stated scope. | Academic owner |
| W1-3 | Which demonstrations, if any, appear in the videos (the same prompt run twice, a document that is too long or noisy, a vague versus GCS prompt, a gold-set scoring table). | Show inside the video as an animation; leave to hands-on; omit. | Decide at planning. Demonstrations are animated; no live Foundry recording is produced here. | Academic owner |
| W1-4 | The sheet lists generative AI and agents foundations, Python, Claude Code and an Azure lab for the pre-work, and no delivered material is available. | Confirm they were delivered elsewhere, or let Week 1 define every term it uses in a sentence. | Week 1 defines terms. If a foundations session was delivered, remove the repetition at planning. | Academic owner |
| W1-5 | The tools list names Azure ML for Week 1, and no Week 1 topic or outcome uses it. | Keep as a platform mention only; remove from the list; or add a role. | Videos do not teach it. The research reports what it finds. | Academic owner |
| W1-6 | Which Foundry portal (new or classic) and which models the learners will use in the hands-on, and what their Azure access and quota will be. | Confirm with the hands-on owner. | Videos stay provider-neutral on screen details and name Microsoft Foundry only for outcome 2's concepts. | Hands-on owner |
| W1-7 | The MLS case mentions the insurer's annual report, claims process notes and complaint summaries. Who supplies them, and are they fictional? | Confirm with the MLS owner. | Videos never describe their content. | MLS owner |
| W1-8 | GCS is the program's framework. The research looks for an external source for the name. | Keep as the program's framework regardless; add a source note if one exists. | Label it the program's framework everywhere. | Academic owner |
| W1-9 | Overlap between Area D (gold set, pass marks) and Week 3's evaluation-first design. | Week 1 teaches what and why; Week 3 teaches agreeing the set with an expert before building. | As stated. | Academic owner |
| W1-10 | The research execution date, and any research brief that cannot be produced. | Regenerate the prompt with the actual date (one command). A missing brief needs a signed exception file naming who approved it and why; without all three or an exception, reconciliation and Gate 1 are refused. | All three briefs. | Program owner |

## Week 1 decisions raised by Phase 3 (18 December 2026)

W1-1 (video count) is addressed by W1-11, which is a recommendation awaiting approval. Nothing below is resolved.

| # | Question | Options | Current handling | Owner |
|---|---|---|---|---|
| W1-11 | Approve seven videos of about eight to nine minutes (about 59 minutes in all). Resolves W1-1 if approved. | Approve; merge Videos 1 and 2 or 3 and 4 (each pair would run above the advised length); or ask for changes. | Seven plans are written; none is approved. | Academic owner |
| W1-12 | The four discovery question types (open, probing, quantifying, confirming) have no outside source for this grouping. Narration states them as working practice. | Keep as practice; supply a source; or rename. | Kept as stated practice with no outside taxonomy claimed. | Academic owner |
| W1-13 | The sheet calls discovery meta-prompting. The literature uses that term for prompts that generate prompts. Narration avoids the term. | Keep the sheet term and define it in the video; or change the sheet wording (P-series proposal). | Narration uses plain words only. | Academic owner |
| W1-14 | Outside evidence for vague client briefs and stakeholder expectations is thin (RAND interviews, one government blog). | Accept; or commission a short targeted source search. | Videos use only what was verified. | Academic owner |
| W1-15 | No documented template was retrieved for recording unknowns or discovery summaries. | Accept program practice; or supply a template source. | Video 4 describes the contents as practice. | Academic owner |
| W1-16 | No verified source for how large a gold set should be. | State no size (as planned); or supply a source. | No size is stated. | Academic owner |
| W1-17 | Video 7 counts correct plus wrong plus not found as the gold facts, and correct plus wrong plus made up as the statements. The briefs used a four-way split of gold facts. | Approve the simpler convention; or restore the briefs' version. | Simpler convention drafted; all four numbers checked by script. | Academic owner |
| W1-18 | Sources dated before their window: S3, S5 and S19 (stable Microsoft statements updated before 18 June 2026); S9, S11 and S30 (before 18 December 2025, foundational or origin sources). | Accept as flagged; or replace. | Used with dates stated. | Academic owner |
| W1-19 | Facts that change: model limits (S1), reasoning parameters (S2), Foundry status (S4), privacy page (S5), NAIC count (S27), the MATCH blog (S18). | Re-read each on the recording date. | Flagged in every plan. | Production owner |
| W1-20 | Pronunciation of Amarsingh and other names (see each plan's pronunciation line). | Confirm before voice generation. | None needed until voice generation. | Production owner |
| W1-21 | Video 7 carries the module close and the closing scene and runs to 9.3 minutes. Trim option: shorten the closing scene if recording runs long. | Keep; or trim. | Kept. | Academic owner |
| W1-22 | Azure Machine Learning (see W1-5) is not taught. | As W1-5. | Not taught. | Academic owner |
| W1-23 | Sheet refinements P1 to P6 remain proposals. Videos 6 and 7 and the Area D framing rely on P1; Video 2 relies on P3. | Approve and have the sheet owner apply; or keep the sheet as is. | The master sheet is untouched. | Sheet owner |
| W1-24 | Demonstrations (W1-3) are shown only as animation inside the videos. | Approve; or add a live demonstration owner. | Animation only. | Academic owner |
| W1-25 | Portal, model and SDK choices belong to the hands-on owner. Video 5 names the vocabulary only. | Confirm with the hands-on owner (W1-6). | No selection finalised. | Hands-on owner |
| W1-26 | Video 6 names a court case and a consulting report. Both are public records or press accounts; confirm the programme is content to name them. | Keep named; or anonymise. | Named, with sources. | Academic owner |

