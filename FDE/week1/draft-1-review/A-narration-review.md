# A. Consolidated narration review: Week 1, Draft 1

**For:** Nishchay and Vishnu (academic review of the words), and the Content team.
**Status:** internal review drafts. Gate 1, pilot acceptance and Gate 2 are pending; the intro and outro scripts await approval.

Each video is printed in viewing order: the presenter intro, the main video scene by scene (as voiced; times from the built page), then the outro voice-over. Words on screen are in each video's `Segment{N}_video_script.md`. Sources per claim are in `Segment{N}_source_attribution.md`.

## Video 1: Tokens, Windows and Long Documents

Main video: 9 scenes, 1055 words, runtime 7:51.7 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hi everyone. The insurer's chief operating officer says claims are too slow, and the first idea in the room is usually to hand a model every claim file and ask why. That sounds simple until the files are longer than the model can take, or the one clause that matters sits in the middle and gets missed. What we need is a little arithmetic and a couple of habits. We'll do the sums on a single request for the insurer, with every number on screen.

### 2. Main video

**Scene 1 (cover), 0:00.0, Tokens, Windows and Long Documents**. *Three answers before the claim files go in*

Before the insurer's claim files go anywhere near a model, we need three answers. What does the model actually receive? How much can one request hold? And does it give every part of a long file the same attention?

**Scene 2 (agenda), 0:19.4, What we will cover**. *Three questions, answered in order*

So we answer those three questions in order. First, the words every limit is counted in: token, context window and maximum output. Then how well a model holds a long prompt. And last, when the insurer's documents belong in a prompt.

**Scene 3 (bullets), 0:41.6, What this module builds**. *Four abilities, each built on the one before*

Across the week we build four abilities, each on the one before. We explain how a model behaves, find the real problem behind a request, write a prompt that says what success is, and check what comes back before anyone relies on it. Everything else rests on the first.

**Scene 4 (three_column), 1:04.6, Three words for what a model takes in**. *Limits and charges are all counted in tokens*

A model never sees words the way we do. It receives tokens, which are pieces of text: sometimes a whole word, sometimes a fragment of one, sometimes a single mark of punctuation. We rarely see the split, yet limits and charges are all counted in tokens, and every response from the model reports how many it used. The context window is the total number of tokens the model can process in one request, and the question and the answer both draw on it. The maximum output is a separate cap on how long the answer may be, and Microsoft's documentation adds that it is an upper limit and carries no promise of a response that long. Two pages with the same word count can differ in token count, so we count tokens, and never pages, when a client asks whether something fits.

**Scene 5 (artifact), 2:03.9, A token budget for one request**. *Plan the budget, then read the usage*

Microsoft publishes these limits for each model it sells directly, and as of December twenty twenty-six they differ widely. Context windows run from about one hundred twenty-eight thousand tokens to just over one million, and the cap on output runs from about four thousand to one hundred twenty-eight thousand. The same page warns that input and output allowances cannot always be used together, so we budget each request ourselves. Take an illustrative window of one hundred twenty-eight thousand. Our instructions take two thousand tokens, and the insurer's claim files take sixty thousand, so the input is sixty-two thousand. Next we reserve room for the answer. Setting the maximum output to ten thousand keeps that much of the window free for the reply. Input plus reserve comes to seventy-two thousand, which leaves fifty-six thousand as remaining room. That is the plan. Capacity is what the window can hold, and usage is what one call actually spends. Say the reply comes back at three thousand tokens. The usage report shows sixty-two thousand in and three thousand out, so it used sixty-five thousand of one hundred twenty-eight thousand. Per-token pricing charges for the tokens a call uses, so usage is the number we track on every run.

**Scene 6 (artifact), 3:41.6, Where a fact sits matters**. *Fitting inside the window is different from being used well*

Fitting inside the window and being used well inside it are different things, and the insurer's files show why. Say the bundle holds an illustrative rule on its middle pages: claims above a set amount need a second approval. We ask which approvals a large claim needs. If the model leans on the first and last pages, the answer can sound complete and still leave that rule out. Researchers saw this pattern in twenty twenty-four, in a study published in the Transactions of the Association for Computational Linguistics. They tested models with the answer placed at different points in a long input. Accuracy was highest with the answer at the start or the end, and it fell when the answer sat in the middle. That is exactly where the insurer's rule sits. So a model that can read a whole file has the capacity, and we still have no evidence about its attention. We find out by testing with the key facts placed in the middle.

**Scene 7 (numbered_list), 4:50.8, Length matters too**. *The effect depends on the model and on the surrounding text*

Position is one effect, and the length of the input is another. In July twenty twenty-five the company Chroma tested eighteen models and found answers grew less reliable as the input got longer, even when the task stayed the same. A May twenty twenty-six preprint, still awaiting peer review, tested nine models on school maths and science questions. Moving the question from the end to the middle at sixty-four thousand tokens cost one older model eighty-eight points, and a newer relative thirty-two. Three of four newer models stayed within six points, yet a different filler brought the losses back for all four. So the effect depends on the model and on what surrounds the question, and only a test on the insurer's own files tells us how ours behaves.

**Scene 8 (numbered_list), 5:48.4, When documents in a prompt work**. *Four conditions that make it a sound design*

Putting documents straight into a prompt is a sound design when a few conditions hold. The text has to fit with room to spare, as our arithmetic showed. It has to be readable text, so the model receives words and no jumble from a poor scan. The files should agree with one another, so there is one answer to find. And the question has to be answerable from what we supply. Microsoft's prompt engineering guidance recommends grounding data whenever answers must be reliable, and says that the closer the supplied material sits to the final answer, the less room there is for error. For the insurer, that points us toward a focused set of pages that bear on one question at a time, and away from handing over everything in the building.

**Scene 9 (grid_2x2), 6:43.7, Four ways a long file fails**. *Each condition has its own way of failing*

Each of those conditions has a way of failing. A file too long to fit forces a different design, one that selects the relevant passages before the model sees anything. Two versions of the same guidance, dated differently, can lead the model to quote either without telling us, so conflicts between files are a risk we look for. Poor scans and tangled formatting reach the model as noise. Confidential material raises the question of who can see what we send, and Microsoft's data privacy page for models it sells directly says that prompts and completions are not available to other customers or to model providers, and are not used to train foundation models without the client's permission. Cost and waiting time grow with every token on every call, so a prompt stuffed with paperwork is slow and dear each time it runs, and a focused prompt is quicker and cheaper on every call.

