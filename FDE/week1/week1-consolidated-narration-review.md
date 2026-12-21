# Week 1 consolidated narration review

Draft for academic review. Dated 18 December 2026. No voiceover, slide, animation or video exists. Narration is in the instructor's voice, in the program's writing style. Runtimes are estimates at 150 words per minute. The sections around the narration are review notes and are not spoken.

## Contents

1. Tokens, Windows and Long Documents (8.4 minutes)
2. Reasoning, Repeatability and Cost (9.1 minutes)
3. Finding the Real Problem Behind a Vague Request (7.9 minutes)
4. From Symptoms to a Testable Hypothesis (8.1 minutes)
5. Writing a Prompt That Says What Success Is (8.1 minutes)
6. Why a Fluent Answer Can Still Be Wrong (8.2 minutes)
7. Scoring Answers Against Verified Facts (9.3 minutes)

## Structure

| # | Title | Area | Outcomes | Scenes | Words | Runtime (minutes) | Hands-on link |
|---|---|---|---|---|---|---|---|
| 1 | Tokens, Windows and Long Documents | A | 1 | 10 | 1266 | 8.4 | Foundry exercise with client documents (concepts only) |
| 2 | Reasoning, Repeatability and Cost | A | 1 | 10 | 1362 | 9.1 | Foundry exercise, repeated runs (concepts only) |
| 3 | Finding the Real Problem Behind a Vague Request | B | 3 | 10 | 1186 | 7.9 | MLS interview (concepts only) |
| 4 | From Symptoms to a Testable Hypothesis | B | 3 | 10 | 1209 | 8.1 | MLS Discovery Brief (concepts only) |
| 5 | Writing a Prompt That Says What Success Is | C | 2, 3 | 10 | 1219 | 8.1 | Foundry and Python prompt exercises; MLS (concepts only) |
| 6 | Why a Fluent Answer Can Still Be Wrong | D | 4 | 10 | 1234 | 8.2 | Python gold-set exercise (concepts only) |
| 7 | Scoring Answers Against Verified Facts | D | 4 | 12 | 1389 | 9.3 | Python scoring; MLS (concepts only) |

Total: 8865 words, 59.1 minutes. Profile limits: ten minutes advised, twelve hard stop. Each plan's section 12 explains its length.


---

## Video 1 (Tokens, Windows and Long Documents)

Outcomes: 1. Estimated runtime 8.4 minutes (1266 words, 10 scenes).

### Objectives

- Define token, context window and maximum output, and explain why limits and charges are counted in tokens (outcome 1, part: how models behave).
- Work out whether a prompt and its answer fit a stated window, using stated numbers (outcome 1).
- Describe how accuracy can change with input length and with the position of a fact, and why a client's own files must be tested (outcome 1: long context, cost and lost details).
- Say when documents placed in a prompt work and when they break (outcome 1: documents in the prompt).

### Scenes

#### Scene 1: Tokens, Windows and Long Documents (`cover`)

**Visual plan.** Cover with the segment title and a three-question line.

**On screen, phase by phase.** 1. The title and the line: A client wants a model to read its paperwork.; 2. Three short questions appear one at a time: what goes in, how much fits, how well it is held.

**Narration (about 46 seconds).**

The insurer's chief operating officer says claims are too slow, and sooner or later somebody on the project will want to hand a language model the insurer's own paperwork and ask what is going on. That request hides three questions. What does the model actually receive when we give it text? How much text can it take in at once? And does it hold on to every part of that text with the same care? Our answers decide whether we can trust what comes back, and they decide it before we write a single instruction. So we start with what goes in, how much fits, and what happens to the middle of a long prompt.

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Three agenda items, each naming its terms.

**On screen, phase by phase.** 1. In this segment we will: define token, context window and maximum output; test how long prompts lose detail; decide when documents belong in a prompt.

**Narration (about 41 seconds).**

That wish to feed the model everything the client has raises questions in a particular order. First we need words for what goes in and what comes out, because every limit and every bill is counted in them. Then we ask how well a model keeps hold of a long prompt, since fitting and understanding turn out to be different things. Only then can we judge when putting documents straight into a prompt is a sound choice for a client, and when it quietly goes wrong. By the end we can say, with reasons, whether a pile of paperwork belongs in a prompt.

**Sources.** none

#### Scene 3: What this module builds (`bullets`)

**Visual plan.** Four bullets, one per learning outcome, revealed in order.

**On screen, phase by phase.** 1. By the end of this module we will be able to: explain how models behave; find the real problem behind a client request; write a prompt that says what success is; check what a model returns before anyone relies on it.

**Narration (about 34 seconds).**

Everything in this module serves four abilities, and each one builds on the one before it. We begin with how a model behaves, because that sets what a prompt can reasonably ask for. Then we learn to find out what the client really needs, to write a prompt that carries it, and to check what the model returns before anyone relies on it. Taken together that is the route from a vague request to an answer we can defend, and it starts with the model itself.

**Sources.** none

#### Scene 4: Three words for what a model takes in (`three_column`)

**Visual plan.** Three peer terms revealed one at a time; a small sentence is split into token pieces under the first.

**On screen, phase by phase.** 1. Token: a piece of text, a word, a fragment or a mark.; 2. Context window: all the tokens the model can process in one request, question and answer together.; 3. Maximum output: an upper limit on the answer, never a promise of that length.

**Narration (about 57 seconds).**

A model never sees words the way we do. It receives tokens, which are pieces of text: sometimes a whole word, sometimes a fragment of one, sometimes a single mark of punctuation. We rarely see the split, yet limits and charges are all counted in tokens, and every response from the model reports how many it used. The context window is the total number of tokens the model can process in one request, and the question and the answer both draw on it. The maximum output is a separate cap on how long the answer may be, and Microsoft's documentation adds that it is an upper limit and carries no promise of a response that long. Two pages with the same word count can differ in token count, so we count tokens, and never pages, when a client asks whether something fits.

**Sources.** S1, S2

#### Scene 5: A token budget for one request (`artifact`)

**Visual plan.** A horizontal bar for the window with three segments (instructions, paperwork, answer room) and the spare remainder; labelled hypothetical.

**On screen, phase by phase.** 1. Published context windows range from about one hundred twenty-eight thousand to just over one million tokens, and output caps from about sixteen thousand to one hundred twenty-eight thousand (November 2026).; 2. Illustrative window of one hundred thousand tokens.; 3. Instructions two thousand plus paperwork sixty thousand gives input sixty-two thousand; answer room ten thousand; total seventy-two thousand; spare twenty-eight thousand.

**Narration (about 60 seconds).**

Microsoft publishes these limits for each model it sells directly, and as of November twenty twenty-six they differ widely. Context windows range from about one hundred twenty-eight thousand tokens to just over one million, and the cap on output runs from about sixteen thousand to one hundred twenty-eight thousand, depending on the model and the deployment type. The same page warns that the input and output allowances cannot always be used together. So we budget with our own numbers. Suppose, for illustration only, that a deployment has a window of one hundred thousand tokens. Our instructions take two thousand, and the client's paperwork takes sixty thousand, so the input is sixty-two thousand. We want room for an answer of ten thousand, which brings the total to seventy-two thousand and leaves twenty-eight thousand spare. That arithmetic takes a minute, and it stops us promising a client something the deployment cannot do.

**Sources.** S1

#### Scene 6: Where a fact sits matters (`artifact`)

**Visual plan.** A schematic U-shaped curve, labelled as a schematic of the reported pattern, with the position axis from start to end of the input.

**On screen, phase by phase.** 1. A curve of accuracy against the position of the relevant passage, high at the start and the end, lower in the middle (schematic, not data).; 2. Caption: Findings reported in 2024 for the models tested then.

**Narration (about 52 seconds).**

Fitting inside the window and being used well inside it are different things. In twenty twenty-four, researchers writing in the Transactions of the Association for Computational Linguistics tested models on questions where the answer sat in different places in a long input. Accuracy was highest when the relevant passage came at the start or the end of the input, and it fell when the passage sat in the middle. A client's paperwork has no reason to put the important clause at either end. So when someone says a model can read a whole file, we hear a claim about capacity, and we have no claim yet about attention. The only way to learn that is to test the model on our own material, with the key facts placed in the middle.

**Sources.** S8

#### Scene 7: Three studies, one narrow lesson (`numbered_list`)

**Visual plan.** A numbered list of the two studies and the lesson, with the takeaway tile last.

**On screen, phase by phase.** 1. Chroma, July 2025: eighteen models; reliability fell as input grew longer.; 2. Preprint, May 2026: nine models; one older model lost eighty-eight points at sixty-four thousand tokens; its newer relative lost thirty-two.; 3. Takeaway: the effect depends on the model and on the surrounding text.

**Narration (about 62 seconds).**

Position is one effect, and length is another. In July twenty twenty-five the company Chroma published tests of eighteen models and found that performance became less reliable as the input grew longer, even when the task stayed the same. A research paper from May twenty twenty-six, posted as a preprint and so not yet peer reviewed, tested nine models on school-level maths and science questions. When the question moved from the end of the prompt to the middle, one older model lost eighty-eight points at sixty-four thousand tokens, and a newer model from the same family lost thirty-two. Three of four newer models stayed within six points, yet a different kind of filler brought middle-position losses back for all four. The lesson is narrow and useful: newer models improve, the effect depends on the model and on what surrounds the question, and none of these results tells us how our model behaves on the client's files.

**Sources.** S9, S10

#### Scene 8: When documents in a prompt work (`numbered_list`)

**Visual plan.** Four numbered conditions revealed in order, ending on a takeaway tile.

**On screen, phase by phase.** 1. The text fits with room to spare.; 2. The text is readable and the files agree.; 3. The question can be answered from what we supply.; 4. Takeaway: give the model the pages that bear on one question at a time.

**Narration (about 53 seconds).**

Putting documents straight into a prompt is a sound design when a few conditions hold. The text has to fit with room to spare, as our arithmetic showed. It has to be readable text, so the model receives words and no jumble from a poor scan. The files should agree with one another, so there is one answer to find. And the question has to be answerable from what we supply. Microsoft's prompt engineering guidance recommends grounding data whenever answers must be reliable, and says that the closer the supplied material sits to the final answer, the less room there is for error. For the insurer, that points us toward a focused set of pages that bear on one question at a time, and away from handing over everything in the building.

**Sources.** S19

#### Scene 9: Four ways a long file fails (`grid_2x2`)

**Visual plan.** Four peer cells; the conflict cell carries a caution marker; a note names the privacy statement and its date.

**On screen, phase by phase.** 1. Too long: the paperwork does not fit.; 2. Conflicting versions: two dated versions of the same guidance.; 3. Poor scans: noise reaches the model.; 4. Confidential and costly: who sees it, and what every call costs.

**Narration (about 57 seconds).**

Each of those conditions has a way of failing. A file too long to fit forces a different design, one that selects the relevant passages before the model sees anything. Two versions of the same guidance, dated differently, can lead the model to quote either without telling us, so conflicts between files are a risk we look for. Poor scans and tangled formatting reach the model as noise. Confidential material raises the question of who can see what we send, and Microsoft's data privacy page for models it sells directly says that prompts and completions are not available to other customers or to model providers, and are not used to train foundation models without the client's permission. Cost and waiting time grow with every token on every call, so a prompt stuffed with paperwork is slow and dear each time it runs.

**Sources.** S5, S1

#### Scene 10: What we established (`summary`)

**Visual plan.** Three summary sentences revealed in order.

**On screen, phase by phase.** 1. A model reads tokens, and the window holds our question and its answer together.; 2. Accuracy can change with length and position, so we test on the client's own paperwork.; 3. Documents in a prompt work when they fit, read cleanly, agree and answer the question.

**Narration (about 44 seconds).**

