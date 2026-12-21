# B. Consolidated intro and outro review: Week 1, Draft 1

**For:** Nishchay and Vishnu (academic owners), and the presenter.
**Status:** all fourteen scripts are DRAFT 1 and **await one consolidated script approval**. No intro has been recorded and no outro has been built. Approving these scripts is a separate decision from Gate 1 and does not record Gate 1.

**How to review.** Read each pair aloud once. Each intro ends on what the video will do with the insurer's case, and the main video's cover carries on from there without a greeting. Each outro is the only recap of its video: the main videos have no summary slide.

**Rules every script passed** (`intro_outro.py check-intro` and `intro_outro.py outro`, 0 errors and 0 warnings for all fourteen):
- 65 to 88 spoken words (about 30 s at the voice's pace, about 150 words a minute);
- no digits, dashes, "not X but Y" contrasts, filler, or pointers to another video;
- outro cards: three or four, a head of 2 to 5 words, a body of one sentence of 75 characters or fewer;
- known and unknown labels of 22 characters or fewer;
- the presenter-in-picture corner (bottom right, x 1340 to 1836, y 740 to 1020) left empty.

| Video | Title | Intro words | Intro, about | Outro words | Outro, about | Cards | Known | Unknown |
|---|---|---|---|---|---|---|---|---|
| 1 | Tokens, Windows and Long Documents | 85 | 34 s | 85 | 34 s | 4 | The insurer's claims | Any long document |
| 2 | Reasoning, Repeatability and Cost | 84 | 34 s | 88 | 35 s | 4 | Pricing one claim call | Any model request |
| 3 | Finding the Real Problem Behind a Vague Request | 83 | 33 s | 85 | 34 s | 4 | Sponsor question set | Any vague AI request |
| 4 | From Symptoms to a Testable Hypothesis | 85 | 34 s | 87 | 35 s | 4 | Second review guess | Any slow process |
| 5 | Writing a Prompt That Says What Success Is | 86 | 34 s | 87 | 35 s | 4 | The claims prompt | Any client prompt |
| 6 | Why a Fluent Answer Can Still Be Wrong | 78 | 31 s | 87 | 35 s | 4 | The insurer's summary | Any answer to a client |
| 7 | Scoring Answers Against Verified Facts | 81 | 32 s | 86 | 34 s | 4 | The insurer's answer | Any client gold set |

## Video 1: Tokens, Windows and Long Documents

### Intro (presenter, full screen, script only)

> Hi everyone. The insurer's chief operating officer says claims are too slow, and the first idea in the room is usually to hand a model every claim file and ask why. That sounds simple until the files are longer than the model can take, or the one clause that matters sits in the middle and gets missed. What we need is a little arithmetic and a couple of habits. We'll do the sums on a single request for the insurer, with every number on screen.

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Count in tokens | Limits and charges are counted in tokens, never in pages. |
| 2 | Budget before sending | Input plus the reserved answer must fit inside the window. |
| 3 | Track actual usage | Each call is charged for the tokens it actually uses. |
| 4 | Test the middle | Put key facts in the middle when we test a long prompt. |

Known: **The insurer's claims**. Unknown: **Any long document**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- Everything a model receives is counted in tokens,  *[p1]*
- so we plan the input and a reserve for the answer inside the window.  *[p2]*
- Each call is charged for the tokens it uses, so we track usage.  *[p3]*
- And a fact in the middle of a long file can be missed,  *[p4]*
- so we test with key facts placed there.
- We worked this through on the insurer's claim files,  *[known]*
- and it holds for any long document.  *[unknown]*
- Now we can size a request and judge when documents belong in it.  *[output]*


## Video 2: Reasoning, Repeatability and Cost

### Intro (presenter, full screen, script only)

> Hello. Once a prototype answers questions about the insurer's claims, the sponsor asks things that sound easy. Will it give the same answer every time? Would a model that thinks harder do better? What will it cost? If we guess, we either promise a consistency no model offers or watch the bill grow with every extra run. The answers come from counting tokens and running the same prompt more than once. We'll price one request for the insurer with illustrative rates as we go.

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Thinking costs tokens | Reasoning tokens are billed as output and take room in the window. |
| 2 | Judge by agreement | Answers vary between runs, so we count how often repeated runs agree. |
| 3 | Price every call | Input tokens times their rate, plus output tokens times theirs. |
| 4 | Start with one prompt | We add complexity only when a clear signal calls for it. |

Known: **Pricing one claim call**. Unknown: **Any model request**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- When a model thinks, it spends tokens we never see,  *[p1]*
- billed as output and taking window space.
- Answers vary between runs, even at temperature zero,  *[p2]*
- so we judge a prompt by how often runs agree.
- Each call costs its tokens at their own rates,  *[p3]*
- and thinking and extra runs multiply the bill.
- One good prompt comes first, and complexity waits for a reason.  *[p4]*
- We priced one claims call for the insurer,  *[known]*
- and the sums work for any model request.  *[unknown]*
- We measure before we promise consistency or a budget.  *[output]*


## Video 3: Finding the Real Problem Behind a Vague Request

### Intro (presenter, full screen, script only)

> Hi. Picture the first morning on the insurer's project. The request is one sentence: claims are too slow, and the board wants an AI solution this quarter. There are no numbers, no process map and no named owner. If we start building from that, we'll solve a problem nobody has confirmed. A short list of good questions fixes most of it, along with the habit of writing down what we don't know yet. We'll write those questions for the insurer's chief operating officer.

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Gaps become questions | Each gap in a vague request is written down as an open question. |
| 2 | Record each stakeholder | We note what each person wants in their own words, heard or guessed. |
| 3 | Interview as a routine | Prepare, ask, listen, write it up the same day and send it back. |
| 4 | Questions that fit the gap | Open, probing, quantifying and confirming questions each fill one gap. |

Known: **Sponsor question set**. Unknown: **Any vague AI request**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- Every gap in a vague request becomes a written question.  *[p1]*
- We record what each stakeholder wants in their words,  *[p2]*
- marked as heard or as our guess.
- The sponsor interview runs the same way each time:  *[p3]*
- prepare, ask, listen, write it up and send it back.
- Each kind of question fills one gap without assuming the answer.  *[p4]*
- We built this for the insurer's chief operating officer,  *[known]*
- and it fits any vague AI request.  *[unknown]*
- The first meeting ends with fewer guesses and a list of what's open.  *[output]*


## Video 4: From Symptoms to a Testable Hypothesis

### Intro (presenter, full screen, script only)

> Hey everyone. After a first conversation with the insurer, our notes are full and one word keeps coming back: slow. It's tempting to pick the most plausible cause and start fixing it. If that guess is wrong, we spend weeks speeding up a step that was never the problem. So we treat every cause as a guess we can test, with a note on what would prove it wrong. We'll take one guess about the insurer's claims and turn it into something we can check.

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Sort what we hear | Observed, told and assumed each earn a different amount of trust. |
| 2 | Slow is a symptom | We branch the possible causes and treat each one as a hypothesis. |
| 3 | Say what would refute it | A hypothesis names what confirms it, what refutes it and our confidence. |
| 4 | Ask for a baseline | Before any change, the client's own records show where we start. |

Known: **Second review guess**. Unknown: **Any slow process**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- Every note is something we observed, were told or assumed,  *[p1]*
- and each earns its own level of trust.
- Slow is a symptom, so we branch the possible causes  *[p2]*
- and keep each one a hypothesis.
- Each says what would confirm it and what would refute it,  *[p3]*
- and stays a guess until evidence arrives.
- Then we ask for a baseline from the client's records.  *[p4]*
- We tested this on the insurer's second review,  *[known]*
- and it carries over to any slow process.  *[unknown]*
- A cause gets reported once the evidence backs it.  *[output]*


## Video 5: Writing a Prompt That Says What Success Is

### Intro (presenter, full screen, script only)

> Hi everyone. Most of us have written a prompt like this one: look at these claim files and tell me why claims are slow. The model will answer fluently, and quietly decide for itself what slow means, who the answer is for and what to do when the files say nothing. Those decisions belong to us. Three short headings, the goal, the context and what success looks like, are enough to take them back. We'll rewrite that one prompt for the insurer and compare the two.

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Goal, context, success | A prompt decides the goal, the context and what success looks like. |
| 2 | Vague prompts are fragile | Unstated requirements leave the model guessing and break on change. |
| 3 | Give the model an out | Context, limits and a way to say not found narrow what it invents. |
| 4 | Criteria we can check | Success criteria steer the model, and acceptance criteria judge it. |

Known: **The claims prompt**. Unknown: **Any client prompt**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- A good prompt decides the goal, the context  *[p1]*
- and what success looks like, on purpose.
- Leave them out and the model guesses,  *[p2]*
- and guesses break when the model or the prompt changes.
- Context, constraints and a way to say not found  *[p3]*
- narrow what it can invent.
- Success criteria steer the model,  *[p4]*
- and acceptance criteria let a person judge the answer.
- We rewrote the insurer's claims prompt this way,  *[known]*
- and any client prompt takes the same headings.  *[unknown]*
- Each answer now gets checked against what we said success is.  *[output]*


## Video 6: Why a Fluent Answer Can Still Be Wrong

### Intro (presenter, full screen, script only)

> Hello. A model hands us a tidy summary of how the insurer handles a claim. Every sentence reads well, and nothing in it says which parts are true. Courts have already sanctioned filings that cited cases which never existed, and a client who acts on a made up step pays for it too. Checking is less work than it sounds. We break the answer into small facts and hold each one against something verified, using the insurer's summary.

*Pronunciation: Amarsingh is not named in the intro.*

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Fluent is still a guess | A fluent answer stays a guess until someone checks it. |
| 2 | Split, then sort | We break an answer into facts and sort each as correct, wrong or made up. |
| 3 | Check against a gold set | Verified facts come from the client's files and a person who knows them. |
| 4 | Test and evaluate | A feature needs software tests and a check of what it says. |

Known: **The insurer's summary**. Unknown: **Any answer to a client**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- A fluent answer stays a guess until we check it.  *[p1]*
- So we break it into small facts  *[p2]*
- and sort each one as correct, wrong or made up.
- We hold those facts against a gold set from the client's own files,  *[p3]*
- checked by someone who knows the work.
- And a feature needs software tests and this check of its answers.  *[p4]*
- We did this with the insurer's claims summary,  *[known]*
- and it works on any answer we hand a client.  *[unknown]*
- A polished answer earns trust once it passes the check.  *[output]*


## Video 7: Scoring Answers Against Verified Facts

### Intro (presenter, full screen, script only)

> Hi everyone. The sponsor reads a few of the model's answers about the insurer's claims and asks a fair question: are these good enough? Mostly right is the honest reply, and it helps nobody decide whether to go live. We need numbers a sponsor can hold us to, and two of them do most of the work. We'll score one answer about the insurer against a set of verified facts, statement by statement, and see what changes when the prompt improves.

### Outro: Key principles (animated slide, presenter picture-in-picture)

| Card | Head | Body |
|---|---|---|
| 1 | Precision and recall | Precision checks what the answer said, recall checks what it missed. |
| 2 | Count each error once | A wrong statement counts once as wrong and its fact once as contradicted. |
| 3 | Pass marks follow risk | The client agrees the pass mark for each use before the run. |
| 4 | Labels point to fixes | Each label suggests a fix, and every round of checking has a cost. |

Known: **The insurer's answer**. Unknown: **Any client gold set**. Output: the green check on the stack.

Voice-over, line by line (what appears on it):

- Precision is the share of what the answer said that is correct,  *[p1]*
- and recall, the share of verified facts it found.
- Each catches a different failure.
- A wrong statement counts once, and its fact counts once,  *[p2]*
- and one run proves little.
- The pass mark follows the risk, agreed before the run,  *[p3]*
- and each label points to a fix that costs another round.  *[p4]*
- We scored the insurer's answer this way,  *[known]*
- and any client gold set works the same.  *[unknown]*
- So the sponsor gets numbers to hold us to.  *[output]*


## Decision requested

One reply covering all fourteen: approve as written, or approve with the changes listed. On approval the seven outros are built (`intro_outro.py outro --build`), checked frame by frame, and exported as MP4 and SRT for review. Main videos are not blocked by this decision.