### 3. Outro voice-over (Key principles)

Everything a model receives is counted in tokens, so we plan the input and a reserve for the answer inside the window. Each call is charged for the tokens it uses, so we track usage. And a fact in the middle of a long file can be missed, so we test with key facts placed there. We worked this through on the insurer's claim files, and it holds for any long document. Now we can size a request and judge when documents belong in it.

## Video 2: Reasoning, Repeatability and Cost

Main video: 9 scenes, 1217 words, runtime 9:15.0 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hello. Once a prototype answers questions about the insurer's claims, the sponsor asks things that sound easy. Will it give the same answer every time? Would a model that thinks harder do better? What will it cost? If we guess, we either promise a consistency no model offers or watch the bill grow with every extra run. The answers come from counting tokens and running the same prompt more than once. We'll price one request for the insurer with illustrative rates as we go.

### 2. Main video

**Scene 1 (cover), 0:00.0, Reasoning, Repeatability and Cost**. *Each of the sponsor's questions has a number behind it*

Each of those questions has a number behind it, and the thinking question comes first, since a model that thinks spends tokens we never see. Those hidden tokens change how much fits in one request, what each answer costs, and how many times we can afford to test it.

**Scene 2 (agenda), 0:23.0, What we will cover**. *Thinking, variation, price, then the design decision*

So we take these questions in the order the arithmetic needs them. First come the words for a model that thinks and its hidden work. Then we ask why one request can return different answers, which decides how we test anything. With both in hand, we price one request for the insurer, and then ask whether one well-written prompt already does the job.

**Scene 3 (three_column), 0:51.6, Three words for a model that thinks**. *Hidden working, billed as output and held in the window*

Some models work through a problem before they answer. Microsoft calls them reasoning models, and the working happens in reasoning tokens that the model generates before it writes the visible reply. Those tokens never appear in the message we receive, yet Microsoft's documentation says they are billed as output tokens and they take up space in the context window. Each response reports how many were spent, so we can count them. A setting called reasoning effort tells the model how much of that working to do. The documented values run from none up to extra high and a maximum, and each model accepts only some of them. For a first estimate, Microsoft suggests reserving at least twenty-five thousand tokens for reasoning and the answer together, then tuning that room once we see what our prompts really use.

**Scene 4 (two_card), 1:52.2, Answering directly or thinking first**. *Thinking adds tokens and time that vary by request*

So thinking first changes the trade we make on every call. A model that answers directly usually responds quickly, and its cost follows the words we read. A model that thinks first spends extra tokens and extra time before it writes anything. Microsoft notes that one request can spend anywhere from a few hundred to tens of thousands of reasoning tokens, depending on how hard the problem is. So both the bill and the wait become harder to predict. Whether the extra thinking improves the answer on our task is something we measure, because more reasoning is a cost with no guarantee of a gain. You may hear the phrase hybrid reasoning model. Anthropic introduced it in February twenty twenty-five for a model that can answer straight away or think for longer, as the user chooses. It's one vendor's term, and Microsoft describes reasoning effort settings without using it, so with the insurer's team we name the setting we actually chose.

**Scene 5 (stat_hero), 3:05.5, The same prompt, a thousand times**. *Temperature zero reduces variation without removing it*

A model writes the likeliest next piece of text, one token after another, and small differences in how that happens can send the answer down a different path. A setting called temperature controls how adventurous the choice is, and turning it to zero reduces the variation without removing it. In September twenty twenty-five, Horace He, writing at Thinking Machines Lab, sent the same prompt to an open model one thousand times at temperature zero and received eighty different completions. He traced the variation to the way the server groups requests into batches, which change with load. That was an open model, so it shows what can happen without telling us what the insurer's deployment does. Microsoft's guidance on its seed setting says determinism is not guaranteed, even with a seed, and it describes the seed as a best effort. Which settings a model accepts at all differs by model, so for the insurer we read the page for the deployment in front of us.

**Scene 6 (stat_hero), 4:18.1, Judging a prompt by repeated runs**. *Agreement over five runs says more than any single answer*

Answers vary, so one run proves little in either direction. Suppose, for illustration only, we ask the same question about one claim letter five times: on what date did the insurer receive the claim? Four answers give the same date, and one gives a different one. Agreement is four out of five, which is eighty percent. That number tells us more than any single answer, and it gives us something to compare after we change the prompt. We write down the model, the version, the settings and the date of each run, since another version on another day is another experiment. And we never promise the insurer identical answers every time. We tell them how often the answers agreed in our tests, and what a person checks before anything is relied on.

**Scene 7 (artifact), 5:15.3, The cost of one call**. *Input and output tokens, each at its own rate*

Every call costs exactly what its tokens cost, which is input tokens times the input rate, plus output tokens times the output rate. Microsoft's price list quotes input and output separately, per million tokens, and the rates differ by model and deployment type. Prices change, so we check the current list on the day we quote. To show the arithmetic without a real price, suppose, for illustration only, that input costs two cost units per million tokens and output costs eight. Take one insurer request with instructions and claim paperwork: sixty-two thousand input tokens and an answer of three thousand. Input is sixty-two thousand times two, divided by a million, which is zero point one two four units. Output is three thousand times eight, divided by a million, which is zero point zero two four. The call costs zero point one four eight units. At these rates an output token costs four times an input token, and that gap matters as soon as the model starts to think.

**Scene 8 (two_number), 6:37.4, Thinking and repetition multiply the cost**. *Reasoning tokens are billed as output, and every run is paid for*

Without thinking, that request costs zero point one four eight units. Now suppose the model spends seven thousand reasoning tokens on the same request, and the visible answer is still three thousand. Those reasoning tokens are billed as output, so the output is ten thousand tokens: ten thousand times eight, divided by a million, is zero point zero eight units. Add the unchanged input cost of zero point one two four, and the call costs zero point two zero four units, about thirty-eight percent more, for an answer that looks the same length. Then comes repetition. Testing a prompt means running it many times, so twenty-five runs cost twenty-five times zero point two zero four, which is five point one units. Each run still has to fit in the window. Sixty-two thousand input tokens plus twenty-five thousand reserved for thinking and the answer makes eighty-seven thousand, which fits an illustrative window of one hundred twenty-eight thousand tokens with forty-one thousand to spare.