A model reads tokens, and the window it works in holds both our question and its answer, which is why we count tokens and keep room for the reply. Fitting is the lesser question. Accuracy can change with length and with where a fact sits, and the size of the effect depends on the model, so we test on the client's own paperwork. Documents in a prompt work when they fit, read cleanly, agree and answer the question, and they break when any one of those fails. Models that think before they answer change the cost and the predictability of every call, and that is where we go next.

**Sources.** none

### Worked examples

Token budget (hypothetical window). Window 100,000 tokens (illustrative). Instructions 2,000 plus client paperwork 60,000 gives input 62,000. Answer room 10,000. Total 62,000 + 10,000 = 72,000. Spare 100,000 - 72,000 = 28,000. Check: 2,000 + 60,000 = 62,000; 62,000 + 10,000 = 72,000; 100,000 - 72,000 = 28,000. Lands on the budget scene. The same window and input are reused in the next video with reasoning added, so the example stays understandable from start to finish.

### Key takeaways

A model reads tokens, and limits and charges are counted in tokens. The window holds the question and the answer together, so room for the answer is reserved first. Fitting is a lesser question than using well: accuracy can change with length and with position, and the size of the effect depends on the model. Documents in a prompt work when they fit, read cleanly, agree and answer the question.

### Citations

- S1: Foundry Models sold directly by Azure (limits table), Microsoft Learn. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure. Published 21 September 2026; updated 24 November 2026.
- S2: Reasoning models in Microsoft Foundry, Microsoft Learn. https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning. Published 15 December 2026; updated 15 December 2026.
- S5: Data, privacy and security for models sold directly by Azure, Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy. Published 18 May 2026; updated 5 June 2026.
- S8: Lost in the Middle: How Language Models Use Long Contexts (Liu et al.), Transactions of the Association for Computational Linguistics, vol. 12 (arXiv 2307.03172). https://arxiv.org/abs/2307.03172. Published July 2023 (preprint); 2024 (journal); updated 2024.
- S9: Context Rot: How Increasing Input Tokens Impacts LLM Performance, Chroma (research report). https://www.trychroma.com/research/context-rot. Published 14 July 2025; updated not recorded.
- S10: Positional Failures in Long-Context LLMs: A Blind Spot in Reasoning Benchmarks, arXiv 2605.23170 (preprint). https://arxiv.org/abs/2605.23170. Published 22 May 2026; updated v1.
- S19: Prompt engineering techniques, Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering. Published 13 May 2026; updated 13 May 2026.

### Review flags

MONITOR: Published limits (S1, updated 24 November 2026) change with each model release: re-check on the recording date. S5 was last updated before the six-month product window (5 June 2026): re-check that the privacy statement is unchanged. S10 is a preprint that has not been peer reviewed: the narration says so.

Pronunciation: Foundry is read as spoken. Microsoft Foundry is read in full. Chroma is read KROH-muh. Transactions of the Association for Computational Linguistics is read in full.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Video 2 (Reasoning, Repeatability and Cost)

Outcomes: 1. Estimated runtime 9.1 minutes (1362 words, 10 scenes).

### Objectives

- Explain what reasoning tokens and reasoning effort are, how they are billed, and why they use window space (outcome 1: reasoning vs non-reasoning vs hybrid models).
- Explain why outputs vary between runs, what temperature, a seed and a deployment can and cannot promise, and how to judge a prompt by repeated runs (outcome 1: non-determinism).
- Estimate the token cost of a task from stated rates, including thinking tokens and repeated runs (outcome 1: token cost of a task).
- Say when a single well-written prompt is a reasonable starting design and which signals point to more (outcome 1: identify the business problems where goal-oriented prompting is enough).

### Scenes

#### Scene 1: Reasoning, Repeatability and Cost (`cover`)

**Visual plan.** Cover with the segment title and three question lines.

**On screen, phase by phase.** 1. The title and the line: A sponsor asks three questions about the prototype.; 2. Three short questions appear: the same answer every time, a smarter setting, the cost.

**Narration (about 49 seconds).**

A client asks whether the model gives the same answer every time, whether a smarter setting would give better answers, and what all of it will cost. Those are three of the first questions a sponsor asks once a prototype exists, and an engineer who answers from habit tends to promise too much. Some models think before they answer, and that thinking is billed. Answers vary from run to run even when we ask the same thing. And a cost per call tells us little until we know how many calls a real piece of work needs. We take these in that order, and then ask the question beneath them all: is a well-written prompt enough for the problem in front of us?

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Four agenda items, each naming its object.

**On screen, phase by phase.** 1. In this segment we will: define reasoning tokens and reasoning effort; explain why answers vary; work out the cost of a task from token counts; decide when a single prompt is enough.

**Narration (about 38 seconds).**

The earlier arithmetic left a gap, because it counted the question and the answer and ignored any thinking the model does in between. So we begin with models that think, since their hidden work changes the budget and the bill. From there we ask why the same request can return different answers, because that decides how we test anything. With both in hand we can price a task honestly, including the cost of running it many times. We finish by asking whether all this machinery is needed, or whether one good prompt already does the job.

**Sources.** none

#### Scene 3: Three words for a model that thinks (`three_column`)

**Visual plan.** Three peer terms revealed one at a time.

**On screen, phase by phase.** 1. Reasoning model: a model that works through a problem before it replies.; 2. Reasoning tokens: the working, billed as output and held in the window.; 3. Reasoning effort: a setting for how much working to do.

**Narration (about 55 seconds).**

Some models work through a problem before they answer. Microsoft calls them reasoning models, and the working happens in reasoning tokens that the model generates before it writes the visible reply. Those tokens never appear in the message we receive, yet Microsoft's documentation says they are billed as output tokens and they occupy space in the context window. A setting called reasoning effort tells the model how much of that working to do. The documented values run from none through low, medium and high up to extra high and a maximum, although which values a given model accepts differs. Back in our token budget, a model that thinks needs more than ten thousand tokens of room for its answer, and Microsoft's guidance suggests reserving at least twenty-five thousand tokens for reasoning and output when we start out.

**Sources.** S2

#### Scene 4: Answering directly or thinking first (`two_card`)

**Visual plan.** Two contrasting cards, then a caption on the vendor term.

**On screen, phase by phase.** 1. A model that answers directly: usually quicker, with a cost that follows the words we read.; 2. A model that thinks first: extra tokens and time that vary by request.; 3. Note: hybrid reasoning is one vendor's term; Microsoft documents effort settings.

**Narration (about 55 seconds).**

A model that answers directly usually responds quickly, and its cost follows the words we read. A model that thinks first spends extra tokens and extra time before it writes anything, and the amount can vary from one request to the next, so both the bill and the waiting time become harder to predict. Whether the extra thinking improves the answer on our task is something we measure, because more reasoning is a cost with no guarantee of a gain. You may hear the phrase hybrid reasoning model. Anthropic introduced it in February twenty twenty-five for a model that can answer straight away or think for longer, as the user chooses. It is one vendor's term, and Microsoft's documentation describes reasoning effort settings without using it, so with a client we name the setting we actually chose.

**Sources.** S2, S14

#### Scene 5: The same prompt, a thousand times (`stat_hero`)

**Visual plan.** One large number with its caption, then a caption on the Microsoft statement.

**On screen, phase by phase.** 1. Eighty different completions from one thousand runs of one prompt at temperature zero, on an open model (September 2025).; 2. Note: Microsoft says determinism is not guaranteed, even with a seed.

**Narration (about 61 seconds).**

A model writes the likeliest next piece of text, one token after another, and small differences in how that happens can send the answer down a different path. A setting called temperature controls how adventurous the choice is, and turning it to zero reduces the variation without removing it. In September twenty twenty-five, Horace He, writing at Thinking Machines Lab, sent the same prompt to an open model one thousand times at temperature zero and received eighty different completions. He traced the variation to how requests are batched together on the server. That was an open model, so it shows what can happen without telling us what our own deployment does. Microsoft's documentation says determinism is not guaranteed even with a seed, and describes the seed as a best effort. Which settings a model accepts at all differs by model, so we read the page for the deployment in front of us.

**Sources.** S11, S3, S2

#### Scene 6: Judging a prompt by repeated runs (`stat_hero`)

**Visual plan.** One large figure, four of five, with a small row of five marks (four matching, one different), labelled illustrative.

**On screen, phase by phase.** 1. Four of five runs gave the same date (illustrative).; 2. Agreement is eighty percent: four divided by five.; 3. Record the model, version, settings and date of every run.

**Narration (about 54 seconds).**

Because answers vary, one run proves little in either direction. Suppose, for illustration only, we ask the same question about a complaint letter five times: on what date was the complaint received? Four answers give the same date and one gives a different one. Agreement is four out of five, which is eighty percent. That number tells us more than any single answer, and it gives us something to compare after we change the prompt. We write down the model, the version, the settings and the date of each run, because a different version on a different day is a different experiment. And we never tell a client that the answers will be identical every time. We tell them how often they agreed in our tests, and what a person checks before anything is relied on.

**Sources.** none

#### Scene 7: The cost of one call (`artifact`)

**Visual plan.** A short worked sum drawn as three lines, labelled illustrative rates, with the formula above it.

**On screen, phase by phase.** 1. Cost equals input tokens times the input rate, plus output tokens times the output rate.; 2. Illustrative rates: two cost units per million input tokens, eight per million output tokens.; 3. Input 62,000 tokens gives 0.124 units; output 3,000 tokens gives 0.024; the call costs 0.148 units.

**Narration (about 63 seconds).**

Every call costs exactly what its tokens cost, which is input tokens times the input rate plus output tokens times the output rate. Rates differ by model and by deployment type, and prices change, so we check the current price list on the day we quote and never carry a number in our heads. To show the arithmetic without a price, suppose, for illustration only, that input costs two cost units per million tokens and output costs eight. Take the earlier request with sixty-two thousand input tokens and a visible answer of three thousand. Input is sixty-two thousand times two, divided by a million, which is zero point one two four units. Output is three thousand times eight, divided by a million, which is zero point zero two four. The call costs zero point one four eight units. Output tokens cost more per token than input tokens in this example, and that matters in the next step.

**Sources.** S6

#### Scene 8: Thinking and repetition multiply the cost (`two_number`)

**Visual plan.** Two numbers, before and after, then a third line for twenty-five runs and the window check; all labelled illustrative.

**On screen, phase by phase.** 1. Before: 0.148 units without thinking.; 2. After: 0.204 units with seven thousand reasoning tokens, about thirty-eight percent more.; 3. Twenty-five runs cost 5.1 units; sixty-two thousand plus twenty-five thousand reserved is eighty-seven thousand, which fits with thirteen thousand to spare.

**Narration (about 59 seconds).**

Suppose the model now spends seven thousand reasoning tokens on that same request, and the visible answer is still three thousand. Those reasoning tokens are billed as output, so the output is ten thousand tokens: ten thousand times eight, divided by a million, is zero point zero eight units. Add the unchanged input cost of zero point one two four, and the call costs zero point two zero four units, about thirty-eight percent more than before for an answer that looks the same length. Then comes repetition. Testing a prompt means running it many times, so twenty-five runs cost twenty-five times zero point two zero four, which is five point one units. The window still has to hold it: sixty-two thousand input tokens plus twenty-five thousand reserved for thinking and answer makes eighty-seven thousand, which fits our window of one hundred thousand with thirteen thousand to spare.

**Sources.** S2

#### Scene 9: When one prompt may be enough (`two_card`)

**Visual plan.** Two cards of signals; a takeaway tile closes the scene.

**On screen, phase by phase.** 1. Signs a prompt may be enough: text in and text out, one step, a person reviews, a reviewable volume.; 2. Signs we need more: live data, actions across systems, volume beyond review.; 3. Takeaway: start simple and add complexity when the problem demands it.

