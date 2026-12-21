# Video script: Segment 5

Why a vague prompt leaves its decisions to the model, how the person designing the prompt takes them back with goal, context and success, and where the rewritten prompt for the insurer sits in a model call.

Voice notes for TTS:
- Conversational pace, an experienced engineer explaining to a colleague. Plain sentences, no rush; let the rewritten prompt breathe.
- GCS is read as the letters G C S. "Goal, Context and Success" is read in full on first use. Carnegie Mellon University in full. Microsoft Foundry, Azure AI Foundry, OpenAI and Anthropic as spoken.
- Dates in spoken form, "April twenty twenty-six". No figures beyond "about twice as likely".

Pronunciation map (applied to the spoken text only):
- Chroma -> Kroma
- GCS -> G C S

---

## Segment 5: Writing a Prompt That Says What Success Is
*Source: `Segment5_video.html`*

### Scene 1

On this project, we design that prompt, working from what discovery finds in the interviews and reading we do before we build. First, though, it's worth seeing what a model would have to guess.

### Scene 2

We'll define the three headings and who decides them, then see what a model guesses without them. After that we write each one for the insurer, compare the two prompts, judge an answer, and place the prompt in a model call.

### Scene 3

Goal, Context and Success is the pattern we use to write a prompt, and we call it GCS for short. The goal states the result we want, in a sentence the sponsor, the person who asked for the work, would recognise as their own. The context gives the model what it can't know alone: who the answer is for, the facts we've verified, and the material it may use. Success says what a good answer looks like, in terms we can check. All three are decisions, made by whoever designs the prompt. On this project that's us, working from discovery, and the model doesn't choose any of them. Vendor guidance points the same way. OpenAI's and Google's prompting guides ask for clear instructions, relevant context and a stated format. Anthropic's goes further and asks for success criteria, and a way to test them, before anyone refines a prompt.

### Scene 4

Leave those three decisions open, and a model reading that one sentence meets four gaps, filling each one with a guess of its own. It has to guess what slow is measured against: a target, last year, or another insurer. It has to guess which files count, and which pages of them, who reads the answer and in what form, and what to do when the files say nothing. Guesses like these don't hold still. Researchers at Carnegie Mellon University tested this on versions of two model families, in a preprint revised in April twenty twenty-six. Prompts that left requirements unstated were about twice as likely to get worse when the model or the prompt changed, and listing every requirement didn't reliably fix it. For the insurer, a prompt that works today can drift tomorrow, so we choose which requirements to state, and then we test.

### Scene 5

Choosing what to state starts with the context, and each piece is there because something goes wrong without it. We say who the answer is for, because a note for the regulator and a note for a claims handler are different pieces of writing. The facts we've verified and the pages the model may use come next, so it works from the client's own material. Constraints keep it inside the lines: only the supplied text, and an answer kept to a stated length. And we give the model an out, a sentence telling it to answer not found when the pages don't say. Microsoft's Foundry guidance on system messages, updated in December twenty twenty-six, recommends that kind of fallback. It also says instructions like these aren't a complete solution, which is why every answer still gets checked.

### Scene 6

Success is the part of a prompt that is easiest to leave out, and it is the part that makes a prompt testable. A success criterion in a prompt tells the model what to aim for: the form, the length, what each statement must rest on, and what to do with the unknown. For the insurer, one criterion might be that every statement about the claims process cites the supplied text, and that anything the text does not support goes on a separate list, marked unknown. Acceptance criteria are a separate instrument. People set them, usually with the client, they decide whether an answer passes, and they can carry numbers the client has agreed to. So the prompt's criteria steer the model, and acceptance criteria let us judge what it returns.

### Scene 7

With the context and the criteria settled, we can rewrite the insurer's prompt and compare it with the original, heading by heading. The rewrite is illustrative, and it holds no facts about the insurer. The original asks why claims are slow, a question with no answer we could check. Our goal asks for the stages a claim passes through, as the attached files describe them, and where they report delay. For context, the original offers only these claim files. The rewrite names the reader, the chief operating officer, allows only the attached pages, and asks for not found when they don't say. On success, the original is silent. Ours requires every statement to cite its page, puts unsupported statements on a list marked unknown, and keeps the answer to one page. We made each of those choices, and discovery is where they come from. What slow means to the sponsor sharpens the goal, the files the client agrees to share become the context, and the way the sponsor wants findings presented shapes success. Until discovery supplies them, they sit in the prompt as marked placeholders, and the prompt tells the model to leave them alone.

### Scene 8

A fluent, well-formed answer can still miss the point, so we read what comes back the way the client would. We ask three things of it. First, whether it answers the question we agreed, at the level the sponsor needs. Second, whether every statement rests on the attached pages. Third, whether it separates what the files state from what the model inferred. Suppose, for illustration only, that the answer lists four causes of delay, each in confident prose, and the attached pages contain no timing data at all. It also answers a bigger question than the one we asked, naming causes where we asked for stages. That answer is well written, and it fails our criteria, since the model inferred the causes and nothing marks them as such. Reading against the success criteria finds the failure in seconds, and reading for fluency would have passed it.

### Scene 9

On Microsoft's own platform, Microsoft Foundry, a prompt like this one travels inside a model call, and some pages still use its old name, Azure AI Foundry. The call names a deployment, which is a model made available inside a Foundry project, and it carries standing instructions and the user's input as separate parts. The Foundry portal has a playground where we can try a prompt by hand, and we can make the same call from code with Microsoft's Python library for projects. So the rewritten prompt now has somewhere to go. The goal, the rules from the context and the success criteria are standing guidance, so they travel as the instructions, a developer or system message. The question and the attached pages travel as the user's input. OpenAI's guidance gives developer messages priority over user messages, which is why our criteria belong there.

---
