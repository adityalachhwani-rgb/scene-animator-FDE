# Video script: Segment 5

Why a vague prompt leaves its decisions to the model, how goal, context and success take them back, and where the rewritten prompt for the insurer sits in a model call.

Voice notes for TTS:
- Conversational pace, an experienced engineer explaining to a colleague. Plain sentences, no rush; let the rewritten prompt breathe.
- GCS is read as the letters G C S. "Goal, Context and Success" is read in full on first use. Carnegie Mellon University in full. Microsoft Foundry, Azure AI Foundry, OpenAI and Anthropic as spoken.
- Dates in spoken form, "May twenty twenty-five". No figures beyond "about twice as likely".

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma
- GCS -> G C S

---

## Segment 5: Writing a Prompt That Says What Success Is
*Source: `Segment5_video.html`*

### Scene 1

The prompt about slow claims comes straight from the insurer's chief operating officer, typed as an instruction, and it is the one we rewrite. So the first question is a practical one: what would a model have to guess before it could answer it?

### Scene 2

So we remove those guesses in the order a careful engineer would. First we name the three decisions a prompt has to make, and then we see what leaving them open costs us. Next we write each decision for the insurer's prompt, and we finish by judging an answer and placing the prompt in a model call.

### Scene 3

Goal, Context and Success is the pattern we use to write a prompt, and we call it GCS for short. The goal states the result we want, in a sentence the sponsor, the person who asked for the work, would recognise as their own. The context gives the model what it cannot know alone: who the answer is for, the situation, the facts we have verified, and the material it may use. Success says what a good answer looks like, in terms we can check. The pattern is ours, and the advice behind it is widely shared. Microsoft's, OpenAI's and Google's prompting guides all ask for clear instructions, relevant context and a stated format. Anthropic's guidance goes further and asks for success criteria, and a way to test against them, before we refine any prompt.

### Scene 4

A model reading that one sentence meets four gaps, and it fills each one with a guess of its own. It has to guess what slow is measured against: a target, last year, or another insurer. It has to guess which files count, and which pages of them, who reads the answer and in what form, and what to do when the files say nothing. Researchers at Carnegie Mellon University studied exactly this in a preprint posted in May twenty twenty-five and revised in April twenty twenty-six. Testing several versions of two model families, they found that prompts which left requirements unstated were about twice as likely to get worse when the model or the prompt changed. Simply listing every requirement did not reliably fix it. A separate preprint on text classification, first posted in February twenty twenty-six, found that results varied more when prompts left the task underspecified. For the insurer, a prompt that works today can drift tomorrow, so we choose which requirements to state, and then we test.

### Scene 5

Context is where most of the writing lives, and each piece is there because something goes wrong without it. We say who the answer is for, because a note for the regulator and a note for a claims handler are different pieces of writing. We supply the facts we have verified and the pages it may use, so it works from the client's own pages. We state constraints, such as using only the supplied text and keeping the answer to a stated length. And we give the model an out, a sentence telling it to answer not found when the pages do not say. Microsoft's prompt engineering guide recommends that out as a way to help a model avoid false answers. It reduces them and guarantees nothing, which is why every answer still gets checked.

### Scene 6

Success is the part of a prompt that is easiest to leave out, and it is the part that makes a prompt testable. A success criterion in a prompt tells the model what to aim for: the form, the length, what each statement must rest on, and what to do with the unknown. For the insurer, one criterion might be that every statement about the claims process cites the supplied text, and that anything the text does not support goes on a separate list, marked unknown. Acceptance criteria are a separate instrument. People set them, usually with the client, they decide whether an answer passes, and they can carry numbers the client has agreed to. So the prompt's criteria steer the model, and acceptance criteria let us judge what it returns.

### Scene 7

With those pieces in hand, we can rewrite the insurer's prompt and compare it with the one we started from. The rewrite is illustrative, and it holds no facts about the insurer. The goal comes first: list the stages a claim passes through, as the attached files describe them, and say where the files themselves report delay. The context follows: the answer is for the chief operating officer early in the engagement, the model may use only the pages we attach, and it answers not found when they do not say. The success criteria close it: every statement cites its page, unsupported statements go on a list marked unknown, and the answer fits on one page. The rewrite asks a smaller question than the original, and that is deliberate, because it is a question we can check. Each part also has a home in discovery, the interviews and reading we do before we build anything. What slow means to the sponsor sharpens the goal. The files the client agrees to share become the context. How the sponsor wants findings presented shapes success. Until discovery supplies them, they sit in the prompt as marked placeholders, and the prompt tells the model to leave them alone.

### Scene 8

A fluent, well-formed answer can still miss the point, so we read what comes back the way the client would. We ask three things of it. First, whether it answers the question we agreed, at the level the sponsor needs. Second, whether every statement rests on the attached pages. Third, whether it separates what the files state from what the model inferred. Suppose, for illustration only, that the answer lists four causes of delay, each in confident prose, and the attached pages contain no timing data at all. It also answers a bigger question than the one we asked, naming causes where we asked for stages. That answer is well written, and it fails our criteria, since the model inferred the causes and nothing marks them as such. Reading against the success criteria finds the failure in seconds, and reading for fluency would have passed it.

### Scene 9

On Microsoft's own platform, Microsoft Foundry, a prompt like this one travels inside a model call, and some pages still use its old name, Azure AI Foundry. The call names a deployment, which is a model made available inside a Foundry project, and it carries standing instructions and the user's input as separate parts. The Foundry portal has a playground where we can try a prompt by hand, and we can make the same call from code with Microsoft's Python library for projects. So the rewritten prompt now has somewhere to go. The goal, the rules from the context and the success criteria are standing guidance, so they travel as the instructions, a developer or system message. The question and the attached pages travel as the user's input. OpenAI's guidance gives developer messages priority over user messages, which is why our criteria belong there.

---