**Scene 9 (two_card), 7:57.4, When one prompt may be enough**. *Start simple, and add complexity when the problem demands it*

Before we build anything bigger than a prompt, we ask whether a well-written prompt already does the job. Anthropic's engineering guidance from December twenty twenty-four recommends finding the simplest solution possible and increasing complexity only when needed, and says that for many applications a single model call, with retrieval and examples, is usually enough. A prompt may be enough when text goes in and text comes out, when one step does the work, when a person reviews the result, and when the volume is one a person could review. We need more when the answer depends on live data no prompt can hold, when the work needs actions across several systems, or when the volume is far beyond what any reviewer could check. These are signals to weigh, and a problem need not show all of them. Weighed for the insurer, the answer is still open. Reading one claim letter for a handler looks like a prompt's job, while tracking every claim across the insurer's systems needs more. We don't yet know which part is slow, so finding out comes first.

### 3. Outro voice-over (Key principles)

When a model thinks, it spends tokens we never see, billed as output and taking window space. Answers vary between runs, even at temperature zero, so we judge a prompt by how often runs agree. Each call costs its tokens at their own rates, and thinking and extra runs multiply the bill. One good prompt comes first, and complexity waits for a reason. We priced one claims call for the insurer, and the sums work for any model request. We measure before we promise consistency or a budget.

## Video 3: Finding the Real Problem Behind a Vague Request

Main video: 9 scenes, 1242 words, runtime 9:08.6 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hi. Picture the first morning on the insurer's project. The request is one sentence: claims are too slow, and the board wants an AI solution this quarter. There are no numbers, no process map and no named owner. If we start building from that, we'll solve a problem nobody has confirmed. A short list of good questions fixes most of it, along with the habit of writing down what we don't know yet. We'll write those questions for the insurer's chief operating officer.

### 2. Main video

**Scene 1 (cover), 0:00.0, Finding the Real Problem Behind a Vague Request**. *Four statements, and none of them says what to fix*

Written out in full, the chief operating officer's request makes four statements. Claims are too slow. Complaints are rising. The regulator has started asking questions. And the board wants an AI solution within the quarter. Each one sounds like a fact, and none of them yet tells us what to fix.

**Scene 2 (agenda), 0:26.4, What we will cover**. *From the gaps in the request to the questions that fill them*

Seeing those gaps clearly takes a few steps, and they follow the order a client conversation needs. Three words come first: discovery, stakeholder and executive sponsor. Then each gap in the request becomes a question, and we separate the result the client wants from the method it has named. Last, we prepare the sponsor interview and the four kinds of question we'll ask in it.

**Scene 3 (three_column), 0:58.0, Three words from client work**. *Discovery comes first, and everyone it touches has a stake*

Those three words give the whole team one vocabulary, and a team that means different things by sponsor ends up arguing about the wrong thing. Discovery is the work of finding out what problem a client really has before anyone proposes a solution, and it comes first. A stakeholder is anyone affected by the problem or by what we build. For the insurer that includes the chief operating officer, the board, the regulator, the people who handle claims and the policyholders who make them. The executive sponsor is the stakeholder who owns the outcome and usually funds the work. Here the chief operating officer is the closest we have to one, and we say closest because the request names no owner. Finding out who truly owns the problem is part of discovery. These words shift a little between organisations, so early on we ask each person what they mean by them.

**Scene 4 (artifact), 2:05.1, What the request leaves open**. *Each statement leaves a question we write down and leave open*

So each of the four statements leaves open a question that a careful engineer asks first, so we write each one down. Too slow compared with what, and for which claims? Rising complaints about what: the delay, or something else? What exactly has the regulator asked? And is an AI solution the answer, or only the first idea someone had? Three things are missing altogether: there are no numbers, no description of the process, and no named owner. We write every gap as an open question and leave its answer blank. Any number or cause we supplied now would be ours and no one else's, and the client would hear it back as if it were theirs.

**Scene 5 (stat_hero), 2:56.8, A request is a starting point**. *Practitioners name a misunderstood problem as a leading cause*

Requests like this one arrive vague all the time, and practitioners have described what leaving them vague costs. In August twenty twenty-four, RAND Corporation published interviews with sixty-five experienced AI engineers and researchers, fifty from industry and fifteen from academia, each with at least five years building AI models, about why AI projects fail. The first of the root causes they named was business leaders misunderstanding or miscommunicating the problem the AI is meant to solve. They described models optimised for the wrong measure, and tools that didn't fit the real workflow. These are practitioners' accounts of what they've seen, so the finding tells us what practitioners associate with failure, and it doesn't measure how often projects fail. For the insurer it settles one point: a confident request from a senior person is still a starting point, and our first job is to understand the problem it tries to describe.

**Scene 6 (two_card), 4:10.2, Result wanted, method proposed**. *The board named a method and a deadline, and no result*

Even a well-understood problem carries more than one expectation, and each stakeholder wants something different from the work. The board's sentence asks for an AI solution within the quarter. That names a method and a deadline, and it says nothing about the result. So we ask what would have to be true for each stakeholder to call this a success. Picture three possible answers, as examples only. The chief operating officer may want claims settled faster. The regulator may want evidence that complaints are handled properly. The people who handle claims may want less rework. Those are three different results, and one tool can serve one of them well and the others badly. We write each expectation down in the stakeholder's own words, with their name, and mark which ones we heard directly and which ones we're still guessing. At this stage, every one of them is a guess.

**Scene 7 (flow), 5:20.1, Preparing the sponsor interview**. *Prepare, ask, listen, write up, and go round again*

Turning those guesses into things we've heard starts with the executive sponsor interview, our first and most valuable conversation, and it needs preparation. We read what is public about the insurer, so we don't spend the sponsor's time on basics, and we list what we most need to learn: the process, the measures, the owner, what has been tried, and what a good outcome would look like. When we ask for the meeting, we agree how long we have and say what we'll do with what we hear. During the conversation we listen for words that carry unexamined weight, like slow, and for the names of people who can show us the process. Within the day we write up what we heard, marking facts, opinions and guesses apart, and send the sponsor a short summary to correct. Their corrections and the names they gave us shape the next conversation, so the routine goes round again.