**Narration (about 64 seconds).**

Before we build anything bigger than a prompt, we ask whether a well-written prompt already does the job. Anthropic's engineering guidance on building AI systems recommends finding the simplest solution possible and increasing complexity only when needed, and says that for many applications a single model call, with retrieval and examples, is usually enough. Signs that a prompt may be enough are that text goes in and text comes out, that one step does the work, that a person reviews the result, and that the volume is one a person could review. Signs that we need more are an answer that depends on live data no prompt can hold, work that needs actions across several systems, or a volume far beyond what any reviewer could check. Those are signals to weigh, and a problem need not show all of them. For the insurer we cannot say yet, because we do not know what is slow, and discovery comes first.

**Sources.** S32

#### Scene 10: What we established (`summary`)

**Visual plan.** Four summary sentences revealed in order.

**On screen, phase by phase.** 1. Models that think spend hidden tokens, billed as output, that take window space.; 2. Answers vary, so we judge a prompt by repeated runs and an agreement rate.; 3. A task costs its tokens times the rates, multiplied by every run.; 4. A single prompt is where we start; more is added when the problem demands it.

**Narration (about 47 seconds).**

Models that think spend hidden tokens that are billed as output and take space in the window, so we reserve room for them and expect the bill and the waiting time to vary. Answers vary from run to run, and temperature zero or a seed reduces the variation without removing it, so we judge a prompt by repeated runs and say how often the answers agreed. A task's cost is its tokens times the rates, multiplied by every run we make. And a single well-written prompt is where we start, with more machinery added when the problem demands it. Finding out what the problem actually is comes before any of that, and that is where we go next.

**Sources.** none

### Worked examples

Cost of one call (hypothetical rates: input 2 cost units and output 8 cost units per million tokens; illustrative only). Input 62,000 tokens: 62,000 x 2 / 1,000,000 = 0.124. Visible answer 3,000 tokens: 3,000 x 8 / 1,000,000 = 0.024. Call cost 0.124 + 0.024 = 0.148. With 7,000 reasoning tokens billed as output, output is 3,000 + 7,000 = 10,000 tokens: 10,000 x 8 / 1,000,000 = 0.080. Call cost 0.124 + 0.080 = 0.204. Increase 0.204 / 0.148 = 1.378, about 38 percent. Twenty-five runs: 25 x 0.204 = 5.1 units. Window check with a 25,000 token reserve for thinking and answer: 62,000 + 25,000 = 87,000; 100,000 - 87,000 = 13,000 spare. Agreement example (illustrative): 4 of 5 runs agree, 4 / 5 = 80 percent. All figures were recomputed by script during validation.

### Key takeaways

Models that think spend hidden tokens that are billed as output and occupy the window. Outputs vary between runs and no setting guarantees identical answers, so a prompt is judged by repeated runs. The cost of a task is its tokens times the rates, multiplied by every run. A single well-written prompt is a reasonable starting design, and the signals that point beyond it are weighed, never ticked off.

### Citations

- S1: Foundry Models sold directly by Azure (limits table), Microsoft Learn. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure. Published 21 September 2026; updated 24 November 2026.
- S2: Reasoning models in Microsoft Foundry, Microsoft Learn. https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning. Published 15 December 2026; updated 15 December 2026.
- S3: Reproducible output in Azure OpenAI and Foundry, Microsoft Learn. https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output. Published 26 November 2025; updated 5 June 2026 (page footer 27 February 2026).
- S6: Pricing details for Foundry Models from Microsoft, Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/ai-foundry-models/microsoft/. Published not dated; updated not dated.
- S11: Defeating Nondeterminism in LLM Inference (Horace He), Thinking Machines Lab. https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/. Published September 2025; updated not recorded.
- S14: Claude 3.7 Sonnet and Claude Code (announcement of a hybrid reasoning model), Anthropic. https://www.anthropic.com/news/claude-3-7-sonnet. Published 24 February 2025; updated not recorded.
- S32: Building effective AI agents, Anthropic (engineering). https://www.anthropic.com/engineering/building-effective-agents. Published 19 December 2024; updated not recorded.

### Review flags

MONITOR: Reasoning effort values, defaults and supported settings change by model (S2 updated 15 December 2026): re-check on the recording date. S3 was last updated before the six-month product window (5 June 2026) and carries a footer date of 27 February 2026: the claim used (determinism is not guaranteed; a seed is best effort) is stable but the page needs a re-check. No price is used: the pricing page showed no usable prices on 18 December 2026.

Pronunciation: Thinking Machines Lab is read in full. Horace He is read as spoken, with his affiliation. Anthropic is read as spoken. The word hybrid is read as spoken.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Video 3 (Finding the Real Problem Behind a Vague Request)

Outcomes: 3. Estimated runtime 7.9 minutes (1186 words, 10 scenes).

### Objectives

- Define discovery, stakeholder and executive sponsor, and say what each means in an engagement (outcome 3).
- List what a vague client request leaves open, as questions and never as invented answers (outcome 3: vague client briefs).
- Separate the result a stakeholder wants from the method already proposed, and record expectations in the stakeholder's own words (outcome 3).
- Plan an executive sponsor interview and write open, probing, quantifying and confirming questions for it (outcome 3: the executive sponsor interview; discovery question types).

### Scenes

#### Scene 1: Finding the Real Problem Behind a Vague Request (`cover`)

**Visual plan.** Cover with the segment title and the four statements of the insurer's request.

**On screen, phase by phase.** 1. The title and the line: A request with no numbers, no process and no owner.; 2. The four statements of the request appear one at a time.

**Narration (about 38 seconds).**

A mid-size general insurer's chief operating officer tells us claims are too slow. Complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. There are no numbers in the request, no description of the process, and no name against the problem. It is the first day, and the temptation is to open a notebook and start building. Before anyone builds anything, we have to find out what is really causing the delay, and the first step is to see how little the request actually tells us.

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Four agenda items, each naming its object.

**On screen, phase by phase.** 1. In this segment we will: define discovery, stakeholder and executive sponsor; list what a vague request leaves open; separate the result a client wants from the method it proposes; plan a sponsor interview and write four kinds of question.

**Narration (about 37 seconds).**

That first day raises a handful of questions, and the order matters. We need three words from client work that every later scene uses, because a team that means different things by sponsor or discovery ends up arguing about the wrong thing. Then we look at what the insurer's request leaves open and why requests arrive that way. After that we separate what the client wants to happen from the tool it has already chosen. Finally we plan the conversation that fills the gaps, and write the questions we would ask in it.

**Sources.** none

#### Scene 3: Three words from client work (`three_column`)

**Visual plan.** Three peer terms revealed one at a time.

**On screen, phase by phase.** 1. Discovery: finding out what problem a client really has before anyone proposes a solution.; 2. Stakeholder: anyone affected by the problem or by what we build.; 3. Executive sponsor: the stakeholder who owns the outcome and usually funds the work.

**Narration (about 51 seconds).**

Discovery is the work of finding out what problem a client really has before anyone proposes a solution, and it comes first. A stakeholder is anyone who is affected by the problem or by what we build, which here includes the chief operating officer, the board, the regulator, the people who handle claims and the people who make them. The executive sponsor is the stakeholder who owns the outcome and usually funds the work, and in this case the chief operating officer is the closest we have to one. We say closest because the request names no owner, and finding out who truly owns the problem is part of discovery. These words differ a little between organisations, so early on we confirm what each person means by them.

**Sources.** none

#### Scene 4: What the request leaves open (`artifact`)

**Visual plan.** Four statements each linked to an open question; unknowns shown as empty fields, never filled.

**On screen, phase by phase.** 1. The request says four things: claims are too slow, complaints are rising, the regulator is asking, the board wants an AI solution this quarter.; 2. Each statement is followed by the question it leaves open: slow compared with what, which complaints, what was asked, is AI the answer.; 3. Takeaway: gaps are written as questions and answered by evidence.

**Narration (about 41 seconds).**

The request contains four statements, and each one leaves open the question a careful engineer asks first. Too slow compared with what, and for which claims? Which part of the journey from first notice to final decision is slow, and who can see it? Are the complaints about delay, or about something else? What exactly has the regulator asked? And is an AI solution the answer, or only the first idea someone had? We write these down as open questions. We do not answer them from imagination, because any number or cause we supplied now would be ours and no one else's.

**Sources.** none

#### Scene 5: Why a confident request is a starting point (`stat_hero`)

**Visual plan.** One large number with its caption and a caveat note.

**On screen, phase by phase.** 1. Sixty-five experienced data scientists and engineers interviewed (RAND, August 2024).; 2. First root cause listed: business leaders misunderstand or miscommunicate the problem the AI should solve.; 3. Note: practitioner interviews describe experience; they do not measure how often projects fail.

**Narration (about 55 seconds).**

Vague requests are the normal way work arrives, and the cost of leaving them vague has been studied. In August twenty twenty-four, RAND Corporation published interviews with sixty-five experienced data scientists and engineers, each with at least five years in AI and machine learning, about why AI projects fail. The first root cause they listed was business leaders misunderstanding or miscommunicating the problem the AI is meant to solve, which can leave a model optimised for the wrong thing or a poor fit for the real workflow. That finding comes from interviews with practitioners, so it reports what they experienced, and the frequency of failure lies outside what it measured. For us it settles one point: a confident request is still a starting point, and the first job is to understand the problem it is trying to describe.

**Sources.** S15

#### Scene 6: The result wanted and the method proposed (`two_card`)

**Visual plan.** Two cards: the method already named, and the results different stakeholders may want, each tagged heard or guessed.

**On screen, phase by phase.** 1. The board's sentence names a method, an AI solution, and a deadline, the quarter.; 2. Results differ by stakeholder, for instance faster settlement, evidence of proper complaint handling, less rework.; 3. Each expectation is written in the stakeholder's own words, marked heard or guessed.

**Narration (about 52 seconds).**

Stakeholders carry expectations that differ from each other and from what is achievable. The board wants an AI solution within the quarter, and that sentence names a method and a deadline while saying nothing about the result. So we ask what would have to be true for each stakeholder to call this a success. For instance, the chief operating officer may want claims settled faster, the regulator may want evidence that complaints are handled properly, and the people who handle claims may want less rework. Those are three different results, and one tool may serve one of them well and the others badly. We write each expectation down in the stakeholder's own words, with their name, and we mark which ones we heard directly and which ones we are guessing.

**Sources.** none

#### Scene 7: Preparing the sponsor interview (`flow`)

**Visual plan.** Four steps in a line with a loop from write-up back to the next interview.

**On screen, phase by phase.** 1. Prepare: read what is public and list what we most need to learn.; 2. Ask: agree the time, say what we will do with what we hear.; 3. Listen: note loaded words and the names of people who can show us the process.; 4. Write up: within the day, facts, opinions and guesses marked apart, sent back to the sponsor to correct.

**Narration (about 51 seconds).**

The executive sponsor interview is our first and most valuable conversation, and it needs preparation. We read what is public about the insurer, so we do not spend the sponsor's time on basics. We list what we most need to learn: the process, the measures, the owner, what has been tried, and what a good outcome would look like. We agree how long we have and say what we will do with what we hear. During the conversation we listen for the words that carry unexamined weight, like slow, and for the names of the people who can show us the process. Afterwards, within the day, we write up what we heard, marking facts, opinions and guesses separately, and we send the sponsor a short summary to correct.

**Sources.** none

#### Scene 8: Four kinds of question (`grid_2x2`)

**Visual plan.** Four peer cells revealed one at a time, each with a one-line job.

**On screen, phase by phase.** 1. Open: invites a story.; 2. Probing: follows what was just said, one level deeper.; 3. Quantifying: turns a word into a number.; 4. Confirming: says back what we understood and asks if it is right.

