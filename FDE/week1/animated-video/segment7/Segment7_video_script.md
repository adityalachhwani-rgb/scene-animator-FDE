# Video script: Segment 7

One illustrative answer about the insurer scored statement by statement and fact by fact, a second run compared with care, a pass mark set by risk, a review before sharing, and the cost and the fix the scores point to.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer working a calculation through with a colleague. Let each count and each fraction land before the next one.
- EIOPA is read as letters, E I O P A. "Microsoft Foundry" in full. AI is read as letters.
- Numbers in words. Decimals as "zero point two zero four". Dates in spoken form, "August twenty twenty-five".
- Shared labels (Draft 1.1): answer statements are Correct, Wrong or Unsupported; verified reference facts are Found, Contradicted or Not found.

Pronunciation map (applied to the spoken text only):
- EIOPA -> E I O P A

---

## Segment 7: Scoring Answers Against Verified Facts
*Source: `Segment7_video.html`*

### Scene 1

Our answer is one reply about the insurer's claims process. We hold it against a gold set of ten facts that someone who knows that process has verified. Is what it says right, and is what we needed there?

### Scene 2

First come the two measures and the pass mark, then a hand score of one answer. After that, a second run and a bar set by risk, and last, the review, the cost and the fix.

### Scene 3

Each question becomes a fraction once we decide what we count and what we divide by. Precision checks what the answer said. It takes the correct statements over every statement the answer made. Recall checks what we needed. It takes the verified facts the answer found over every verified fact in the gold set. Statements come from the answer, and facts come from the gold set. A pass mark is the level of each that the people responsible agree, in advance, is good enough for a stated use. The two measures pull apart. An answer that states one thing, correctly, has perfect precision and finds one fact in ten. An answer that states everything it can think of may find most facts and add unsupported ones. The sponsor needs both, since a claims decision can go wrong on a wrong statement or on a missing fact.

### Scene 4

Let's score one answer, and every count in it is illustrative. The gold set holds ten verified facts about the insurer's claims process, and the answer makes eight statements. We take each statement and look for the fact it matches. Six match a fact and say what it says, so they're correct. One matches a fact but says the opposite, so it's wrong. One matches nothing in the gold set or the insurer's files, so it's unsupported, what people often call a hallucination. Six plus one plus one gives eight, one label for each statement. Precision puts the six correct statements over all eight made, which is seventy-five percent. The wrong and unsupported statements stay in the denominator, since the sponsor would have read them too.

### Scene 5

Recall counts from the other side, so each of the ten verified facts gets a label of its own. Six were found, the same six the correct statements matched. One fact was contradicted by the wrong statement. The convention we use here is simple. A fact the answer gets wrong counts once, as contradicted. Three facts never appear in the answer, so they're not found. Six plus one plus three gives ten. The unsupported statement matches no fact, so it lowers precision and leaves recall alone. Recall puts the six facts found over all ten verified facts, which is sixty percent.

### Scene 6

Seventy-five and sixty percent describe two different failures in the same answer. One statement in four can't be trusted as it stands, and four in ten verified facts are contradicted or not found, so the answer is incomplete however confident it sounds. A preprint on long-form answers from April twenty twenty-six reported that existing methods mainly check precision, and that the models it tested did better on precision than recall. Mostly right describes precision, and the facts an answer leaves out can be the ones a claims decision turns on.

### Scene 7

Suppose we revise the prompt and run it again on the same gold set. The new answer makes nine statements: seven correct, one wrong and one unsupported. Seven verified facts are found, one contradicted and two not found. Precision is seven out of nine, about seventy-eight percent, and recall is seven out of ten, which is seventy percent. Both rose, while the wrong and unsupported statements are still there. The gain is one more fact found, on a single run. Answers vary from run to run, which can hide a real gain or fake one. A prompt tuned to these ten facts can fail on the next ten, and a fix for one error can create another. We repeat each run, hold back facts the prompt was never tuned on, and compare which errors changed.

### Scene 8

Even a real gain leaves the question of how good is good enough. The answer depends on the risk of the use, and the people who carry that risk set it. A claims description sent to a regulator justifies a far stricter bar than an internal summary used to prepare interview questions. For the regulator, one unsupported statement can rule the answer out whatever the percentages say. Supervisors leave the number to the insurer as well. In its August twenty twenty-five opinion on AI governance, the European insurance supervisor, EIOPA, expects insurers to set their own accuracy levels, in proportion to the risk, and it names recall among the metrics. Which rules apply depends on where the client operates, so we agree the pass mark with the client before the run, tied to the use.

### Scene 9

A pass mark judges how a prompt does on a gold set, and it says nothing certain about the answer we're about to send. Before it leaves our hands, a person checks it against the insurer's files, tracing each statement to its page. In the second run, seven statements trace cleanly. The wrong one traces to a page that says otherwise, so we correct it from that page or remove it. The unsupported one traces to nothing, so we remove it or mark it unknown. Whoever checked it then signs by name. For a regulated client we keep the trail: the prompt, the files, the model and its version, and the date, so the answer can be explained later. That extra step is what lets us stand behind the answer.

### Scene 10

Every round of checking costs tokens, so we price it first. This costing example is a separate illustration, ten test questions with no link to the ten verified facts. Say each question costs about zero point two zero four units. With all ten in a pass, that's two point zero four units a pass. Five prompt versions run three times each make fifteen passes, which comes to thirty point six units. Small here, and it grows with every extra question, version or page of prompt. Microsoft Foundry reports token counts with every response, and as of December twenty twenty-six, its evaluations are generally available, with some evaluators still in preview. The labels tell us what to change. Unsupported statements call for tighter sources and permission to say a fact is unknown. Wrong ones call for better context, and facts not found call for a clear statement of what complete means. For the insurer's second run, that points to one decision. The answer doesn't go to a regulator as it stands, the next prompt tightens its sources and lists what complete covers, and we run it three times before we call it better.

---
