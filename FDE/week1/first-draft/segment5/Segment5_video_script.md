# Video script: Segment 5

Week 1, Video 5 (first draft, not approved): what a task for a system that chooses its own steps must state, why such a system needs a goal, the three GCS headings, goals with constraints and sources, selective context, checkable success, a plain versus GCS comparison, and what a prompt cannot guarantee.

Voice notes for TTS:
- A good teacher talking to one person beside them. Calm, unhurried, conversational.
- Numbers are spelled out as spoken. GCS is read as the letters G C S.

Pronunciation map (applied to the spoken text only):
- OpenAI -> Open A I
- GCS -> G C S
- arXiv -> archive
- Foundry -> Foundry
- Anthropic -> Anthropic
- Azure -> Azure
- Gemini -> Jemini
- API -> A P I
- LLM -> L L M
- preprint -> pre print
- preprints -> pre prints

---

## Segment 5: Goal, Context and Success: Prompting Agentic Work
*Source: `Segment5_video.html`*

### Scene 1

A system that chooses its own next step has to settle three things before it acts. If our prompt leaves them open, the system settles them itself. The first is the output decision the work is for, meaning what someone will do with the answer, such as approve or escalate. Naming it tells the system what the work must end in. The second is the context the system may use, meaning which material is allowed and which is out of bounds. Without that boundary, we cannot trace where an answer came from. The third is how we tell the work is done. Without a finish test, the system stops when the text feels finished, and a feeling is easy to mistake for a result. We call these Goal, Context and Success, written GCS. It is the program's own framework and no industry standard. So why does a system that chooses its own steps need them?

### Scene 2

An agent is a system that plans and acts through tools across several steps. Microsoft's Agent Framework workflow guidance says that in its agent patterns the language model decides what happens next. An agent works in a loop. It observes, decides, acts and checks the result against its goal. Without a goal, the check has nothing to compare with. Take one generic case. The agent needs a policy document and cannot find it. It can search again, ask a person, stop and escalate, or answer from general knowledge. The goal says which decision the answer serves, the context rules out general knowledge, and the success test calls an unsupported answer unfinished. These steer the agent to the first three actions and only discourage the fourth. A preprint titled What Prompts Don't Say, third version April twenty twenty six, reports underspecified prompts were about twice as likely to regress across model or prompt changes. A February twenty twenty six preprint found more variance with underspecified classification prompts. Neither tests GCS. So the three statements give the loop something to check against. What does each heading ask a prompt to say?

### Scene 3

We have said that three statements matter. Each heading answers one question that the system would otherwise answer by itself. Goal answers what outcome we want. Context answers what material may be used. Success answers how we will judge the result. Each answer goes into the prompt in writing. Other guides ask for similar things. Google's Gemini API prompt design guide, updated October twenty twenty six, advises making the instruction explicit, giving relevant input, and specifying constraints and format. Anthropic's prompt engineering documentation, which carries no date, lists clear success criteria and ways to test against them as prerequisites for prompt engineering. So each heading matches something guides already ask for. The first heading needs the most care, because a vague goal weakens everything after it. So what makes a goal usable?

### Scene 4

A usable goal comes first, because Context and Success both depend on it. A goal has three parts, and one sentence should carry all of them. The first part is one outcome with a purpose and an audience, for example a short answer for a support lead deciding whether to escalate. The purpose says what the answer is for. The second part is constraints. A constraint says what to avoid, such as legal advice, or an answer longer than five sentences. Constraints keep the answer inside what the client accepts. The third part is the sources and a when unsure rule. Microsoft's advanced prompt engineering guide for Foundry, May twenty twenty six, and Google's Gemini guide both say to tie factual tasks to supplied context and set a clear when unsure policy. Naming the allowed sources gives the model a permitted answer when they hold no answer, which is not found. That beats a guess. So how much context should we add?

### Scene 5

Once the goal and sources are named, we are tempted to add everything that might help. Context needs a test, because each item has to earn its place. The test is one question per item. What decision does this help? If the answer is none, the item stays out. If it helps, it goes in. The reason is cost. Context sits in the window and is billed as input, so each item takes room and money. Cluttered context can also make it harder to use what matters. Picture a pile with a policy section, a glossary, a full email thread, last year's report and a style guide. Only the policy section and the question carry a purpose tag, so only those pass. A longer prompt is therefore no better a prompt. A shorter one is easier to check. How will we check the work when it comes back?

### Scene 6

The last heading decides whether the work can be judged at all. Success criteria are checks on the output that we write before we send the prompt. They differ from the client's acceptance criteria. Acceptance criteria say when the client accepts the delivered system. Success criteria say when one output is good enough to use, and they let us evaluate the output later. A criterion that cannot be checked cannot guide a model or a reviewer. Good ones include the output format and an allowed answer of not found. A weak criterion says be accurate. The rewrite says give one figure, quote its source sentence, and say not found if no passage states it. Each can be ticked on the output. OpenAI's prompt engineering guide, which carries no date, warns that model snapshots can respond differently to the same prompt. Written checks show when an answer shifts. What does all this look like on one task held constant?

### Scene 7

Now the same discipline on an insurer. The client is a mid size general insurer whose chief operating officer says claims are too slow. Everything here is illustrative, and we claim no run. We hold the task and the sources constant. The question is the target time to first contact after a claim is reported. The paperwork is the process notes and the complaint summaries. A target time appears in neither. The plain prompt says: tell me the target time to first contact, using our documents. It leaves open what happens when the target is missing. The system may guess, use general knowledge or stop. The GCS prompt states a goal, one figure with its source passage. Its context is those two documents only. Its success test is the figure and a quote, or not found with the missing document named. So the next action is to report not found. We compared what each prompt specifies, and ran neither. Is anything left to chance once the prompt is this clear?

### Scene 8

Quite a lot is left to chance. A prompt is written guidance, and other things shape a run too. Microsoft's advanced prompt engineering documentation, May twenty twenty six, says a system message influences the model and does not guarantee compliance. So prompt instructions are probabilistic guidance. Explicit policies, tool results, budgets, stop rules and approvals also govern a run. A tool result can change the next step, and a budget can end the run. Take an agent that searches a document store and sends replies. Its permissions are set in code: the store only, and replies behind an approval step. Microsoft's least privilege guidance for AI agents, November twenty twenty six, recommends allowing only the tools and actions needed and verifying authorization downstream on each call. Instructions guide and the application checks access, which is our own synthesis of the two pages. A missing mandatory approval stops the action whatever the prompt says. So what do we decide?

### Scene 9

The decision has three parts. We write the GCS prompt before sending, we check it against its own success criteria, and we decide what the application enforces. Writing first matters because a prompt written afterwards tends to describe the output we already have. Checking matters because a criterion we cannot tick against the prompt cannot be ticked against the answer. For the insurer, the illustrative first contact prompt would be written and checked for its figure, its quote and its not found option. Only then is anything sent. Some vocabulary prepares us for later work. Microsoft Foundry is the current name, and Azure AI Studio and Azure AI Foundry are earlier names. Microsoft's September twenty twenty six overview describes a single Foundry resource with projects. A project holds our work, a deployment is a named model our code can call, and a model call is one request to it. We write and check the prompt, send it that way, and the application enforces the rest.

---