**Narration (about 49 seconds).**

Four kinds of question carry most of an interview. An open question invites a story, such as walking us through what happens when a claim arrives. A probing question follows something just said and goes one level deeper, such as asking which claims are slow when we have heard that claims are slow. A quantifying question turns a word into a number: how many, how long, how often. And a confirming question says back what we understood and asks whether it is right, which catches our misreadings while the person is still in the room. These four are a working set. Each has a job, so we can choose the right one at each moment instead of asking whatever comes to mind.

**Sources.** none

#### Scene 9: The four questions for the insurer (`artifact`)

**Visual plan.** Four questions drawn as speech lines, each tagged with its kind; no answers shown.

**On screen, phase by phase.** 1. Open: Walk us through what happens from the moment a claim arrives to the moment the policyholder hears back.; 2. Probing: You said claims are too slow. Which claims, and slow compared with what?; 3. Quantifying: How many claims arrived last month, and how long did a typical one take from start to finish?; 4. Confirming: We have been told claims are slow and have not yet seen a measure of how slow. Is that fair?

**Narration (about 54 seconds).**

For the insurer, the four kinds might sound like this. An open question: walk us through what happens from the moment a claim arrives to the moment the policyholder hears back. A probing question: you said claims are too slow, which claims, and slow compared with what? A quantifying question: how many claims arrived last month, and how long did a typical one take from start to finish? A confirming question: we have been told claims are slow and have not yet seen a measure of how slow, so is that fair? Every one of those asks for information and assumes none. We have not decided that the delay sits in the handling, or the paperwork, or the approvals. That is the point of asking, and it is why these questions come before any prompt.

**Sources.** none

#### Scene 10: What we established (`summary`)

**Visual plan.** Three summary sentences revealed in order.

**On screen, phase by phase.** 1. A vague request is the normal start, and discovery turns it into a problem we understand.; 2. Gaps are written as questions, and the result wanted is separated from the method proposed.; 3. Open, probing, quantifying and confirming questions each have a job and assume no answer.

**Narration (about 46 seconds).**

A vague request is the normal start of an engagement, and discovery is the work of turning it into a problem we understand before anyone builds. The insurer's request leaves open how slow, which claims, where in the journey and who owns it, and we record those as questions and leave the answers unwritten. We separate the result each stakeholder wants from the method already proposed, and we prepare a sponsor conversation that fills those gaps. Open, probing, quantifying and confirming questions each have a job, and none of them assumes the answer. What the interview produces is raw material, and turning it into a problem statement we can defend is where we go next.

**Sources.** none

### Worked examples

Insurer questions (illustrative; facts limited to the sheet). Open: walk us through what happens from the moment a claim arrives until the policyholder hears back. Probing: you said claims are too slow, which claims, and slow compared with what. Quantifying: how many claims arrived last month, and how long did a typical one take from start to finish. Confirming: we have been told claims are slow and have not yet seen a measure of how slow, is that fair. No claim volume, duration, cause or owner is stated as a fact.

### Key takeaways

A vague request is the normal start of an engagement, and discovery turns it into a problem we understand before anything is built. Gaps in a request are recorded as questions, never filled with guesses. The result a stakeholder wants is separated from the method already proposed. Each of the four kinds of question has a job, and none assumes the answer.

### Citations

- S15: The Root Causes of Failure for Artificial Intelligence Projects and How They Can Succeed (RR-A2680-1), RAND Corporation (Ryseff, De Bruhl, Newberry). https://www.rand.org/pubs/research_reports/RRA2680-1.html. Published 13 August 2024; updated not recorded.

### Review flags

MONITOR: S15 was published in August 2024, outside the twelve-month evidence window; it is used as a foundational finding about interviews with practitioners, and the narration says what it measured. The four question types are a teaching grouping; no verified outside taxonomy exists for exactly these four, so the narration states them as working practice.

Pronunciation: RAND Corporation is read as the word rand, followed by Corporation. Chief operating officer is spoken in full.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Video 4 (From Symptoms to a Testable Hypothesis)

Outcomes: 3. Estimated runtime 8.1 minutes (1209 words, 10 scenes).

### Objectives

- Separate observations, things we were told and assumptions in discovery notes (outcome 3).
- Explain why slow is a symptom, name the limits of the Five Whys, and treat every answer to a why as a hypothesis (outcome 3: symptoms vs root causes).
- Write a hypothesis that states what would confirm it and what would refute it, with an honest confidence (outcome 3; scope addition, proposal P4: evidence-backed problem hypothesis).
- Record open questions and say what a discovery summary a stakeholder can rely on contains (scope addition, proposal P4: missing information and unresolved questions).
- Say where a language model supports discovery and where it cannot, and how discovery answers become the content of a prompt (outcome 3: discovery as meta-prompting).

### Scenes

#### Scene 1: From Symptoms to a Testable Hypothesis (`cover`)

**Visual plan.** Cover with the segment title and a page of notes with the word slow highlighted.

**On screen, phase by phase.** 1. The title and the line: Pages of notes, one repeated word.; 2. The word slow appears in the notes, with the question: which step, and why?

**Narration (about 49 seconds).**

Suppose the first interview with the insurer's chief operating officer has happened. We now hold pages of notes, a few strong opinions, and one word that appears in every answer: slow. The notes feel like progress, yet nothing in them tells us which step of a claim is slow, or why. A confident story about the cause would be easy to write and would please everyone in the room. It would also be a guess, and a guess that reaches the board as a finding is how projects get built on the wrong problem. So the question for this video is how to turn what we heard into something we can defend, and how to say plainly what we still do not know.

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Four agenda items, each naming its object.

**On screen, phase by phase.** 1. In this segment we will: define observation, assumption and hypothesis; test a cause against the limits of the Five Whys; record open questions; use a language model in discovery and turn answers into a prompt.

**Narration (about 41 seconds).**

Notes only become useful once they are sorted, so we begin with three words for sorting what we know. Then we ask what a cause actually is, why a chain of whys can mislead us, and how to write a hypothesis that says what would prove it wrong. A documented case from a government team shows what happens when the assumed slow step turns out to be only partly right. We then list the questions that remain, ask where a language model helps and where it cannot, and end by seeing how the answers we gathered become the raw material of a prompt.

**Sources.** none

#### Scene 3: Sorting what we know (`three_column`)

**Visual plan.** Three peer terms revealed one at a time; a fourth faint label, told to us, sits between the first two.

**On screen, phase by phase.** 1. Observation: something we saw or measured ourselves.; 2. Assumption: something we treat as true without having checked it.; 3. Hypothesis: a proposed explanation we can test, with what would support it and what would refute it.

**Narration (about 54 seconds).**

An observation is something we saw or measured ourselves, such as a time stamp on a claim file. An assumption is something we treat as true without having checked it, such as that every claim follows the same path. A hypothesis is a proposed explanation that we can test, and it earns its place only if it says what evidence would support it and what evidence would refute it. What a person told us falls between observation and assumption, because it came from someone who knows the work and we have not yet confirmed it. We keep those apart in our notes, since a statement repeated three times in a meeting can feel like an observation by the end. Sorting the notes this way is our first protection against building on something that merely sounds settled.

**Sources.** none

#### Scene 4: A symptom and a cause (`two_card`)

**Visual plan.** Two cards, symptom and cause; the cause card branches into several possible causes; a caption names the 2017 paper.

**On screen, phase by phase.** 1. Symptom: slow claims, a visible sign that something is wrong.; 2. Cause: what produces it, often several things at once.; 3. Note: BMJ Quality and Safety, 2017, on root cause analysis in healthcare.

**Narration (about 51 seconds).**

Slow is a symptom, a visible sign that something is wrong, and a cause is what produces it. The Five Whys is a questioning habit from manufacturing problem-solving: ask why, take the answer, ask why again. It helps, and it has limits. A paper in BMJ Quality and Safety in twenty seventeen, writing about root cause analysis in healthcare, points out that the method follows one chain of reasons and tends to oversimplify, and it recommends mapping branching causes instead. Real delays often have several causes at once, so branching out the possibilities works better than walking one path. Five is only a common starting point. Every answer to a why is itself a hypothesis, and we test it against evidence before we ask the next one.

**Sources.** S17

#### Scene 5: A hypothesis that can be wrong (`artifact`)

**Visual plan.** A short form with four labelled fields filled with the hypothetical, a stamp reading illustrative, and a confidence marker at low.

**On screen, phase by phase.** 1. A hypothesis has four parts: what we observed, the proposed cause, what would confirm it, what would refute it.; 2. Illustrative: claims wait for a second review before payment.; 3. Confirmed if handling times show a long wait at that stage; refuted if the wait appears elsewhere or the stage is quick.; 4. Confidence: low, because one conversation produced it.

**Narration (about 58 seconds).**

Any hypothesis worth testing has four parts, which are what we observed, what we propose as the cause, what evidence would confirm it, and what evidence would refute it. Suppose, for illustration only, that the interview left us thinking that claims wait for a second review before payment. We would write the observation, that the chief operating officer says claims feel slow and mentions a review stage. We would write the proposed cause, that claims wait for that second review. We would say it is confirmed if handling times show a long wait at that stage, and refuted if the wait appears elsewhere or the review stage turns out to be quick. We also state our confidence, which is low, because one conversation produced it. A hypothesis that cannot be refuted tells us nothing, and one that sounds certain is a conclusion we have not earned.

**Sources.** none

#### Scene 6: An assumption tested by discovery (`two_card`)

**Visual plan.** Two cards, assumed and found, with the source and its date in a caption.

**On screen, phase by phase.** 1. Assumed: matching households to properties is the slow step.; 2. Found: the assumption only partly held; fragmented systems, patchy data and paperwork were confirmed obstacles.; 3. Source: Local AI Incubation team, nine local authorities, June and July 2026, posted 11 December 2026.

**Narration (about 50 seconds).**

A documented case from December twenty twenty-six shows the same discipline in a government setting. The Local AI Incubation team in the UK Ministry of Housing, Communities and Local Government interviewed and surveyed nine local authorities in June and July about matching households to temporary accommodation. The team had assumed that matching households to properties was the slow step. What they found only partly supported that assumption, while fragmented systems, patchy data and heavy paperwork were confirmed as real obstacles. The assumption was reasonable, and the interviews are what separated the part that held from the part that did not. That is the use of a hypothesis: it tells us what to look for, and the evidence tells us how much of it survives.

**Sources.** S18

#### Scene 7: What we do not know yet (`numbered_list`)

**Visual plan.** Three numbered items; the third lists the three contents of the summary.

**On screen, phase by phase.** 1. Open questions: each with why it matters and who could answer it.; 2. Assumptions: on the same list, marked as assumptions.; 3. A summary a stakeholder can rely on: the hypothesis with its evidence, the verified facts about the client, the open questions.

**Narration (about 50 seconds).**

Whatever we have not established goes on a list of open questions, each with the reason it matters and the person who could answer it. We keep assumptions on the same list, marked as assumptions, so nobody mistakes them for findings. A discovery summary that a stakeholder can rely on carries three things: the hypothesis with its confidence and the evidence behind it, the facts about the client that we have verified, and the questions still open for the next conversation. It leaves out anything we cannot trace to a person, a file or a measurement. That is what makes the summary reliable, because its readers can see which parts are solid, which are guesses, and what we will do next to firm them up.

**Sources.** none

#### Scene 8: Where a language model helps in discovery (`two_card`)

**Visual plan.** Two cards, helps and cannot, and a takeaway tile.

**On screen, phase by phase.** 1. Helps: draft questions for us to edit, point out gaps, summarise a transcript, suggest hypotheses to test.; 2. Cannot: replace the conversations, or know this client beyond what we give it.; 3. Takeaway: every suggestion is a candidate to test, and client material needs permission to send.

