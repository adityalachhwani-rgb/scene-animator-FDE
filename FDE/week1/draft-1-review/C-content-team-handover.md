# Content team handover: Week 1, Draft 1

**Status:** for planning only. These are internal review drafts. Gate 1 (academic), pilot acceptance, Gate 2 (production QC) and release are all **pending**, so nothing in this folder is ready for production. No production MP4 has been exported, and the animated outros are not yet built: their scripts await approval.

Module: Prompting, Discovery and Evaluations (Week 1). Seven videos, each in three parts.

## 1. Assembly order for each video

| Order | Part | Source file (per video N) | On screen | Audio |
|---|---|---|---|---|
| 1 | Presenter intro, about 30 s | `segment{N}/intro_outro/Segment{N}_intro.txt` (script only) | Presenter, full screen, on camera | Presenter's own voice |
| 2 | Main animated video | `segment{N}/Segment{N}_video.html` (MP4 and SRT after Gate 2) | Animation on the FDE blue-and-white, logo-free template | Edge voice (Andrew Multilingual, -10%), levelled to -16 LUFS |
| 3 | Animated outro "Key principles", about 30 s | `segment{N}/intro_outro/Segment{N}_outro_video.mp4` (after script approval) and `Segment{N}_outro_script.txt` | One slide with three or four principle cards, known-to-unknown picture, green check; presenter picture-in-picture bottom right | Edge voice, or the presenter's recording (section 4) |

Each video stands alone. No part points to another video, so the seven can be placed in any order within the course.

## 2. Joins between the parts

- **Intro to main video.** The intro ends on what the video will do with the insurer's case. The main video's cover continues from there: it does not greet again or restate the situation. Use a straight cut or a short dissolve (no more than 0.5 s). The cover title is the video's title.
- **Main video to outro.** The main video ends on its last teaching point and holds the final picture for 1.5 s. There is no summary or closing slide: the outro is the only recap. Cut or dissolve straight into the outro slide.
- **End of outro.** The outro ends on its green check. Add any course-level end card that the Content team uses across the program; none is built into these files.

## 3. Presenter placement in the outro

- Picture-in-picture area: bottom right, **x 1340 to 1836, y 740 to 1020** on the 1920 x 1080 canvas. The outro keeps that area empty on every frame (checked by `intro_outro.py`).
- The intro is full screen. The main video has no presenter.

## 4. Replacing the outro voice with the presenter's

The outro is built with the same Edge voice as the main video. If the presenter records the outro instead:

1. Read from `Segment{N}_outro_script.txt`, which shows every line and which card appears on it.
2. Mute the Edge track in the outro MP4.
3. Retime the card entrances to the presenter's recording: each card should land as its line begins. The cue list in the script file gives the order.

The main videos keep the Edge voice. If a presenter re-voices a main video, its animation is timed to the Edge voice word by word and would need a full retiming in the pipeline (change the yaml, rebuild); do not slide the picture by hand.

## 5. Pronunciation

The Edge voice reads from each video's `pronounce` map; the subtitles keep the written form. Words the presenter should check before recording the intros are listed per video in the table in section 7. Open decision W1-20 (confirmed pronunciations) is still open.

## 6. Retiming and subtitles

- Subtitles are never burned in. Each main video exports an SRT with the MP4 (after Gate 2); the outro exports its own SRT.
- Subtitle lines are 70 characters or fewer and follow the voice line by line. If any part is retimed, regenerate the SRT from the pipeline instead of editing it.
- A silent recording for the Content team can be exported from the page with voice off.

## 7. Per video

Filled in from each video's QC notes; see the review index for links.

| Video | Title | Main video runtime | Scenes | Intro words | Outro words | Pronunciation in the voice map | For the presenter to check |
|---|---|---|---|---|---|---|---|
| 1 | Tokens, Windows and Long Documents | 7:51.7 | 9 | 85 | 85 | Chroma as "Kroma" | listen to s01 and s05; Chroma voiced as 'Kroma'. |
| 2 | Reasoning, Repeatability and Cost | 9:15.0 | 9 | 84 | 88 | Chroma as "Kroma" | 'Horace He' (Edge may read 'He' as the pronoun), 'Thinking Machines Lab', 'Anthropic', spoken decimals. |
| 3 | Finding the Real Problem Behind a Vague Request | 9:08.6 | 9 | 83 | 85 | RAND as "Rand" | RAND voiced as 'Rand'. |
| 4 | From Symptoms to a Testable Hypothesis | 9:11.3 | 10 | 85 | 87 | Chroma as "Kroma", BMJ as "B M J" | BMJ voiced 'B M J'; ministry name to confirm by ear. |
| 5 | Writing a Prompt That Says What Success Is | 8:42.0 | 9 | 86 | 87 | Chroma as "Kroma", GCS as "G C S" | GCS as letters; Foundry, Anthropic, Carnegie Mellon. |
| 6 | Why a Fluent Answer Can Still Be Wrong | 8:27.9 | 9 | 78 | 87 | Chroma as "Kroma", Amarsingh as "Amar Singh", FActScore as "fact score" | Amarsingh voiced 'Amar Singh'; FActScore voiced 'fact score'. |
| 7 | Scoring Answers Against Verified Facts | 9:50.2 | 10 | 81 | 86 | EIOPA as "E I O P A" | EIOPA voiced 'E I O P A'; AI as letters; Foundry. |

Total main-video runtime 62:27 for the seven videos; with the intros and outros, about 70 minutes.