**Scene 8 (grid_2x2), 6:22.5, Four kinds of question**. *Each kind of question answers a different gap in the request*

The list of what we need to learn becomes questions, and four kinds carry most of an interview, each one suited to a different gap in the request. The request has no description of the process, so it calls for an open question, which invites the client to tell the story in their own words. The request leans on the word slow, so it calls for a probing question, which follows something just said and goes one level deeper. The request has no numbers, so it calls for a quantifying question, which turns a word into a number: how many, how long, how often. And the request names no owner, so it calls for a confirming question, which says back what we understood and asks whether it's right, catching our misreading while the person is still in the room. These four are a working set, and none of them assumes the answer.

**Scene 9 (artifact), 7:23.7, A first conversation with the sponsor**. *An illustrative exchange, then the question set we take in*

It helps to rehearse the first minutes of that interview, told as an illustration. None of the answers in it is a fact about the insurer. We open by asking the chief operating officer to walk us through what happens from the moment a claim arrives to the moment the policyholder hears back. The answer is that it's slow everywhere, which is a feeling, so we probe it: which claims feel slowest, and slow compared with what? Slower than customers expect, we hear, and complaints are up. That's still a word without a number, so we quantify: how many claims arrived last month, and how long did a typical one take? The answer is that they'd have to find out, and that goes down as an open question, never as a guess. Then we say back what we think we've understood: the deadline comes from the board and the request from the sponsor, so is that right, and who owns the result? Partly, comes the answer, and the owner needs more thought, so the owner gap stays open. That rehearsal gives us the question set we take into the real interview with the sponsor. It runs from open to probing, to quantifying, to confirming, so the sponsor tells the story in their own words before we narrow it, and every question asks for information and assumes none. Each answer goes on the page as heard, marked fact, opinion or guess, and the blanks stay blank until someone can show us the number.

### 3. Outro voice-over (Key principles)

Every gap in a vague request becomes a written question. We record what each stakeholder wants in their words, marked as heard or as our guess. The sponsor interview runs the same way each time: prepare, ask, listen, write it up and send it back. Each kind of question fills one gap without assuming the answer. We built this for the insurer's chief operating officer, and it fits any vague AI request. The first meeting ends with fewer guesses and a list of what's open.

## Video 4: From Symptoms to a Testable Hypothesis

Main video: 10 scenes, 1265 words, runtime 9:11.3 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hey everyone. After a first conversation with the insurer, our notes are full and one word keeps coming back: slow. It's tempting to pick the most plausible cause and start fixing it. If that guess is wrong, we spend weeks speeding up a step that was never the problem. So we treat every cause as a guess we can test, with a note on what would prove it wrong. We'll take one guess about the insurer's claims and turn it into something we can check.

### 2. Main video

**Scene 1 (cover), 0:00.0, From Symptoms to a Testable Hypothesis**. *Our notes say slow, and nothing yet says where.*

Nothing in those notes says which step of a claim is slow, or what makes it slow. So before anything gets fixed, we sort what we saw from what we only heard, and write the guess in a form the evidence can test.

**Scene 2 (agenda), 0:16.9, What we will cover**. *From sorted notes to the raw material of a prompt*

We take things in the order the work itself runs. The notes get sorted first, because everything rests on them. Then we pull the symptom apart from its possible causes, and one cause becomes a hypothesis with evidence and a baseline. What stays unknown becomes an open question, and with a model's help the answers feed a prompt.

**Scene 3 (three_column), 0:43.2, Sorting what we heard**. *Three kinds of statement, three levels of trust*

Discovery is the early work of finding out what a client needs, and its notes hold three kinds of statement, each deserving a different amount of trust. An observation is something we saw or measured ourselves, such as the dates we read in a claim file. Something we were told comes from a person who knows the work, such as the chief operating officer saying claims are slow, and we take it seriously without having checked it yet. An assumption is something we treat as true that nobody has checked, such as every claim following the same path. We keep the three apart, because a statement repeated in a meeting can start to feel like an observation by the end of it. On the insurer's project, slow is something we were told. It is where the work starts, and nothing in our notes yet says where it comes from.

**Scene 4 (two_card), 1:42.9, A symptom and its possible causes**. *One chain of whys, or several branches to test*

Slow is a symptom, a visible sign that something is wrong, and a cause is whatever produces it. The Five Whys is a questioning habit from manufacturing problem-solving. We ask why, take the answer, and ask why again, to get past the first explanation we hear. Five is a common starting point, never a required count. A paper in BMJ Quality and Safety in twenty seventeen, writing about root cause analysis in healthcare, argues that the method follows a single chain of reasons, oversimplifies the problem, and should not be used for those healthcare reviews at all. A slow claims process can have several causes at once, so we keep the habit of asking why and let the answers branch. For illustration only, claims might wait for a second review, wait for documents from the claimant, or queue while a file passes between teams. Each answer to a why is a hypothesis, and we test it against evidence before we ask the next why.

**Scene 5 (artifact), 2:58.7, A hypothesis that can be wrong**. *One branch, written so the evidence can refute it*

So we take one branch and turn it into a hypothesis, a proposed explanation that we can test. Suppose, for illustration only, that the chief operating officer mentioned a review stage when we asked about delays. So we propose that claims wait for a second review before payment. It earns its place by saying what evidence would confirm it and what evidence would refute it. It is confirmed if claims wait longest at that review, once we can see how long each stage takes. It is refuted if the long wait sits at another stage, or if the review turns out to be quick. We also write down our confidence, and here it is low, since one conversation produced it. A hypothesis that no evidence could refute tells us nothing, and one that sounds certain is a conclusion we have not earned. So until the evidence arrives, we never report it as the cause.

**Scene 6 (numbered_list), 4:07.4, The baseline we ask for**. *A measured starting point, asked for before anything changes*