**Narration (about 48 seconds).**

A language model can help us prepare for discovery and process what we collect. It can draft interview questions for us to edit, point out gaps in our notes, summarise a transcript, and propose possible hypotheses to test. It cannot replace the conversations, because it knows nothing about this insurer beyond what we give it. A fluent list of likely causes is a list of causes that are common in general, and a general cause is no evidence about this claims process. We treat every suggestion as a candidate for testing, and we check what a transcript summary left out. We also ask what the client allows us to send to a model, because interview notes can be confidential.

**Sources.** none

#### Scene 9: Discovery answers become a prompt (`flow`)

**Visual plan.** Three arrows from the interview material to three parts of a prompt, left unnamed until the next video.

**On screen, phase by phase.** 1. What the client wants to happen becomes the goal.; 2. Verified facts, constraints and the relevant files become the context.; 3. Measures and expectations we agreed become the definition of success.

**Narration (about 40 seconds).**

Every answer we collect is raw material for a prompt. The goal comes from what the client wants to happen. The context comes from the facts and constraints we verified, and from the files that bear on the question. And the definition of success comes from the measures and expectations we agreed. A model cannot supply what the client never told us, so a thin interview produces a thin prompt, however well it is written. That is why discovery comes first, and it is why the quality of a prompt is decided in conversations long before anyone types it.

**Sources.** none

#### Scene 10: What we established (`summary`)

**Visual plan.** Four summary sentences revealed in order.

**On screen, phase by phase.** 1. Notes are sorted into observed, told and assumed.; 2. Slow is a symptom, and each answer to a why is a hypothesis with confirming and refuting evidence.; 3. Open questions are kept in the open, and a language model helps while people hold the conversations.; 4. Everything gathered becomes the raw material of a prompt.

**Narration (about 43 seconds).**

Notes become useful once we sort them into what we observed, what we were told and what we are assuming. Slow is a symptom, and the Five Whys is a habit with limits, so we branch out the causes and test each answer as a hypothesis that says what would confirm or refute it. The government team's experience shows that a reasonable assumption can hold only in part. We keep an honest list of open questions, and a language model can help us prepare and process while the conversations stay with people. All of it feeds a prompt, and writing that prompt is where we go next.

**Sources.** none

### Worked examples

Hypothesis example (hypothetical, for teaching only). Observation: the chief operating officer says claims feel slow and mentions a review stage. Proposed cause: claims wait for a second review before payment. Confirmed if handling times show a long wait at that stage. Refuted if the wait appears elsewhere or the review stage is quick. Confidence: low, because one conversation produced it. No duration, volume or cause is stated as a fact about the insurer. Documented example: UK Local AI Incubation team, nine local authorities interviewed and surveyed in June and July 2026, an assumed slow step only partly supported.

### Key takeaways

Notes are sorted into what we observed, what we were told and what we assume. Slow is a symptom, the Five Whys follows one chain, and each answer to a why is a hypothesis. A hypothesis says what would confirm it and what would refute it, with an honest confidence. A language model supports preparation and processing and never replaces the conversations. Discovery answers are the raw material of a prompt.

### Citations

- S17: The problem with 5 whys (Card), BMJ Quality and Safety 26(8):671-677. https://qualitysafety.bmj.com/content/26/8/671. Published 2017; updated 2017.
- S18: Testing whether an AI agent can help match households to temporary accommodation, UK Ministry of Housing, Communities and Local Government digital blog (Local AI Incubation team). https://mhclgdigital.blog.gov.uk/2026/12/11/testing-whether-an-ai-agent-can-help-match-households-to-temporary-accommodation/. Published 11 December 2026; updated not recorded.

### Review flags

MONITOR: S17 (2017) is a foundational critique set in healthcare root cause analysis; the narration says so. S18 is a December 2026 blog post by a government team; its figures and wording are re-checked on the recording date. The role of a language model in discovery is stated as practice with its limits; no verified outside source for the four uses was retrieved, so the narration makes no claim of documented effectiveness.

Pronunciation: BMJ Quality and Safety is read as B M J Quality and Safety. Local AI Incubation team is read in full. Ministry of Housing, Communities and Local Government is read in full.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Video 5 (Writing a Prompt That Says What Success Is)

Outcomes: 2, 3. Estimated runtime 8.1 minutes (1219 words, 10 scenes).

### Objectives

- Define goal, context and success in the GCS pattern, and say how it organises advice that vendor guides share (outcome 2).
- Explain what a vague prompt leaves to chance and why unstated requirements make behaviour fragile (outcome 2).
- Write context, constraints and sources, including permission to say not found, and state their limits (outcome 2: constraints, sources).
- Write measurable success criteria in a prompt and distinguish them from later acceptance criteria (outcome 2).
- Judge whether an output answers the business requirement and not only whether it reads well (scope addition: is the output addressing the business requirement).
- Say where a prompt sits in a model call in Microsoft Foundry (outcome 2: run them on a Foundry model; vocabulary only).
- Turn discovery answers into a GCS prompt (outcome 3, second part).

### Scenes

#### Scene 1: Writing a Prompt That Says What Success Is (`cover`)

**Visual plan.** Cover with the segment title and the sponsor's question surrounded by four open gaps.

**On screen, phase by phase.** 1. The title and the question: Why are claims so slow?; 2. Four gaps appear around the question: what slow means, who reads the answer, how long it is, what to do when the answer is missing.

**Narration (about 48 seconds).**

Suppose the discovery work has given us something to ask a model, and the temptation is to type the question exactly as the chief operating officer put it, which is why claims are so slow. A model will answer that question, fluently and at once. It will also decide for itself what slow means, who the answer is for, how long it should be, and what to do about the parts it cannot know. Every one of those decisions belongs to us and to the client, and a prompt is where we make them on purpose. This video is about writing a prompt that carries them, and about stating, before we send it, what a good answer would look like.

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Four agenda items, each naming its object.

**On screen, phase by phase.** 1. In this segment we will: define goal, context and success; show what a vague prompt leaves to chance; write constraints, sources and permission to say not found; check an answer against the business need and see where the prompt sits in a model call.

**Narration (about 37 seconds).**

A prompt is a set of decisions, so we start by naming the three that matter most. We then look at what a vague prompt leaves to chance, because the cost of a gap is easier to feel once we have seen one. After that we handle the harder parts, the limits we place on the model and what it should do when the answer is missing. Then we ask whether a good-looking answer meets the business need, and we end by seeing where all of this sits in a model call.

**Sources.** none

#### Scene 3: Goal, Context and Success (`three_column`)

**Visual plan.** Three peer terms revealed one at a time.

**On screen, phase by phase.** 1. Goal: the result we want, in a sentence a stakeholder would recognise.; 2. Context: what the model cannot know alone, who the answer is for, the verified facts, the material it may use.; 3. Success: what a good answer looks like, in terms we can check.

**Narration (about 49 seconds).**

Goal, Context and Success is the pattern we use to write a prompt, and we call it GCS. The goal states the result we want, in a sentence a stakeholder would recognise. The context gives the model what it cannot know on its own: who the answer is for, the situation, the facts we verified, and the material it may use. Success says what a good answer looks like, in terms we can check. The pattern is ours, and the advice behind it is widely shared. Microsoft's, OpenAI's and Google's prompting guides recommend clear instructions, relevant context and a stated output format, and Anthropic's guidance asks us to define success criteria and a way to test them before we start refining prompts.

**Sources.** S19, S20, S21, S22

#### Scene 4: What a vague prompt leaves to chance (`artifact`)

**Visual plan.** The vague prompt as one line of text with four numbered gaps, and a caption naming the preprint and its dates.

**On screen, phase by phase.** 1. The question as asked: Look at these claims files and tell me why claims are slow.; 2. Four gaps the model fills by guessing: against what, which files, for whom, what if unknown.; 3. Note: Carnegie Mellon University researchers, preprint of May 2025, revised April 2026: unstated requirements were about twice as likely to get worse across model or prompt changes.

**Narration (about 57 seconds).**

The question exactly as the chief operating officer put it is why claims are so slow, and every gap in that sentence gets filled by the model's best guess. Slow against what? Which files matter? Who reads the answer, and in what form? Can the model say it does not know? Researchers at Carnegie Mellon University, in a preprint submitted in May twenty twenty-five and revised in April twenty twenty-six, studied what happens when prompts leave requirements unstated. They found such prompts about twice as likely to get worse when the model or the prompt changed, and that listing every requirement did not reliably fix the problem. A separate study of text classification, in February twenty twenty-six, also found more variation in results from underspecified prompts. So an unstated requirement is fragile, and we choose which ones to state and then test.

**Sources.** S12, S13

#### Scene 5: Context that earns its place (`grid_2x2`)

**Visual plan.** Four peer cells revealed in order; the last carries a caution marker for its limit.

**On screen, phase by phase.** 1. Audience: who the answer is for.; 2. Facts and material: the verified facts and the pages the model may use.; 3. Constraints: use only the supplied text, keep to a stated length.; 4. An out: answer not found when the answer is missing.

**Narration (about 46 seconds).**

Context is where most of the work lives, and each piece earns its place. We say who the answer is for, because a summary for the regulator and a summary for a claims handler are different pieces of writing. We supply the verified facts and the material the model may use. We state constraints, such as using only the supplied text and keeping to a stated length. And we give the model an out, a sentence telling it to answer not found when the answer is missing. Microsoft's prompt engineering guidance recommends that out because it helps avoid false answers. It reduces them and removes none for certain, which is why we check the answers afterwards.

**Sources.** S19

#### Scene 6: Two kinds of criteria (`two_card`)

**Visual plan.** Two cards: steers the model, judges the model.

**On screen, phase by phase.** 1. In the prompt: what the model should aim for, such as every statement citing the supplied text and the unknown listed apart.; 2. Acceptance criteria: set by people later, they decide whether an answer passes and can carry numbers agreed with the client.

**Narration (about 57 seconds).**

Success is the part of a prompt that people most often skip, and it is the part that makes a prompt testable. A success criterion in a prompt tells the model what to aim for: a form, a length, what each claim must rest on, and what to do with the unknown. Anthropic's guidance asks us to define success criteria for the use case, and a way to test against them, before we start engineering prompts. For the insurer, a criterion might be that every statement about the process cites the supplied text, and that anything the text does not support is listed apart as unknown. Acceptance criteria are different. People set them later, they decide whether an answer passes, and they can carry numbers agreed with the client. A prompt's criteria steer the model, and acceptance criteria let us judge it.

**Sources.** S22

#### Scene 7: The sponsor's question, rewritten (`two_card`)

**Visual plan.** The vague prompt on one card; the structured prompt on the other, built part by part and labelled illustrative.

**On screen, phase by phase.** 1. Vague: Look at these claims files and tell me why claims are slow.; 2. Goal: list the stages a claim passes through as the files describe them, and where the files say delay occurs.; 3. Context: for the chief operating officer; use only the attached pages; answer not found when they do not say.; 4. Success: every statement cites its page; unsupported statements listed as unknown; one page.

**Narration (about 57 seconds).**

For illustration, we can rewrite the chief operating officer's question. The goal: list the stages a claim passes through, as the supplied files describe them, and say where the files themselves indicate delay. The context: the answer is for the chief operating officer at the start of the engagement, the model may use only the pages we attach, and it answers not found when the pages do not say. The success criteria: every statement cites the page it came from, statements the pages do not support are listed as unknown, and the answer fits one page. The rewrite asks a smaller question than the original, and that is deliberate, because it is a question we can check. We would run both versions on the same model and compare, and how far the structured one improves things depends on the model and the task.

**Sources.** none

