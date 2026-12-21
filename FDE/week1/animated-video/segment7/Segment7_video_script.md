# Video script: Segment 7

One illustrative answer about the insurer scored statement by statement and fact by fact, a second run compared with care, a pass mark set by risk, a review before sharing, and the cost and the fix the scores point to.

Voice notes for TTS:
- Conversational pace, an experienced Forward Deployed Engineer working a calculation through with a colleague. Let each count and each fraction land before the next one.
- EIOPA is read as letters, E I O P A. The National Association of Insurance Commissioners is said in full and never as an acronym. "Microsoft Foundry" in full. AI is read as letters.
- Numbers in words. Decimals as "zero point two zero four". Dates in spoken form, "August twenty twenty-five", "the first of April twenty twenty-six".

Pronunciation map (applied to the spoken text only):
- EIOPA -> E I O P A

---

## Segment 7: Scoring Answers Against Verified Facts
*Source: `Segment7_video.html`*

### Scene 1

We have one answer the model gave about the insurer's claims process, and a gold set of ten facts that someone who knows that process has checked. Two questions decide whether the answer is any use. How much of what it says is right, and how much of what we needed does it actually say?

### Scene 2

Those two questions have names, so we define them first, along with the pass mark that says how much is enough. Then we score the answer by hand, one statement and one fact at a time. With numbers in hand we set the bar by the risk of the use and check the answer before it leaves us. Last comes what the checking costs and what the scores tell us to change.

### Scene 3

Each question becomes a fraction once we decide what we count and what we divide by. Precision asks how much of what the answer stated is right, so it divides the correct statements by every statement the answer made. Recall asks how much of what we needed the answer delivered, so it divides the same correct statements by every fact in the gold set, which is the list of facts a knowledgeable person has verified. A pass mark is the level of each that the people responsible agree, in advance, is good enough for a stated use. The two measures pull apart. An answer that states one thing, correctly, has perfect precision and almost no recall. An answer that states everything it can think of may score well on recall and badly on precision. The sponsor needs both, because a claims decision can go wrong on a false statement or on a missing one.

### Scene 4

So let's score one answer, and every count in it is illustrative. The gold set holds ten verified facts about the insurer's claims process, and the answer makes eight statements. We take each statement in turn and look for the verified fact it matches. Six statements match a fact and say what the fact says, so they are correct. One statement matches a fact but says the opposite, so it is wrong. One statement matches nothing in the gold set or in the insurer's files, so it is made up. Six plus one plus one gives eight, and every statement has exactly one label. Precision puts the six correct statements over all eight that the answer made, which is seventy-five percent. The wrong statement and the made-up one both sit in the denominator, since the sponsor would have read them too.

### Scene 5

Recall counts from the other side, so now each of the ten verified facts gets a label of its own. Six facts were stated correctly, and they are the same six that made the correct statements. One fact was contradicted by the wrong statement. We count it once, as contradicted, and we count that statement once, as wrong, so a single error never turns into two missing facts. Three facts never appear in the answer at all, so they are not found. Six plus one plus three gives ten. The made-up statement has no fact to its name, which is why it lowers precision and leaves recall untouched. Recall puts the six correct facts over all ten in the gold set, which is sixty percent.

### Scene 6

Seventy-five and sixty percent describe two different failures in the same answer. Precision says that one statement in four cannot be trusted as it stands. Recall says that four in ten of the facts we needed are missing or wrong, so the answer is incomplete however confident it sounds. A preprint from April twenty twenty-six on recall in long-form answers reported that existing evaluation methods mainly check precision, and that the models it tested did substantially better on precision than on recall. That matches what a sponsor hears in practice. Mostly right is a statement about precision, and the facts an answer leaves out can be the ones a claims decision turns on.

### Scene 7

Suppose we revise the prompt and run it again on the same gold set. The new answer makes nine statements: seven correct, one wrong and one made up. On the gold set's side, seven facts were stated correctly, one was contradicted and two were not found. Precision is seven out of nine, about seventy-eight percent, and recall is seven out of ten, which is seventy percent. Both rose, and the wrong statement and the made-up one are both still there. So the gain is one more fact stated correctly, which is a single fact on a single run. Answers vary from run to run, and that variation can hide a real gain or fake one. A prompt can also be tuned until it fits these ten facts and fails on the next ten, and a change that fixes one error can create another. So we repeat each run, keep some facts aside that the prompt was never tuned on, and compare which errors changed.

### Scene 8

Deciding which number counts as good enough has no universal answer, since the level depends on the risk of the use, and the people who carry that risk set it. A description of the insurer's claims process sent to a regulator justifies a far stricter bar than an internal summary used to prepare interview questions. For the first, a single made-up statement may rule the answer out whatever the percentages say. The European insurance supervisor, EIOPA, in an opinion of August twenty twenty-five, takes a risk-based and proportionate approach to AI governance and sets no numeric pass mark. In the United States, the National Association of Insurance Commissioners adopted a model bulletin on insurers' use of AI systems in December twenty twenty-three, and its adoption map of the first of April twenty twenty-six listed twenty-five jurisdictions. Which rules apply depends on where the client operates, so we write the pass mark down with the client before the run, tied to the use.

### Scene 9

Scores tell us how a prompt performs on a gold set, and they say nothing certain about the particular answer we are about to send. So before an output leaves our hands, a person checks it against the insurer's files. We trace each statement to the page that supports it. In the second run's answer, seven statements trace cleanly. The wrong statement traces to a page that says otherwise, so we correct it from that page or remove it, and the made-up statement traces to nothing, so we remove it or mark it unknown. The person who checked then says so by name. For a regulated client we also keep the trail, which is the prompt, the files, the model and its version, and the date, so the answer can be explained later. It adds a step, and the step is what lets us stand behind the answer.

### Scene 10

Every round of checking costs tokens, so we price it before we promise it to the sponsor. Suppose, for illustration, that each question in a pass costs about zero point two zero four units, and a pass asks all ten questions. That is two point zero four units a pass. Trying five versions of the prompt and running each three times makes fifteen passes, which comes to thirty point six units. Small here, and it grows with every extra question, version or page of prompt. Microsoft Foundry reports token counts with every response, and as of December twenty twenty-six its evaluations were generally available, with some evaluators and its cost and monitoring features still in preview. The labels then tell us what to change. Made-up statements call for tighter sources and explicit permission to say a fact is unknown. Wrong ones call for better context, and facts not found call for a clearer statement of what a complete answer holds. For the insurer's second run, that points to one decision. The answer does not go to a regulator as it stands, the next version of the prompt tightens its sources and lists what a complete answer covers, and we run that version three times before we call it better.

---