Evidence needs a starting point, and in delivery work that starting point is called a baseline, how the process performs today, measured before anything changes. For the review hypothesis, we would ask the insurer for the time each claim spends at every stage, from the first report to payment. We would ask for it split by claim type, since a simple claim and a disputed one rarely move at the same speed. We want recent months, taken from the insurer's own records. We do not guess these numbers, and no figure reaches the client until their records supply it. If the records do not exist, collecting them is the first job. Without a baseline, a later report that claims got faster is a story, since nobody can say what they got faster than.

**Scene 7 (two_card), 5:05.1, An assumption tested by discovery**. *A government team checked its own guess about the slow step*

A government team in the United Kingdom faced the same question about a different process, and published what it found. In December twenty twenty-six, the Local AI Incubation team in the Ministry of Housing, Communities and Local Government reported interviews and a survey with nine local housing authorities, run in June and July twenty twenty-six. The team had assumed that matching a household to a property was the slow, error-prone step in temporary accommodation. That turned out to be only partly true. Matching was mainly a problem at scale, and for many authorities it was not the main pain point. Fragmented systems, patchy property data and heavy paperwork were all confirmed as obstacles. The assumption was reasonable, and the interviews separated the part that held from the part that did not. For the insurer, our second review sits in exactly that position, a reasonable guess that is still waiting for its evidence.

**Scene 8 (numbered_list), 6:18.0, What we do not know yet**. *Open questions and assumptions, kept where everyone can see them*

Whatever we have not established goes on a list of open questions, each with the reason it matters and the person who could answer it. For the insurer, one open question is whether handling times are recorded at every stage, and someone who runs the claims system could answer it. We keep assumptions on the same list, marked as assumptions, so nobody mistakes them for findings. A stakeholder is anyone at the client whose work or decisions the project affects, and a discovery summary they can rely on carries three things: the hypothesis with its confidence and evidence, the facts about the client that we have verified, and the questions that are still open. Anything we cannot trace to a person, a file or a measurement stays out of it, so its readers can see what is solid, what is still a guess, and what we will do next to firm it up.

**Scene 9 (two_card), 7:19.6, Where a language model helps**. *Help with preparation and processing; the conversations stay ours*

A language model can help us prepare for discovery and process what we collect. It can draft interview questions for us to edit, point out gaps in our notes, summarise a transcript, and propose hypotheses worth testing. It cannot replace the conversations, since it knows nothing about this insurer beyond what we give it. If we ask it why insurance claims are slow, it returns a fluent list of causes that are common across the industry, and a general cause is no evidence about this claims process. So every suggestion becomes a candidate to test, we check what a transcript summary left out, and we ask what the client allows us to send to a model, since interview notes can be confidential.

**Scene 10 (flow), 8:12.9, Discovery answers become a prompt**. *What we gathered decides what the prompt can say*

So everything we gathered ends up as the raw material of a prompt, the instructions we give a model when it does part of the work. The goal comes from what the client wants to happen, and for the insurer that means claims that move faster. The context comes from what we have checked, the facts about the claims process, the hypothesis and its confidence, the open questions, and the files that bear on them. The definition of success comes from the measures we agreed, starting from the baseline we asked for. A model cannot supply what the client never told us, so a thin interview produces a thin prompt, however well that prompt is written. With a hypothesis, its evidence and a baseline in hand, most of the prompt is written before anyone types a word.

### 3. Outro voice-over (Key principles)

Every note is something we observed, were told or assumed, and each earns its own level of trust. Slow is a symptom, so we branch the possible causes and keep each one a hypothesis. Each says what would confirm it and what would refute it, and stays a guess until evidence arrives. Then we ask for a baseline from the client's records. We tested this on the insurer's second review, and it carries over to any slow process. A cause gets reported once the evidence backs it.

## Video 5: Writing a Prompt That Says What Success Is

Main video: 9 scenes, 1167 words, runtime 8:42.0 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hi everyone. Most of us have written a prompt like this one: look at these claim files and tell me why claims are slow. The model will answer fluently, and quietly decide for itself what slow means, who the answer is for and what to do when the files say nothing. Those decisions belong to us. Three short headings, the goal, the context and what success looks like, are enough to take them back. We'll rewrite that one prompt for the insurer and compare the two.

### 2. Main video

**Scene 1 (cover), 0:00.0, Writing a Prompt That Says What Success Is**. *One vague prompt, and what a model must guess to answer it*

The prompt about slow claims comes straight from the insurer's chief operating officer, typed as an instruction, and it is the one we rewrite. So the first question is a practical one: what would a model have to guess before it could answer it?

**Scene 2 (agenda), 0:19.1, What we will cover**. *From the guesses a prompt leaves to a prompt we can check*

So we remove those guesses in the order a careful engineer would. First we name the three decisions a prompt has to make, and then we see what leaving them open costs us. Next we write each decision for the insurer's prompt, and we finish by judging an answer and placing the prompt in a model call.

**Scene 3 (three_column), 0:42.6, Goal, Context and Success**. *Three decisions a prompt makes on purpose, called GCS*

Goal, Context and Success is the pattern we use to write a prompt, and we call it GCS for short. The goal states the result we want, in a sentence the sponsor, the person who asked for the work, would recognise as their own. The context gives the model what it cannot know alone: who the answer is for, the situation, the facts we have verified, and the material it may use. Success says what a good answer looks like, in terms we can check. The pattern is ours, and the advice behind it is widely shared. Microsoft's, OpenAI's and Google's prompting guides all ask for clear instructions, relevant context and a stated format. Anthropic's guidance goes further and asks for success criteria, and a way to test against them, before we refine any prompt.

**Scene 4 (artifact), 1:43.6, What a vague prompt leaves open**. *The model fills every unstated requirement with a guess*

A model reading that one sentence meets four gaps, and it fills each one with a guess of its own. It has to guess what slow is measured against: a target, last year, or another insurer. It has to guess which files count, and which pages of them, who reads the answer and in what form, and what to do when the files say nothing. Researchers at Carnegie Mellon University studied exactly this in a preprint posted in May twenty twenty-five and revised in April twenty twenty-six. Testing several versions of two model families, they found that prompts which left requirements unstated were about twice as likely to get worse when the model or the prompt changed. Simply listing every requirement did not reliably fix it. A separate preprint on text classification, first posted in February twenty twenty-six, found that results varied more when prompts left the task underspecified. For the insurer, a prompt that works today can drift tomorrow, so we choose which requirements to state, and then we test.