#### Scene 8: Reading an answer against the need (`artifact`)

**Visual plan.** A hypothetical answer with three checks beside it; the failing check carries a warning marker.

**On screen, phase by phase.** 1. Three questions: does it answer the question we agreed, does every claim rest on the supplied text, does it separate what the files state from what the model inferred.; 2. Illustrative answer: four causes of delay in confident prose, with no timing data in the pages.; 3. Verdict: fails the success criterion, since the causes are inferred and unmarked.

**Narration (about 47 seconds).**

A fluent, well-formed answer can still miss the point, so we read the output the way the client would. Does it answer the question we agreed, at the level the sponsor needs? Does every claim rest on the supplied text? Does it separate what the files state from what the model inferred? Suppose, for illustration only, that the answer lists four causes of delay, each in confident prose, and the attached pages contain no timing data at all. That answer is well written and fails the criterion we set, because the causes are inferred and nothing marks them as such. Reading against the success criteria shows the failure in seconds, and reading for fluency would have passed it.

**Sources.** none

#### Scene 9: Where the prompt sits in a model call (`artifact`)

**Visual plan.** A labelled call with three parts: deployment, instructions, user message; a caption on the earlier product name.

**On screen, phase by phase.** 1. A model call names a deployment, a model made available inside a Foundry project.; 2. Instructions go in a developer or system message; the question and the material go in the user message.; 3. Earlier name: Azure AI Foundry. The playground tries a prompt by hand; Python code makes the same call.

**Narration (about 50 seconds).**

In Microsoft Foundry, a prompt travels in a model call. The call names a deployment, which is a model made available inside a Foundry project, and it carries instructions and the user's input as separate messages. Standing guidance such as our goal and success criteria usually goes in the instructions, a developer or system message, and the question and the supplied material go in the user message. OpenAI's guidance describes developer messages as taking priority over user messages. The Foundry portal has a playground where we can try a prompt by hand, and the same call can be made from code with Microsoft's Python library for projects. Some pages and screenshots still say Azure AI Foundry, which was the earlier name of the same product.

**Sources.** S31, S20, S7

#### Scene 10: What we established (`summary`)

**Visual plan.** Four summary sentences revealed in order.

**On screen, phase by phase.** 1. GCS names three decisions: the goal, the context and the success we can check.; 2. A vague prompt leaves them to chance, and unstated requirements are fragile.; 3. Constraints, sources and not found narrow what a model may invent, and answers are still checked.; 4. Prompt criteria steer the model; acceptance criteria let people judge it.

**Narration (about 40 seconds).**

GCS gives us three decisions to make on purpose, the goal we want, the context the model cannot know, and the success we can check. A vague prompt leaves those decisions to the model's best guess, and unstated requirements become fragile when models change. Constraints, sources and permission to say not found narrow what the model may invent, and they leave the need to check in place. Success criteria steer the model, and acceptance criteria let people judge it. What comes back is only as trustworthy as our checking, and how we check it is where we go next.

**Sources.** none

### Worked examples

Insurer prompt (illustrative; no facts about the insurer beyond the sheet). Vague: look at these claims files and tell me why claims are slow. Structured. Goal: list the stages a claim passes through as the supplied files describe them, and identify where the files themselves say delay occurs. Context: the answer is for the chief operating officer at the start of an engagement; use only the pages attached; if the pages do not say, answer not found. Success: every statement cites the page it came from; statements the pages do not support are listed separately as unknown; the answer fits one page. Output check (hypothetical): an answer lists four causes of delay in confident prose while the attached pages contain no timing data; it fails the success criterion because the causes are inferred and unmarked.

### Key takeaways

A prompt is a set of decisions: the goal, the context and the success we can check. A vague prompt leaves those decisions to the model's best guess, and unstated requirements make behaviour fragile when the model or the prompt changes. Constraints, sources and permission to say not found narrow what a model may invent and do not remove the need to check. Success criteria steer the model and acceptance criteria let people judge it. An answer is read against the business requirement, never for fluency alone.

### Citations

- S7: azure-ai-projects (Python package), Python Package Index. https://pypi.org/project/azure-ai-projects/. Published release history; updated 2.12.1 released 16 December 2026.
- S12: What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts, arXiv 2505.13360 (preprint; Carnegie Mellon University researchers including Christian Kästner). https://arxiv.org/abs/2505.13360. Published 19 May 2025; updated 24 April 2026 (v3).
- S13: Revisiting Prompt Sensitivity: underspecification and variance in text classification, arXiv 2602.04297 (preprint). https://arxiv.org/abs/2602.04297. Published February 2026; updated not recorded.
- S19: Prompt engineering techniques, Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering. Published 13 May 2026; updated 13 May 2026.
- S20: Prompt engineering (OpenAI API guide), OpenAI. https://developers.openai.com/api/docs/guides/prompt-engineering. Published not dated; updated not dated.
- S21: Prompt design strategies (Gemini API), Google. https://ai.google.dev/gemini-api/docs/prompting-strategies. Published not recorded; updated 13 October 2026.
- S22: Prompt engineering overview, Anthropic (Claude Platform docs). https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview. Published not dated; updated not dated.
- S31: What is Microsoft Foundry, Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry. Published not recorded; updated not recorded.

### Review flags

MONITOR: S12 is a preprint (revised April 2026) and the narration quotes no figure whose population the page does not state. S13 is a text-classification study and is used only for the direction of the effect. The Foundry product names and the portal change; S31 is re-checked on the recording date. S19 was last updated 13 May 2026, before the product window; the guidance used is stable but is re-checked. The GCS pattern is the program's own: the narration says the pattern is ours and attributes the advice behind it by guide.

Pronunciation: GCS is read G C S. Goal, Context and Success is read in full on first use. Carnegie Mellon University is read in full. Foundry is read as spoken. Anthropic is read as spoken.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Video 6 (Why a Fluent Answer Can Still Be Wrong)

Outcomes: 4. Estimated runtime 8.2 minutes (1234 words, 10 scenes).

### Objectives

- Define hallucination, gold set and atomic fact, and name the two kinds of hallucination in the literature (outcome 4; scope addition, proposal P1: why plausible is not correct).
- Explain why a fluent, confident answer is no evidence of accuracy, using two documented cases (outcome 4: identify hallucinations before outputs are shared).
- Sort the statements of an answer as correct, wrong or made up, and treat a verified fact the answer never mentions as not found (outcome 4).
- Describe what makes a gold set useful and where it falls short (outcome 4: gold sets).
- Explain what splitting an answer into atomic facts means and why the split is a judgment (outcome 4: fact-level).
- State how evaluating output relates to software testing: separate questions that complement each other (outcome 4; program position).

### Scenes

#### Scene 1: Why a Fluent Answer Can Still Be Wrong (`cover`)

**Visual plan.** Cover with the segment title and an unmarked paragraph of confident text.

**On screen, phase by phase.** 1. The title and a tidy paragraph describing a claims process, with no marks on it.; 2. The question: which parts are true?

**Narration (about 44 seconds).**

Suppose the model has returned a tidy summary of the insurer's claims process. The sentences are confident, the stages are in a sensible order, and the tone is exactly what a sponsor likes to read. Nothing on the page says which parts are true. A model writes the likeliest next words, and likely words can describe a process that exists in general without describing the one this insurer runs. If we pass that summary to the board, we have vouched for it. So this video asks how we find out, before anyone relies on it, which statements are right, which are wrong, and which were never in the files at all.

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Four agenda items, each naming its object.

**On screen, phase by phase.** 1. In this segment we will: define hallucination, gold set and atomic fact; look at two documented cases of unchecked output; sort statements as correct, wrong, made up or not found; place evaluation beside software testing.

**Narration (about 35 seconds).**

Checking starts with the right vocabulary, because a team that cannot say what went wrong cannot fix it. We then look at what happens in practice when output goes unchecked, using two documented cases. From there we sort the statements in an answer with four labels, and ask what the verified facts we measure them against must look like and where they fall short. Last we place this kind of checking beside the software testing every engineer already does, since the two answer different questions and work together.

**Sources.** none

#### Scene 3: Three words for checking output (`three_column`)

**Visual plan.** Three peer terms revealed one at a time.

**On screen, phase by phase.** 1. Hallucination: a fluent statement that is wrong or unsupported.; 2. Gold set: verified facts about the client, kept as the standard answers are measured against.; 3. Atomic fact: one small claim that can be checked on its own.

**Narration (about 57 seconds).**

A hallucination is a statement a model produces that is fluent and wrong, or fluent and unsupported. A survey published in twenty twenty-three by researchers at Harbin Institute of Technology and Huawei separates two kinds: statements that conflict with facts about the world, and statements that depart from the instructions or the material we supplied. The second kind matters most to us, because we supply the client's material and expect the answer to stay inside it. A gold set is a collection of facts about the client that a knowledgeable person has verified against the client's own files, kept as the standard we measure answers against. And an atomic fact is one small claim that can be checked on its own, such as the date a complaint arrived. We need all three words before we can say how well an answer did.

**Sources.** S23

#### Scene 4: Likely words and true statements (`two_card`)

**Visual plan.** Two cards, likelihood and truth, with a takeaway tile.

**On screen, phase by phase.** 1. A model writes the likeliest next words, which measures fit with what usually comes next.; 2. Truth for this insurer is a separate matter, and only the files and the client can settle it.; 3. Takeaway: a fluent answer is a guess until someone checks it against something known.

**Narration (about 47 seconds).**

A model writes the likeliest next words, and likelihood measures how well the words fit what usually comes next. It says nothing about whether the statement is true of this insurer. That is why a confident tone tells us nothing about accuracy. A model asked about a claims process will produce the stages that claims processes commonly have, in good order, and some of them may be right for this insurer by luck. The risk grows when the files are silent, because the model fills the gap with something plausible, unless our prompt gave it permission to say it does not know. In practice a fluent answer is a guess until someone checks it against something known.

**Sources.** none

#### Scene 5: What unchecked output cost (`two_card`)

**Visual plan.** Two cards for the two cases with dates and sources; a third line separates what is confirmed from what we conclude.

**On screen, phase by phase.** 1. February 2026, United States Court of Appeals, Tenth Circuit: a filing cited seven cases that do not exist; a one thousand dollar sanction.; 2. October 2025, The Guardian: a consultancy report for an Australian federal department carried fabricated references and a made-up court quotation.; 3. What we conclude: a statement we cannot trace to something verified cannot be relied on.

**Narration (about 60 seconds).**

Two documented cases show what unchecked output costs. In February twenty twenty-six the United States Court of Appeals for the Tenth Circuit decided Amarsingh against Frontier Airlines. The court filing the plaintiff submitted cited seven cases that do not exist and described two real ones wrongly. She told the court she had used ChatGPT and had not verified the results, and the court ordered her to pay one thousand dollars to the airline and referred the matter to the attorney disciplinary authority in Maryland. In October twenty twenty-five, The Guardian reported that Deloitte Australia had produced a report for the federal employment department that carried fabricated references and a made-up quotation from a court judgment, and that Deloitte agreed to repay the final instalment of its contract. Those are the confirmed facts. Our conclusion is narrower: a statement we cannot trace to something verified cannot be relied on, whoever wrote it.

**Sources.** S29, S30

#### Scene 6: Four labels for scoring (`grid_2x2`)

**Visual plan.** Four peer cells; the first three are labelled statements, the fourth labelled facts; revealed in order.

**On screen, phase by phase.** 1. Correct: the statement matches a verified fact.; 2. Wrong: the statement contradicts a verified fact.; 3. Made up: the statement asserts something that neither the verified facts nor the files support.; 4. Not found: a verified fact the answer never mentions.

**Narration (about 52 seconds).**

For the insurer's answers we sort every statement into one of three kinds, and we sort the verified facts one more way. A statement is correct when it matches a verified fact. It is wrong when it contradicts one. It is made up when it asserts something that neither the verified facts nor the client's files support. And a verified fact is not found when the answer never mentions it. The first three sort what the answer said, and the fourth sorts what the answer left out. These four labels are the ones we score with. Wrong and made up are the two ways an answer can hallucinate, and not found is the way an answer can be incomplete, which matters as much when a sponsor needs the whole picture.

**Sources.** S23

#### Scene 7: What makes a gold set useful (`numbered_list`)

**Visual plan.** Four numbered points; the third carries a caution marker.

**On screen, phase by phase.** 1. Facts come from the client's own files, checked by someone who can judge them.; 2. Each fact is small enough to check alone; no universal number says how many are enough.; 3. Limits: reviewers disagree, facts go stale, a set reflects what its builders thought to ask, tuning to one set overfits.; 4. Some facts are kept aside and never tuned against.

**Narration (about 52 seconds).**

A gold set earns its value from how it is made. The facts come from the client's own files, checked by someone who can judge them, ideally a person who knows the claims process, and each fact is small enough to check by itself. No universal number says how many facts are enough: a small set can reveal obvious failures, and a larger one is needed to tell whether a change helped. Gold sets also have limits. Two reviewers can disagree about a fact. Facts go stale as the client's rules change. A set reflects only what its builders thought to ask. And a prompt tuned until it scores well on one set may have learned that set, so we keep some facts aside that we never tune against.

**Sources.** none

#### Scene 8: Splitting an answer into facts (`artifact`)

**Visual plan.** One sentence cut into two fact tags, and a caption with the paper, its year and its population.

**On screen, phase by phase.** 1. For illustration: the complaint arrived on the third and was acknowledged on the fifth holds two facts.; 2. FActScore, 2023: the share of atomic facts a reliable knowledge source supports; one ChatGPT-based system reached fifty-eight percent on biographies.; 3. Note: the figure describes biographies and the models of that time, not claims summaries.

**Narration (about 56 seconds).**

To score an answer we first split it into atomic facts. For illustration, the sentence the complaint arrived on the third and was acknowledged on the fifth holds two facts, and each can be right or wrong separately. A twenty twenty-three paper introduced a measure called FActScore, which computes the percentage of an answer's atomic facts that a reliable knowledge source supports. The authors applied it to biographies written by language models and found that one ChatGPT-based system reached only fifty-eight percent. That figure describes biographies of people and the models of that time, so it shows the method works and tells us nothing about our own model. How an answer is split is a judgment, and two reviewers may split it differently, so we write down our rule for splitting and apply it the same way every time.

**Sources.** S24

#### Scene 9: Testing and evaluating (`two_card`)

**Visual plan.** Two cards joined by a link; a caption names the guidance and its date.

**On screen, phase by phase.** 1. Software testing: checks that code does what its specification says; the expected result is fixed in advance.; 2. Evaluating output: asks whether answers are good enough when output varies and no single answer is right.; 3. Note: Microsoft Well-Architected guidance treats them as separate processes with distinct datasets, coupled in practice.

**Narration (about 46 seconds).**

We have used the word testing for years, so it helps to say how this differs. Software testing checks that code does what its specification says, and the expected result is fixed in advance. Evaluating a model's output asks whether answers are good enough when the output varies from run to run and no single answer is the right one. They answer different questions, and an engineer needs both. Microsoft's Well-Architected guidance on testing and evaluating AI workloads treats the two as separate processes that use distinct datasets, and it says they are coupled in practice. Evaluation adds to the tests we already write for the code around the model, and takes nothing away from them.

**Sources.** S26

#### Scene 10: What we established (`summary`)

**Visual plan.** Four summary sentences revealed in order.

**On screen, phase by phase.** 1. A fluent answer is a guess until it is checked.; 2. Statements are correct, wrong or made up; a verified fact never mentioned is not found.; 3. A gold set of verified facts is the standard, and it has limits.; 4. Evaluation and software testing complement each other.

**Narration (about 44 seconds).**

A fluent answer is a guess until we check it, because a model writes likely words and likelihood does not measure truth for this client. The documented cases show what an unchecked answer costs, and our conclusion from them is narrow: a statement we cannot trace to something verified cannot be relied on. We sort statements as correct, wrong or made up, and a verified fact the answer never mentions is not found. A gold set of verified facts makes that sorting possible, and it has limits we keep in view. Evaluation and software testing answer different questions and work together. Turning the sorting into numbers is where we go next.

**Sources.** none

### Worked examples

Splitting an answer into atomic facts (illustrative): the sentence the complaint arrived on the third and was acknowledged on the fifth holds two atomic facts, each of which can be right or wrong separately. No figure about the insurer is stated. Documented figures: FActScore paper, 2023, one ChatGPT-based system reached 58 percent of atomic facts supported on biographies; Amarsingh v. Frontier Airlines, Tenth Circuit, 9 February 2026, seven nonexistent cases cited, two real cases mischaracterised, a sanction of 1,000 dollars to the airline.

### Key takeaways

A fluent answer is a guess until it is checked, because a model writes likely words and likelihood does not measure truth for this client. A statement we cannot trace to something verified cannot be relied on. Statements are sorted as correct, wrong or made up, and a verified fact the answer never mentions is not found. A gold set of verified facts is the standard for sorting and has limits. Evaluating output and software testing answer different questions and complement each other.

### Citations

- S23: A Survey on Hallucination in Large Language Models (Huang et al.), ACM Transactions on Information Systems (arXiv 2311.05232); Harbin Institute of Technology and Huawei. https://arxiv.org/abs/2311.05232. Published 9 November 2023; updated 19 November 2024 (v2).
- S24: FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation, EMNLP 2023 (arXiv 2305.14251). https://arxiv.org/abs/2305.14251. Published May 2023; updated 2023.
- S26: Test and evaluate AI workloads on Azure (Well-Architected Framework), Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/ai/test. Published 27 August 2025; updated 30 October 2025 (metadata).
- S29: Amarsingh v. Frontier Airlines, No. 24-1391 (10th Cir.), United States Court of Appeals for the Tenth Circuit (govinfo). https://www.govinfo.gov/content/pkg/USCOURTS-ca10-24-01391/pdf/USCOURTS-ca10-24-01391-0.pdf. Published 9 February 2026; updated 9 February 2026.
- S30: Deloitte to pay money back to Albanese government after using AI in 440,000 dollar report, The Guardian. https://www.theguardian.com/australia-news/2025/oct/06/deloitte-to-pay-money-back-to-albanese-government-after-using-ai-in-440000-report. Published 6 October 2025; updated not recorded.

### Review flags

MONITOR: S30 is from October 2025, before the twelve-month evidence window, and is used as an illustration of the cost of unchecked output; the narration states what the reporting confirms and gives no refund figure. S24 is a 2023 foundational paper; the 58 percent figure describes biographies and the models of 2023 and is stated with that population. S26 is dated 2025 and is stable guidance; it is re-checked on the recording date. The Guardian page for the 2026 Deloitte Western Australia story was not retrievable and is not used.

Pronunciation: Amarsingh is read as spoken from the court opinion; confirm the pronunciation. Frontier Airlines is read as spoken. Tenth Circuit is read in full. Deloitte is read as spoken. FActScore is read fact score. Harbin Institute of Technology is read in full.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Video 7 (Scoring Answers Against Verified Facts)

Outcomes: 4. Estimated runtime 9.3 minutes (1389 words, 12 scenes).

### Objectives

- Define precision, recall and pass mark for facts, and compute precision and recall from counts of correct, wrong, made up and not found (outcome 4: fact-level precision and recall).
- Read the two measures together and explain why one run on a small gold set cannot prove an improvement (outcome 4; scope addition, proposal P1: improving prompts from findings).
- Say why a pass mark depends on the risk of the use and has no universal value, with the documented regulatory position (outcome 4: acceptance criteria and pass thresholds).
- Describe what must happen to an answer before it is shared with stakeholders (outcome 4: identify hallucinations before outputs are shared).
- Estimate the cost of repeated evaluation runs and say what each kind of error suggests changing in a prompt (outcome 4; outcome 1: token cost).

### Scenes

#### Scene 1: Scoring Answers Against Verified Facts (`cover`)

**Visual plan.** Cover with the segment title and the sponsor's question.

**On screen, phase by phase.** 1. The title and the sponsor's question: Is it good enough?; 2. Three needs appear: numbers, a standard agreed in advance, a person who checks.

**Narration (about 46 seconds).**

Suppose we now hold the insurer's answers, and a gold set of verified facts that a person who knows the claims process has agreed. The sponsor asks the obvious question: is it good enough? An answer of mostly right is no use to a sponsor who must tell a regulator what the model can be trusted with. We need numbers that say how much of what the model stated is right and how much of what we needed it did state, and a way to agree beforehand what counts as good enough. Then we need to decide who looks at an answer before it leaves our hands, and what each round of checking costs.

**Sources.** none

#### Scene 2: What we will cover (`agenda`)

**Visual plan.** Five agenda items, each naming its object.

**On screen, phase by phase.** 1. In this segment we will: define precision, recall and pass mark; score a worked example fact by fact; set a pass mark by risk; review an answer before it is shared; count the cost of repeated runs and improve a prompt from the scores.

**Narration (about 36 seconds).**

Mostly right becomes useful only when it turns into numbers, so we start with the two measures that matter and a worked example small enough to follow. We then ask what number is good enough, and find that the answer depends on the risk and has no universal value. After that we look at what must happen to an answer before it leaves our hands. We finish with the cost of checking, since every run is paid for, and with what the scores tell us to change in the prompt.

**Sources.** none

#### Scene 3: Three words for scoring facts (`three_column`)

**Visual plan.** Three peer terms revealed one at a time, each with its fraction.

**On screen, phase by phase.** 1. Precision: correct statements divided by all statements made.; 2. Recall: correct statements divided by all verified facts in the gold set.; 3. Pass mark: the level of each that the responsible people agree, in advance, is good enough for a stated use.

**Narration (about 50 seconds).**

Precision asks how much of what the answer stated is right, which we get by dividing the correct statements by all the statements it made. Recall asks how much of what we needed the answer delivered, which we get by dividing the correct statements by all the verified facts in the gold set. A pass mark is the level of each that the people responsible agree, in advance, is good enough for a stated use. The two measures pull apart. An answer that states only one thing, and states it correctly, has perfect precision and almost no recall. An answer that states everything, including inventions, can have high recall and poor precision. We need both, because the sponsor cares about being right and about being complete.

**Sources.** none

#### Scene 4: Scoring one answer fact by fact (`artifact`)

**Visual plan.** Two small bars of counts, one for statements and one for facts, each adding to its total; the two fractions beneath; stamped illustrative.

**On screen, phase by phase.** 1. Eight statements: six correct, one wrong, one made up.; 2. Ten verified facts: six stated correctly, one contradicted, three not found.; 3. Precision is six of eight, seventy-five percent. Recall is six of ten, sixty percent.

**Narration (about 50 seconds).**

For illustration, suppose the gold set holds ten verified facts about the insurer. The answer states eight things. Six match a verified fact, so six are correct. One contradicts a verified fact, so it is wrong. One matches nothing in the gold set or the files, so it is made up. That accounts for all eight statements. Now look at the verified facts. Six were stated correctly, one was contradicted, and three were never mentioned, which makes three not found, and together those are the ten. Precision is six correct out of eight stated, which is seventy-five percent. Recall is six correct out of ten verified facts, which is sixty percent. Every number here is a teaching quantity, and none of them describes the insurer.

**Sources.** none

#### Scene 5: What the two numbers say (`two_card`)

**Visual plan.** Two cards, one per measure, each with its plain reading; a caption names the preprint and its date.