**Scene 5 (grid_2x2), 3:02.2, Context that earns its place**. *The reader, the facts, the limits and a way out*

Context is where most of the writing lives, and each piece is there because something goes wrong without it. We say who the answer is for, because a note for the regulator and a note for a claims handler are different pieces of writing. We supply the facts we have verified and the pages it may use, so it works from the client's own pages. We state constraints, such as using only the supplied text and keeping the answer to a stated length. And we give the model an out, a sentence telling it to answer not found when the pages do not say. Microsoft's prompt engineering guide recommends that out as a way to help a model avoid false answers. It reduces them and guarantees nothing, which is why every answer still gets checked.

**Scene 6 (two_card), 3:59.1, Two kinds of criteria**. *One kind steers the model, the other judges what it returns*

Success is the part of a prompt that is easiest to leave out, and it is the part that makes a prompt testable. A success criterion in a prompt tells the model what to aim for: the form, the length, what each statement must rest on, and what to do with the unknown. For the insurer, one criterion might be that every statement about the claims process cites the supplied text, and that anything the text does not support goes on a separate list, marked unknown. Acceptance criteria are a separate instrument. People set them, usually with the client, they decide whether an answer passes, and they can carry numbers the client has agreed to. So the prompt's criteria steer the model, and acceptance criteria let us judge what it returns.

**Scene 7 (two_card), 4:56.6, The insurer's prompt, rewritten**. *The same request, with its goal, context and success stated*

With those pieces in hand, we can rewrite the insurer's prompt and compare it with the one we started from. The rewrite is illustrative, and it holds no facts about the insurer. The goal comes first: list the stages a claim passes through, as the attached files describe them, and say where the files themselves report delay. The context follows: the answer is for the chief operating officer early in the engagement, the model may use only the pages we attach, and it answers not found when they do not say. The success criteria close it: every statement cites its page, unsupported statements go on a list marked unknown, and the answer fits on one page. The rewrite asks a smaller question than the original, and that is deliberate, because it is a question we can check. Each part also has a home in discovery, the interviews and reading we do before we build anything. What slow means to the sponsor sharpens the goal. The files the client agrees to share become the context. How the sponsor wants findings presented shapes success. Until discovery supplies them, they sit in the prompt as marked placeholders, and the prompt tells the model to leave them alone.

**Scene 8 (artifact), 6:28.1, Reading an answer against the need**. *A fluent answer can still fail the criteria we set*

A fluent, well-formed answer can still miss the point, so we read what comes back the way the client would. We ask three things of it. First, whether it answers the question we agreed, at the level the sponsor needs. Second, whether every statement rests on the attached pages. Third, whether it separates what the files state from what the model inferred. Suppose, for illustration only, that the answer lists four causes of delay, each in confident prose, and the attached pages contain no timing data at all. It also answers a bigger question than the one we asked, naming causes where we asked for stages. That answer is well written, and it fails our criteria, since the model inferred the causes and nothing marks them as such. Reading against the success criteria finds the failure in seconds, and reading for fluency would have passed it.

**Scene 9 (artifact), 7:35.0, Where the prompt sits in a model call**. *Instructions and input travel as separate parts of one call*

On Microsoft's own platform, Microsoft Foundry, a prompt like this one travels inside a model call, and some pages still use its old name, Azure AI Foundry. The call names a deployment, which is a model made available inside a Foundry project, and it carries standing instructions and the user's input as separate parts. The Foundry portal has a playground where we can try a prompt by hand, and we can make the same call from code with Microsoft's Python library for projects. So the rewritten prompt now has somewhere to go. The goal, the rules from the context and the success criteria are standing guidance, so they travel as the instructions, a developer or system message. The question and the attached pages travel as the user's input. OpenAI's guidance gives developer messages priority over user messages, which is why our criteria belong there.

### 3. Outro voice-over (Key principles)

A good prompt decides the goal, the context and what success looks like, on purpose. Leave them out and the model guesses, and guesses break when the model or the prompt changes. Context, constraints and a way to say not found narrow what it can invent. Success criteria steer the model, and acceptance criteria let a person judge the answer. We rewrote the insurer's claims prompt this way, and any client prompt takes the same headings. Each answer now gets checked against what we said success is.

## Video 6: Why a Fluent Answer Can Still Be Wrong

Main video: 9 scenes, 1134 words, runtime 8:27.9 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hello. A model hands us a tidy summary of how the insurer handles a claim. Every sentence reads well, and nothing in it says which parts are true. Courts have already sanctioned filings that cited cases which never existed, and a client who acts on a made up step pays for it too. Checking is less work than it sounds. We break the answer into small facts and hold each one against something verified, using the insurer's summary.

### 2. Main video

**Scene 1 (cover), 0:00.0, Why a Fluent Answer Can Still Be Wrong**. *Four statements, and nothing says which are true.*

The model's summary of how the insurer handles a claim is illustrative, and every sentence in it sounds settled. It makes four statements in three sentences. Before the claims team acts on any of them, we want to know which are correct, which are wrong, and which the model made up.

**Scene 2 (agenda), 0:22.6, What we will cover**. *Words first, then cases, then the summary itself*

Answering that takes three words of vocabulary and a look at what unchecked answers have already cost. Then we split this summary into small facts, sort each one against facts the insurer has verified, weigh the limits of that standard, and set the checking beside the software testing we already do.

**Scene 3 (three_column), 0:45.9, Three words for checking output**. *Hallucination, gold set and atomic fact*

A hallucination is a statement a model produces that reads fluently and is wrong, or reads fluently and has nothing behind it. A survey published in twenty twenty-three by researchers at the Harbin Institute of Technology and Huawei separates two kinds: answers that conflict with facts about the world, and answers that drift from the instructions or the material we supplied. The second kind matters most on client work, because we hand the model the client's files and expect it to stay inside them. A gold set is a collection of facts about the client, each checked by someone who knows the client's files, and kept as the standard we measure answers against. An atomic fact is one small statement that we can check on its own, such as who approves a payment. Those three words let us say exactly how an answer went wrong.

**Scene 4 (two_card), 1:47.7, Likely words and true statements**. *A sentence can fit the pattern and still be false*