**On screen, phase by phase.** 1. Seventy-five percent: one statement in four cannot be trusted.; 2. Sixty percent: four in ten needed facts are missing or wrong.; 3. Note: a preprint of April 2026 on recall in long-form factuality checks argued most checks measure precision and found models do better on precision than recall.

**Narration (about 50 seconds).**

Seventy-five percent and sixty percent tell us two different things about the same answer. Precision says that one statement in four that the model made cannot be trusted. Recall says that four in ten of the facts we needed are missing or wrong, which means the answer is incomplete however honest it sounds. A preprint from April twenty twenty-six on recall in long-form factuality evaluation argued that most factuality checks measure precision, built a recall measure that weights facts by importance, and reported that models did better on precision than on recall. The point for us is practical. A sponsor who hears only that the answer is mostly right has heard the precision half, and the missing facts are where the decisions get made.

**Sources.** S25

#### Scene 6: A revised prompt, a second run (`two_number`)

**Visual plan.** Two columns of numbers, run A and run B, with a caution marker for the small sample; the four cautions appear last.

**On screen, phase by phase.** 1. Run A: precision seventy-five percent, recall sixty percent.; 2. Run B: nine statements, seven correct; precision about seventy-eight percent, recall seventy percent.; 3. Cautions: one run on ten facts is small; tuning to one set; one fix creating another; variation between runs.

**Narration (about 56 seconds).**

Suppose we revise the prompt and run it again. The new answer states nine things: seven correct, one wrong, one made up. Of the ten verified facts, seven were stated correctly, one was contradicted and two were not found. Precision is seven out of nine, about seventy-eight percent, and recall is seven out of ten, seventy percent. Both rose, and we should be careful with the conclusion, because one run on ten facts is a small sample and answers vary from run to run. The risks are well known. A prompt can be tuned until it fits the gold set and fails elsewhere. A change that fixes one error can create another. And variation between runs can hide a real gain or fake one. So we repeat the runs, keep some facts aside, and look at which errors changed.

**Sources.** none

#### Scene 7: How good is good enough (`two_card`)

**Visual plan.** Two cards: a strict use and a looser use with their risks; captions for the two documented positions with dates.

**On screen, phase by phase.** 1. No universal threshold: the level depends on the risk of the use, and the people who carry the risk set it.; 2. EIOPA, August 2025: a risk-based and proportionate approach, with no numeric pass mark.; 3. NAIC model bulletin, December 2023: twenty-five jurisdictions on its adoption map of 1 April 2026.

**Narration (about 64 seconds).**

Deciding what number counts as good enough has no universal answer. The level depends on the risk of the use, and the people who carry the risk set it. A statement of what the insurer's process is, sent to a regulator, justifies a far stricter bar than an internal summary used to prepare questions, and for the first a single made-up statement may be disqualifying whatever the percentages say. The European insurance supervisor EIOPA, in an opinion of August twenty twenty-five, takes a risk-based and proportionate approach and sets no numeric pass mark. In the United States, the National Association of Insurance Commissioners adopted a model bulletin on insurers' use of AI systems in December twenty twenty-three, and by the first of April twenty twenty-six its adoption map listed twenty-five jurisdictions. Which rules apply to a client depends on where it operates, so we write the pass mark down with the client, before the run, tied to the use.

**Sources.** S28, S27

#### Scene 8: Review before an answer leaves our hands (`flow`)

**Visual plan.** Three steps in a line, from the answer through tracing and removal to a named sign-off and a kept trail.

**On screen, phase by phase.** 1. Trace: each statement to the page that supports it.; 2. Remove or mark unknown: anything that cannot be traced.; 3. Sign: the person who checked says so by name, and the prompt, files, model version and date are kept.

**Narration (about 44 seconds).**

Scores tell us how a prompt performs on a gold set. They do not tell us that a particular answer is safe to send. Before an output leaves our hands, a person checks it against the files. Each statement is traced to the page that supports it. Anything that cannot be traced is removed or marked unknown, and the person who checked says so by name. For a regulated client we also keep the trail, which is the prompt, the files, the model and its version, and the date, so the answer can be explained later. It adds a step, and the step is what lets us stand behind the answer.

**Sources.** none

#### Scene 9: What checking costs and what scores change (`artifact`)

**Visual plan.** A worked sum for the passes, a status caption, and three label-to-change pairs.

**On screen, phase by phase.** 1. Ten questions at 0.204 units each is 2.04 units a pass; fifteen passes cost 30.6 units (illustrative).; 2. Note: Microsoft Foundry evaluations were generally available in November 2026, with some evaluators and cost and monitoring features in preview.; 3. Made up: tighten sources and the out. Wrong: better context. Not found: say what a complete answer holds.

**Narration (about 62 seconds).**

Checking costs tokens, and we should price it before we promise it. Using the same illustrative rates as before, suppose each pass over the gold set asks ten questions at about zero point two zero four units each, which is two point zero four units a pass. We try five versions of the prompt and run each three times, which is fifteen passes and thirty point six units. That is small here and grows quickly with more questions, more versions or a longer prompt. Microsoft Foundry reports token counts with every response, and as of November twenty twenty-six its evaluations were generally available, with some evaluators and its cost and monitoring features still in preview. What the scores tell us to change follows the labels. Made up statements call for tighter sources and a clearer out, wrong ones for better context, and not found ones for a clearer statement of what a complete answer holds.

**Sources.** S4, S2

#### Scene 10: What we established (`summary`)

**Visual plan.** Four summary sentences revealed in order.

**On screen, phase by phase.** 1. Precision is the share of statements correct; recall is the share of verified facts stated correctly.; 2. One run on a small gold set cannot prove an improvement.; 3. The pass mark depends on risk and is agreed before the run.; 4. A person checks an answer against the files before it is shared, and each round of checking costs tokens.

**Narration (about 46 seconds).**

Precision tells us how much of what the model said we can trust, and recall tells us how much of what we needed it delivered, and our worked example gave seventy-five percent and sixty percent from the same answer. A better prompt can raise both, and a small gold set with a single run cannot prove it, so we repeat runs and keep facts aside. The pass mark depends on the risk of the use, and the people who carry that risk agree it before the run. A person checks an answer against the files before it is shared. Every round of checking costs tokens, and the labels tell us what to change in the prompt.

**Sources.** none

#### Scene 11: What this module lets us do (`three_column`)

**Visual plan.** Three columns, one per reader, with the big idea as the takeaway tile: nothing goes to a client on trust.

**On screen, phase by phase.** 1. A developer moving into client-facing work can find out what a request really means before opening an editor.; 2. A data, machine learning or cloud engineer adding agentic AI to their stack can say what a model call costs, how much it varies and how well it holds a long input.; 3. A solution architect or technical consultant who still codes can write a prompt that carries its own success criteria and say with numbers how far its answers can be trusted.

**Narration (about 44 seconds).**

That is the model, the client, the prompt and the check, and the idea running through all four is that nothing goes to a client on trust. A developer moving into client-facing work can now find out what a request really means before opening an editor. A data, machine learning or cloud engineer adding agentic AI to their stack can say what a model call costs, how much it varies and how well it holds a long input. A solution architect or technical consultant who still codes can write a prompt that carries its own success criteria, and can say with numbers how far its answers can be trusted.

**Sources.** none

#### Scene 12: Closing scene (`landing`)

**Visual plan.** One line of text building clause by clause, then holding.

**On screen, phase by phase.** 1. The easiest time to agree what good looks like is before the first answer arrives.

**Narration (about 8 seconds).**

The easiest time to agree what good looks like is before the first answer arrives, when nobody has a favourite yet.

**Sources.** none

### Worked examples

Run A (illustrative). Gold set: 10 verified facts. The answer states 8 statements: 6 correct, 1 wrong, 1 made up (6 + 1 + 1 = 8). Of the 10 facts: 6 stated correctly, 1 contradicted, 3 not mentioned, so 3 not found (6 + 1 + 3 = 10). Precision = correct / statements = 6 / 8 = 0.75, or 75 percent. Recall = correct / gold facts = 6 / 10 = 0.60, or 60 percent. Run B (illustrative, revised prompt). 9 statements: 7 correct, 1 wrong, 1 made up (7 + 1 + 1 = 9). Of the 10 facts: 7 stated correctly, 1 contradicted, 2 not found (7 + 1 + 2 = 10). Precision = 7 / 9 = 0.778, about 78 percent. Recall = 7 / 10 = 0.70, or 70 percent. Counting convention: a wrong statement is one incorrect statement and the fact it contradicts is counted once, as contradicted, so correct plus wrong plus not found equals the number of gold facts. Cost (illustrative rates from the earlier video): one pass of 10 questions at 0.204 units is 2.04; 5 prompt versions x 3 repeats = 15 passes, 15 x 2.04 = 30.6 units. All figures were recomputed by script during validation.

### Key takeaways

Precision is the share of statements that are correct and recall is the share of gold facts that were stated correctly; both are needed. One run on a small gold set cannot prove an improvement, so runs are repeated and some facts are kept aside. A pass mark depends on the risk of the use and is agreed in advance by the people who carry the risk. A person checks an answer against the files before it is shared. Every round of checking costs tokens, and the labels tell us what to change in the prompt.

### Citations

- S2: Reasoning models in Microsoft Foundry, Microsoft Learn. https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning. Published 15 December 2026; updated 15 December 2026.
- S4: General availability and preview status of Microsoft Foundry features, Microsoft Learn. https://learn.microsoft.com/azure/foundry/concepts/general-availability. Published 30 November 2026; updated 30 November 2026.
- S25: Beyond Precision: Importance-Aware Recall for Factuality Evaluation in Long-Form LLM Generation (Jafari, Allan, Iyyer), arXiv 2604.03141 (preprint). https://arxiv.org/abs/2604.03141. Published 3 April 2026; updated v1.
- S26: Test and evaluate AI workloads on Azure (Well-Architected Framework), Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/ai/test. Published 27 August 2025; updated 30 October 2025 (metadata).
- S27: NAIC Model Bulletin adoption map, National Association of Insurance Commissioners. https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf. Published 1 April 2026; updated 1 April 2026.
- S28: Opinion on Artificial Intelligence governance and risk management (EIOPA-BoS-25-360), EIOPA. https://www.eiopa.europa.eu/publications/opinion-artificial-intelligence-governance-and-risk-management_en. Published 6 August 2025; updated 6 August 2025.

### Review flags

MONITOR: S27 is the NAIC adoption map dated 1 April 2026; the count of jurisdictions changes and a later count was not verified from a primary page, so the narration uses the dated figure. S4 (30 November 2026) lists Evaluations as generally available with some preview evaluators and cost and monitoring features in preview; the status changes and is re-checked on the recording date. S28 is dated August 2025, before the evidence window, and is used as the supervisor's baseline position on a risk-based approach. S25 is a preprint (April 2026) and is described as one. The counting convention for a wrong statement differs from the convention in two of the research briefs and follows a simpler rule: correct plus wrong plus not found equals the number of gold facts.

Pronunciation: EIOPA is read E I O P A. NAIC is read in full: National Association of Insurance Commissioners. Foundry is read as spoken. Microsoft Foundry is read in full.

### Outstanding decisions

W1-11 (video count), W1-18 (pre-window sources), W1-19 (re-check on the recording date), W1-20 (pronunciation).

---

## Outstanding decisions

See `animated-video/plan/open-decisions.md` (W1-11 to W1-26). The most important for this document: W1-11 (video count), W1-12 (question types have no outside source), W1-17 (counting convention), W1-23 (sheet proposals).

## Terminology note for reviewers

GCS is the program's framework and is narrated as such. The sheet's phrase discovery as meta-prompting is not narrated because the literature uses the term differently (W1-13).