Why would a model write a fraud panel into the summary when the insurer's files never mention one? A model writes the likeliest next words, and likelihood measures how well words fit what usually comes next in text like this. The sentence sounds like claims handling in general, so it fits. Truth for this insurer is a separate matter, and only the insurer's files and its people can settle it. The gap widens when the files are silent, and the model fills the silence with something plausible unless our prompt allowed it to say the answer was not found. So a confident tone tells us nothing about accuracy, and a fluent answer stays a guess until someone checks it against something known.

**Scene 5 (two_card), 2:39.1, What unchecked output cost**. *Two documented cases, then our narrower conclusion*

That gap has already cost people money and standing. In February twenty twenty-six the United States Court of Appeals for the Tenth Circuit ruled in Amarsingh against Frontier Airlines. The appellant, an attorney representing herself, submitted arguments that cited seven cases the court could not find and attributed to two real cases quotations they do not contain. She told the court she had used ChatGPT and had not checked the results. The court ordered her to pay one thousand dollars to Frontier toward its legal costs and sent its decision to the attorney disciplinary authority in Maryland. In October twenty twenty-five, Deloitte Australia agreed to repay the final instalment of a government contract. Its report for the federal employment department carried references to works that do not exist and a made-up quotation from a court judgment. The corrected version disclosed the use of a generative AI tool. Those are the confirmed facts. Our conclusion is narrower: a statement we cannot trace to something verified cannot be relied on, whoever wrote it.

**Scene 6 (artifact), 4:01.4, Splitting an answer into facts**. *Four atomic facts in three sentences*

To check the summary we first split it into atomic facts, since a sentence can be half right. The first sentence holds one fact: claims are logged when a loss is first reported. The second holds two, that a handler checks the policy cover and that the claims manager approves every payment, and each can be right or wrong without the other. The third holds one more, about a fraud panel. A twenty twenty-three paper introduced a measure called FActScore, which gives the share of an answer's atomic facts that a reliable knowledge source supports. On biographies written by models of that time, ChatGPT reached fifty-eight percent. That figure describes biographies and twenty twenty-three models, and tells us nothing about our own model. Splitting is a judgment, and two reviewers may split a sentence differently, so we write down our rule for splitting and apply it the same way every time.

**Scene 7 (grid_2x2), 5:10.1, Sorting facts against a gold set**. *Correct, wrong, made up, and not found*

Each fact then goes against the gold set, which for this illustration holds four facts the insurer's claims staff have verified. A statement is correct when it matches a verified fact, and the first two match. A statement is wrong when it contradicts a verified fact. The insurer's handlers approve payments up to their own limit, so a claims manager approving every payment is wrong. A statement is made up when neither the verified facts nor the client's files support it, and no file mentions a fraud panel. The fourth label runs the other way. A verified fact is not found when the answer never mentions it, and the summary never says the handler requests missing documents. Wrong and made up are the two ways this answer hallucinated, and not found is the way it fell short, which matters as much when the chief operating officer needs the whole picture.

**Scene 8 (numbered_list), 6:15.1, What makes a gold set useful**. *How we build it, and where it falls short*

That sorting is only as good as the gold set behind it, so how we build the set matters. The facts come from the client's own files, checked by someone who can judge them, ideally a person who works in the claims process. Each fact is small enough to check alone. No universal number says how many facts are enough: a small set exposes obvious failures, and telling whether a change to the prompt helped needs more. Gold sets also have limits. Two reviewers can disagree about a fact. Facts go stale: if the insurer changes its payment authority limits, the third fact in our set changes with it. A set reflects only what its builders thought to ask. And a prompt tuned until it scores well on one set may have learned that set, so we keep some facts aside and never tune against them.

**Scene 9 (two_card), 7:18.9, Testing and evaluating**. *Two different questions, both needed on one project*

Checking answers this way sits beside software testing, and the two answer different questions. Software testing checks that code does what its specification says, and we fix the expected result in advance. Evaluating a model's output asks whether answers are good enough when the output varies from run to run and no single wording is the only correct one. Microsoft's Well-Architected guidance on testing and evaluating AI workloads, updated in October twenty twenty-five, treats them as separate processes that use distinct datasets, and says they are coupled in practice. On the insurer's project that means two sets of checks on the same feature. Unit tests confirm that the code fetches the correct claim files and returns the summary in the agreed format. The gold set scores what the summary says. A summary that passes both is one we can put in front of the chief operating officer.

### 3. Outro voice-over (Key principles)

A fluent answer stays a guess until we check it. So we break it into small facts and sort each one as correct, wrong or made up. We hold those facts against a gold set from the client's own files, checked by someone who knows the work. And a feature needs software tests and this check of its answers. We did this with the insurer's claims summary, and it works on any answer we hand a client. A polished answer earns trust once it passes the check.

## Video 7: Scoring Answers Against Verified Facts

Main video: 10 scenes, 1343 words, runtime 9:50.2 as voiced. Intro about 30 s and outro about 35 s come in addition.

### 1. Intro (presenter, on camera)

Hi everyone. The sponsor reads a few of the model's answers about the insurer's claims and asks a fair question: are these good enough? Mostly right is the honest reply, and it helps nobody decide whether to go live. We need numbers a sponsor can hold us to, and two of them do most of the work. We'll score one answer about the insurer against a set of verified facts, statement by statement, and see what changes when the prompt improves.

### 2. Main video

**Scene 1 (cover), 0:00.0, Scoring Answers Against Verified Facts**. *One answer, ten verified facts, two questions*

We have one answer the model gave about the insurer's claims process, and a gold set of ten facts that someone who knows that process has checked. Two questions decide whether the answer is any use. How much of what it says is right, and how much of what we needed does it actually say?

**Scene 2 (agenda), 0:23.1, What we will cover**. *Define, score, set the bar, check, then count the cost*

Those two questions have names, so we define them first, along with the pass mark that says how much is enough. Then we score the answer by hand, one statement and one fact at a time. With numbers in hand we set the bar by the risk of the use and check the answer before it leaves us. Last comes what the checking costs and what the scores tell us to change.

**Scene 3 (three_column), 0:51.4, Three words for scoring facts**. *Two fractions and the level we agree is enough*

Each question becomes a fraction once we decide what we count and what we divide by. Precision asks how much of what the answer stated is right, so it divides the correct statements by every statement the answer made. Recall asks how much of what we needed the answer delivered, so it divides the same correct statements by every fact in the gold set, which is the list of facts a knowledgeable person has verified. A pass mark is the level of each that the people responsible agree, in advance, is good enough for a stated use. The two measures pull apart. An answer that states one thing, correctly, has perfect precision and almost no recall. An answer that states everything it can think of may score well on recall and badly on precision. The sponsor needs both, because a claims decision can go wrong on a false statement or on a missing one.

**Scene 4 (artifact), 1:56.2, Classifying every statement**. *Eight statements, each matched against the gold set*

So let's score one answer, and every count in it is illustrative. The gold set holds ten verified facts about the insurer's claims process, and the answer makes eight statements. We take each statement in turn and look for the verified fact it matches. Six statements match a fact and say what the fact says, so they are correct. One statement matches a fact but says the opposite, so it is wrong. One statement matches nothing in the gold set or in the insurer's files, so it is made up. Six plus one plus one gives eight, and every statement has exactly one label. Precision puts the six correct statements over all eight that the answer made, which is seventy-five percent. The wrong statement and the made-up one both sit in the denominator, since the sponsor would have read them too.

**Scene 5 (artifact), 3:00.6, Classifying every verified fact**. *The same answer, counted from the gold set*

Recall counts from the other side, so now each of the ten verified facts gets a label of its own. Six facts were stated correctly, and they are the same six that made the correct statements. One fact was contradicted by the wrong statement. We count it once, as contradicted, and we count that statement once, as wrong, so a single error never turns into two missing facts. Three facts never appear in the answer at all, so they are not found. Six plus one plus three gives ten. The made-up statement has no fact to its name, which is why it lowers precision and leaves recall untouched. Recall puts the six correct facts over all ten in the gold set, which is sixty percent.

**Scene 6 (two_card), 3:56.2, What the two numbers say**. *Seventy-five and sixty percent describe different failures*

Seventy-five and sixty percent describe two different failures in the same answer. Precision says that one statement in four cannot be trusted as it stands. Recall says that four in ten of the facts we needed are missing or wrong, so the answer is incomplete however confident it sounds. A preprint from April twenty twenty-six on recall in long-form answers reported that existing evaluation methods mainly check precision, and that the models it tested did substantially better on precision than on recall. That matches what a sponsor hears in practice. Mostly right is a statement about precision, and the facts an answer leaves out can be the ones a claims decision turns on.

**Scene 7 (two_number), 4:49.7, A revised prompt, a second run**. *Both numbers rose, and one run on ten facts proves little*

Suppose we revise the prompt and run it again on the same gold set. The new answer makes nine statements: seven correct, one wrong and one made up. On the gold set's side, seven facts were stated correctly, one was contradicted and two were not found. Precision is seven out of nine, about seventy-eight percent, and recall is seven out of ten, which is seventy percent. Both rose, and the wrong statement and the made-up one are both still there. So the gain is one more fact stated correctly, which is a single fact on a single run. Answers vary from run to run, and that variation can hide a real gain or fake one. A prompt can also be tuned until it fits these ten facts and fails on the next ten, and a change that fixes one error can create another. So we repeat each run, keep some facts aside that the prompt was never tuned on, and compare which errors changed.

**Scene 8 (two_card), 6:00.3, How good is good enough**. *The pass mark follows the risk of the use*

Deciding which number counts as good enough has no universal answer, since the level depends on the risk of the use, and the people who carry that risk set it. A description of the insurer's claims process sent to a regulator justifies a far stricter bar than an internal summary used to prepare interview questions. For the first, a single made-up statement may rule the answer out whatever the percentages say. The European insurance supervisor, EIOPA, in an opinion of August twenty twenty-five, takes a risk-based and proportionate approach to AI governance and sets no numeric pass mark. In the United States, the National Association of Insurance Commissioners adopted a model bulletin on insurers' use of AI systems in December twenty twenty-three, and its adoption map of the first of April twenty twenty-six listed twenty-five jurisdictions. Which rules apply depends on where the client operates, so we write the pass mark down with the client before the run, tied to the use.

**Scene 9 (flow), 7:15.0, Review before an answer leaves our hands**. *Trace it, remove what cannot be traced, sign and keep the trail*

Scores tell us how a prompt performs on a gold set, and they say nothing certain about the particular answer we are about to send. So before an output leaves our hands, a person checks it against the insurer's files. We trace each statement to the page that supports it. In the second run's answer, seven statements trace cleanly. The wrong statement traces to a page that says otherwise, so we correct it from that page or remove it, and the made-up statement traces to nothing, so we remove it or mark it unknown. The person who checked then says so by name. For a regulated client we also keep the trail, which is the prompt, the files, the model and its version, and the date, so the answer can be explained later. It adds a step, and the step is what lets us stand behind the answer.

**Scene 10 (artifact), 8:15.7, What checking costs and what to change**. *Price the runs, then let the labels choose the fix*

Every round of checking costs tokens, so we price it before we promise it to the sponsor. Suppose, for illustration, that each question in a pass costs about zero point two zero four units, and a pass asks all ten questions. That is two point zero four units a pass. Trying five versions of the prompt and running each three times makes fifteen passes, which comes to thirty point six units. Small here, and it grows with every extra question, version or page of prompt. Microsoft Foundry reports token counts with every response, and as of December twenty twenty-six its evaluations were generally available, with some evaluators and its cost and monitoring features still in preview. The labels then tell us what to change. Made-up statements call for tighter sources and explicit permission to say a fact is unknown. Wrong ones call for better context, and facts not found call for a clearer statement of what a complete answer holds. For the insurer's second run, that points to one decision. The answer does not go to a regulator as it stands, the next version of the prompt tightens its sources and lists what a complete answer covers, and we run that version three times before we call it better.

### 3. Outro voice-over (Key principles)

Precision is the share of what the answer said that is correct, and recall, the share of verified facts it found. Each catches a different failure. A wrong statement counts once, and its fact counts once, and one run proves little. The pass mark follows the risk, agreed before the run, and each label points to a fix that costs another round. We scored the insurer's answer this way, and any client gold set works the same. So the sponsor gets numbers to hold us to.
