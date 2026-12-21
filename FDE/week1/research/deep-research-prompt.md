GOAL

Produce a research brief that gives a curriculum team the evidence to teach one unit of the AI Forward Deployed Engineer Program: every conceptual topic explained, evidenced and illustrated, every learning outcome supported, and every claim in the unit's own wording checked against sources. Stop when each conceptual topic has at least three retrieved sources, one of them primary, or when you have read 60 sources, whichever comes first, and list what you left unread. When sources disagree, or the evidence contradicts how the unit frames a topic, report what the evidence says and record the conflict in section 9. State only facts you retrieved. A claim you cannot source belongs in section 9, not in the body.

CONTEXT

Research date: 18 December 2026
Every recency rule below counts back from this date. Use it, not your own sense of today.

Unit under research:
- Course and stage: Course 1, Goal-oriented Prompting for Agents; Stage 1: goal-oriented prompting
- Unit: Week 1, Prompting, Discovery and Evaluations
- Learning outcomes:
    1. Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting (Stage 1) is enough.
    2. Understand goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success, and run them on a Foundry model.
    3. Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt (discovery as meta-prompting).
    4. Learn how to evaluate LLM outputs against a gold set using fact-level precision and recall, and how to identify hallucinations before outputs are shared.
- Topics and subtopics:
    1. How LLMs behave in real work
    - long context: cost and lost details
    - documents in the prompt: when it works, when it breaks
    - reasoning vs non-reasoning vs hybrid models
    - non-determinism
    - token cost of a task

    2. Client discovery
    - vague client briefs
    - the executive sponsor interview
    - discovery question types: open, probing, quantifying, confirming
    - symptoms vs root causes
    - Goal-oriented prompting (GCS)
    - the GCS pattern: goal, context, success
    - from discovery answers to a GCS prompt
    - plain prompt vs GCS prompt
- Technical ecosystem:
    Microsoft Azure: Microsoft Foundry (model deployments), Azure ML
    Development: Python, VS Code, Claude Code
- Hands-on context (taught elsewhere in the unit; research only what the concepts need from it):
    1. Foundry models 
    - Foundry SDK: projects, model deployments, model calls
    - client documents in the prompt
    - plain vs GCS prompt on the same model

    2. Evaluating LLM outputs
    - gold sets: purpose and design
    - scoring outputs: correct, wrong, made up, not found
    - precision and recall
    - pass marks: acceptable vs unacceptable
    - hallucination checks
    - token tracking per run
- Mentored learning session context:
    Business case overview:
    A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. On their first day, the FDE has to find out what's really causing the delay before anything is built.

    What exact hands-on we will do:

    Run a discovery interview with the COO (played by the mentor) on the current claims process and the reasons for delay, to separate symptoms from the likely root cause.
    Turn the findings into a GCS (Goal-Context-Success) prompt, and send it to a Foundry model with the insurer's annual report, claims process notes and complaint summaries included in the prompt.
    Measure the model's answers against a gold set of verified facts, covering a sample of the documents, using precision and recall.

    Deliverable: A Discovery Brief: an evidence-backed problem hypothesis, a verified client research doc (key facts about the client that the FDE needs for the engagement), and a list of open questions for the next phase of discovery, all of which the FDE can take into the next client meeting.
- Enterprise use case that anchors examples: A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. On their first day, the FDE has to find out what's really causing the delay before anything is built.
- Already covered earlier in the program (do not re-teach; build on it and say where you assume it):
    Confirmed by the eight delivered pre-work lessons (slide text and speaker notes available):
    - The role and engagement lifecycle only: a working definition of the Forward Deployed Engineer; client-facing and engineering work; four neighbouring roles; five shifts in what AI can do; three connected spaces (problem, solution, implementation) with loops between them.
    - Problem framing: request versus problem, symptoms versus root causes, the Five Whys as one technique, interviews, process investigation, baselines and success criteria, with one worked example about reducing a processing delay.
    - Solution design at awareness level: wish to requirement, five illustrative design considerations, five options (rule or lookup, classic model, one model call, fixed workflow, agent) with no universal ranking, an independence continuum.
    - Production basics at awareness level: prototype versus production, an illustrative five-layer architecture, continuous integration and delivery, software testing versus AI evaluation as complementary questions, monitoring, human review, graceful degradation, recovery targets, handover.
    - Claims handling was the running example; other scenarios were labelled illustrative.

    Listed in the master sheet's pre-work row but with no delivered material available, so not assumed:
    - Generative AI and agents foundations, Python, Claude Code, and the guided Azure lab setup. Define every term in one sentence when first used in Week 1.

    Not taught in pre-work at all: prompting, the GCS pattern, context windows, tokens and token cost, reasoning models, non-determinism, gold sets, precision and recall, hallucination checking, any Microsoft Foundry feature.

    Do not re-teach the Five Whys, the three spaces, the request-versus-problem distinction or the testing-versus-evaluation distinction. Refer to each in a sentence and extend it.
- Seed documents (attached to this run; the program's own framework, so use its terms and treat its citations as leads to retrieve and confirm at the original source):
    none
- Academic constraints:
    - The program is the AI Forward Deployed Engineer Program on the Microsoft Azure ecosystem. Teach generic concepts independently of a provider where practical, and the Azure products the unit names by their current names.
    - The FDE is a client-facing, technically capable professional who works with specialists and does not replace them. Never define the role through one company's version of it.
    - The levels of solution complexity are the program's own stages. Do not describe them as an industry standard unless a named source does.
    - Do not introduce a framework, a numbered model or a count of practitioners as established unless a named, dated source establishes it; label anything else illustrative.
    - Illustrative scenarios are never described as documented client engagements.
    - Stay inside the unit's learning outcomes and topics. Report adjacent findings in the "evidence gaps" section; do not widen the scope.
    - No salary, job-posting, hiring-demand or market-size material.

Audience: a curriculum team and the automated build step that follows this brief. They turn it into animated lessons narrated by an instructor. The learners are technical, code-writing professionals moving into client-facing AI delivery. They are new to this unit's topics, not to engineering. A wrong product fact or an unsupported statistic reaches every learner. The build step needs material it can lift directly, with a source beside every claim.

Teach concepts so they hold across providers wherever the topic allows, and name the Azure or Microsoft product when the learning outcomes or topics above name it. Keep conceptual, platform-specific, hands-on, mentored-session and learner-build material apart in your sections. Do not recommend a different cloud to replace one the unit names, and do not drop a named product for the sake of neutrality.

References and recency:
- First choice: official documentation, release notes, product pages, pricing and quota pages, system and model cards, standards and regulator texts, peer-reviewed papers and preprints with named authors.
- Second choice: named practitioners writing from direct experience, named researchers, and technical journalists with a record on the subject.
- Excluded: aggregators, SEO content, anonymous forum posts, vendor marketing without deployment evidence, and any market, salary, hiring or job-posting material.
- Changing technical and product facts (features, model names and versions, prices, limits, quotas, regions, service names, deprecations, SDK and API behaviour): use pages published or last updated on or after 18 June 2026.
- Industry and adoption evidence (surveys, case studies, incident reports, benchmarks): use items published on or after 18 December 2025. Older items only for a foundational idea no newer source replaces, and then give one line of justification beside the citation.
- Record three dates for every source: published, last updated, accessed. If a page shows no date, search for a dated copy or a changelog. If you still cannot date it, mark it "undated" and use it only for a stable, canonical idea such as a long-standing definition, never for a statistic, and for a product fact only under the live-documentation rule below. Do not guess a date.
- When two sources disagree, prefer the primary and the more recent, say which you preferred and why, and record the disagreement in section 9.
- Official current documentation, such as live product documentation, may have no visible date. It can support a product fact only if you can confirm it is the current version (the live address, the version or SDK selector, a changelog or a "last updated" field elsewhere on the site). Record it as "undated, confirmed current on the access date" and say how you confirmed it. If you cannot confirm, treat the fact as unverified and list it in section 9.
- Older foundational sources (original papers, long-standing standards) are allowed when no newer source replaces them. Give one line of justification beside each.
- Every statistic, survey result or benchmark traces to its original source, not to an article that quotes it. If you cannot reach the original, do not use the number; list it in section 9.
- Separate established methodologies (documented in standards, textbooks or peer-reviewed work) from teaching frameworks (a course's or a vendor's own scheme). Never write that organizations "generally" or "universally" do something unless a named source measured it.
- Do not invent studies, practitioner interviews, benchmarks, quotes or numbers. When the evidence is thin, contradictory or absent, say so plainly.
- When a learning outcome or topic above states a figure, version, service name or claim, test it against sources and record the result in section 8.

UNIT RESEARCH BRIEF

RESEARCH OBJECTIVES

1. Give the curriculum team the evidence and the teaching substance for four connected areas of Week 1: (A) how LLMs behave in real applications, (B) client discovery and problem identification, (C) goal-oriented prompting with the Goal, Context, Success (GCS) pattern, and (D) the conceptual foundations of evaluating LLM outputs.
2. Go beyond definitions. For every concept, find the mechanism, the evidence, the limits, a worked example, the usual misunderstanding and what a Forward Deployed Engineer should do differently because of it.
3. Establish what is currently true of Microsoft Foundry and the Microsoft model terminology the unit uses, from official sources, with dates.
4. Test the unit's own claims and the common claims in this field against sources, and report contradictions and gaps honestly.
5. Provide enough comparable evidence that three independent research runs can be reconciled question by question.

LEARNER BACKGROUND

The learners are technical, code-writing professionals moving into client-facing AI delivery. They know software engineering and have not been assumed to know generative AI, prompting or evaluation methods. They have seen eight pre-work lessons on the Forward Deployed Engineer role and engagement lifecycle (summarised under "Already covered" above). Material listed for other pre-work sessions (generative AI and agents foundations, Python, Claude Code, an Azure lab) is not confirmed as delivered, so do not assume it: define each term in a sentence the first time. After the Week 1 videos the learners do guided hands-on work in Microsoft Foundry with Python, and a mentored session. Videos prepare for that work; they do not contain lab steps.

CONNECTING CASE (a teaching scenario, not a real company)

A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. The first-day task for the engineer is to find out what is really causing the delay before anything is built. The scenario is the only context the program gives. Do not invent processing times, complaint figures, root causes, losses, owners or bottlenecks for this insurer. Do not describe it as a real organization. Use it only to frame the questions and examples, and find documented, attributed evidence from the wider industry or technical literature where you need evidence.

RESEARCH QUESTIONS

Area A: understanding LLM behaviour in real applications. The focus is the practical consequence for an engineer, not model architecture.

A1. How do current official documentation and credible research describe how an LLM processes text as tokens, and what must an engineer understand about this to work with a client (not how the architecture is built)? Which explanations are well established and which are simplifications?
A2. What is a context window? Using current official documentation, distinguish the context window, the maximum output length and the amount a model uses reliably. What are the published context and output limits of the main model families available in Microsoft Foundry, as of the research date, and how do limits differ by model and deployment type?
A3. What does current evidence show about the limits of long contexts: change in accuracy with length, with the position of information, with distracting or conflicting content? Which findings were replicated, which are specific to a model or an era, and how old are they? Avoid generalising from one benchmark.
A4. When does putting documents directly into a prompt work well, and when does it break down (length, quality of the document, conflicting documents, scanned or unstructured material, confidentiality, cost, latency)? What does official guidance say? Where is the boundary with retrieval-based approaches (only the boundary; retrieval itself belongs to later weeks)? What do Microsoft's documents say about how client data sent to a model in Foundry is handled, and what must an engineer confirm with a client before sending documents?
A5. What are reasoning, non-reasoning and hybrid models? Report how official sources define and name these categories, how reasoning tokens are counted and billed, what controls exist (for example reasoning effort), and the documented trade-offs in latency, cost and predictability. Is "hybrid" an established term or a vendor-specific one? Which of the models available in Foundry fall into which category, as of the research date?
A6. Why are LLM outputs non-deterministic? What controls exist in the current Foundry and OpenAI-compatible APIs (temperature, top_p, seed and similar), which models restrict or ignore them, and what can and cannot be promised about repeatability? What does this mean for how an engineer tests or evaluates a prompt?
A7. How is token usage billed and observed in Foundry (input, output, cached, reasoning tokens; deployment types; the usage information returned by the API; cost management)? How does an engineer estimate the cost of a task from tokens, and what should the engineer say to a client about cost? Use only current published prices, with the date, and label every volume or total as illustrative.
A8. How do credible sources (Microsoft, other major model vendors, peer-reviewed or practitioner work with a record) advise deciding whether a single well-written prompt is enough for a business problem, or whether a workflow, retrieval or an agent is needed? Separate that guidance from this program's own Stage 1 framing ("goal-oriented prompting is enough"). Report signals that suggest a single prompt is not enough, only to point forward; do not teach those approaches.

Area B: client discovery and problem identification. Build on, and do not repeat, the pre-work explanation of request versus problem, symptoms versus root causes and the Five Whys.

B1. What does evidence from requirements engineering, consulting and software delivery say about working with vague, incomplete or conflicting client requirements? Which practices are established, which are folk wisdom, and what is the evidence for each?
B2. How do stakeholder expectations of AI projects differ from what is achievable, and what do dated, attributed studies (within the evidence window) report about why AI initiatives stall or fail at the discovery stage? Trace every number to its original source.
B3. What established interviewing and elicitation methods exist, and where do they differ from the four question types this program teaches: open-ended, probing, quantifying and confirming? Is that four-type grouping an established taxonomy, or a teaching framework with established equivalents? Supply examples of each question type for the insurer scenario that ask for information and assume no facts.
B4. Beyond the pre-work introduction, what do credible sources say about the limits and criticisms of root cause techniques such as the Five Whys, and how do practitioners avoid mistaking a symptom for a cause? Add only what extends the pre-work.
B5. How is an evidence-backed problem hypothesis written and tested? Look for documented methods (hypothesis-driven problem solving, scientific method in consulting and engineering) and a worked structure: what is observed, what is assumed, what would confirm or refute it. Show how a hypothesis stays tentative when the evidence is thin.
B6. How do practitioners record what they do not yet know: assumptions, open questions, risks and next questions? What do discovery or engagement briefs contain, according to documented templates or case material, and what makes a brief reliable enough for a stakeholder discussion?
B7. What do the literature and official guidance say about using an LLM to support discovery (preparing interview questions, finding gaps, summarising transcripts, drafting a hypothesis)? What does "meta-prompting" mean in the literature, and how does it differ from this program's use of the term "discovery as meta-prompting" (using the discovery answers to build a prompt)? What are the documented risks (invented facts about the client, confidentiality, bias, treating an LLM's guesses as findings) and why can it not replace conversations with stakeholders?

Area C: goal-oriented prompting. GCS is this program's framework. Do not present it as an industry standard unless a credible source shows that it is.

C1. What do the current official prompting guides of Microsoft (Foundry and Azure OpenAI documentation), OpenAI, Anthropic and Google say about clear goals, context, constraints, output format and success criteria? Where does GCS (Goal, Context, Success) map onto that guidance, and where does it differ? Does any external source use the same name for a prompting framework? If not, say so. Name any better-documented frameworks only if credible sources document them, and do not recommend replacing GCS.
C2. What is a measurable success criterion in a prompt, and what does evidence say about whether stating success criteria in the prompt changes output quality? How is a success criterion in a prompt different from the acceptance criteria used later in evaluation?
C3. What documented comparisons exist between vague and structured prompts (before and after pairs in official guides, peer-reviewed or well-documented practitioner studies)? How strongly does prompt specificity affect outputs, and how model- and version-dependent are the effects? Label any comparison constructed for teaching as illustrative.
C4. What does the evidence say about giving a model constraints and information sources, and about instructing it to say when information is not found? How does this relate to hallucination, and what are its limits?
C5. How should an engineer judge whether an output addresses the actual business requirement, not only whether it is well formed or fluent? Find documented approaches and a worked example using the insurer scenario with no invented facts.
C6. In current Microsoft Foundry terms, where does a goal-oriented prompt live: system or developer message, user message, a prompt in the playground, a prompt in code? How do the current APIs available through a Foundry project (for example the Responses API and chat completions) differ for this purpose? Explain enough that the videos can connect the concepts to the later Foundry exercises, without lab steps.

Area D: evaluating LLM outputs (conceptual foundations only). The practical evaluation work is a later hands-on block; do not write lab instructions.

D1. Why is a plausible response not necessarily a correct one? What do credible sources define as hallucination, what taxonomies exist (for example faithfulness to the supplied documents versus factual correctness), and how does this program's four categories (correct, wrong, made up, not found) map to them? Treat the four-category scheme as the program's own.
D2. What is a gold set? What do established evaluation practices say about building a reference set of verified facts: how it is sourced, how large it needs to be to be useful, how verifiers are chosen and how they disagree, and what its limits are? What are its risks (staleness, bias, a gold set that the prompt was tuned on)?
D3. What is fact-level evaluation? How are precision and recall defined when the unit is an individual fact in a generated answer, how are they computed, and how do they differ from accuracy and from each other? Look for established claim-level or atomic-fact evaluation methods and report their limits (how facts are split is subjective). Provide a small worked arithmetic example that uses plainly teaching numbers (for instance ten gold facts and a stated number returned), and label it illustrative. Do not present such numbers as measured results about any insurer or model.
D4. How do organizations set acceptance criteria and pass thresholds for AI output? Is there a universal threshold? Report documented, attributed guidance (standards, regulator or vendor guidance, peer-reviewed work) on risk-based thresholds, and say clearly where no authoritative number exists.
D5. What documented practice exists for reviewing AI outputs before they are shared with stakeholders (human review, sign-off, traceability to sources)? Is there regulator or standards guidance relevant to AI outputs in insurance or similar regulated settings? Report only documented items, with the jurisdiction, the date and what they require or recommend.
D6. How can token usage and cost be tracked across evaluation runs in Foundry, and why does repeated evaluation change the cost of a task? Verify current mechanisms and their names, with dates and status (generally available or preview).
D7. How do practitioners improve prompts using evaluation findings, and what are the risks (overfitting to a small gold set, changes that fix one error and add another, non-determinism hiding or exaggerating a change)? What do official evaluation guides recommend?
D8. In one place, state the documented relationship between evaluating AI output and conventional software testing: they answer different questions and complement each other. Find a credible source that says so; do not claim that evaluation replaces testing.

CROSS-CUTTING REQUIREMENTS

Practical FDE relevance. For every area, say what an engineer in client work does differently once they understand it: the decision it changes, the question they ask, the thing they check, the thing they tell a client.

Industry examples. Find documented, dated and attributed examples, within the evidence window where possible, that genuinely improve understanding: documents supplied to a model in a business setting (insurance or claims where available), discovery that went wrong or right in an AI project, and an output that was plausible and wrong with documented consequences. For each example give the source, the date, what is documented, and what lesson is drawn from it, kept apart. Use no example you cannot trace. If no suitable documented example exists for a question, say so.

Worked educational examples. For each area propose one worked example the videos could use as a single running thread, built on the insurer scenario. Every value in it must be a plainly teaching quantity or a stated unknown, never a fact about the insurer. Label each example illustrative and list what it assumes. Show the steps, not only the result.

Microsoft Foundry requirements. Verify and report, from official Microsoft sources and with dates, the current names and status of: Microsoft Foundry (formerly Azure AI Foundry and Azure AI Studio) and its classic and new portal experiences; the Foundry resource and project; the model catalog and model deployments, including deployment types; the playground; the Python SDK and project client for working with a project and calling a deployed model, with current package names and versions; authentication; the APIs used to call a model; the documented token usage fields; Foundry evaluation capabilities (names and whether generally available or preview, for naming only); data handling statements for models in Foundry; and whether and how Azure Machine Learning is relevant to a first prompting and evaluation workflow (the program's tools list names it for this week; say what you find and do not assume). Where documentation differs between the classic and new experiences, say which applies to a learner starting today. Report anything renamed within the preceding twelve months.

Common misconceptions to test, not to assume true or false. Report what the evidence says about each: that a larger context window means a model uses all of it equally well; that more reasoning is always better; that a temperature of zero makes output identical every time; that a confident answer is more likely to be correct; that putting a whole document in the prompt always works; that precision and recall mean the same as accuracy; that an output that looks right passes; that an LLM can do discovery on a team's behalf; that GCS is a recognised industry standard; that evaluating a prompt replaces testing the software around it. Add any other misconception the evidence reveals.

Limitations and trade-offs. For each area, state where the approach stops working, what it costs, and what the evidence is weakest on.

EXCLUDE

Retrieval-augmented generation, embeddings and vector search beyond the boundary named in A4; tool calling, agents, MCP and orchestration; fine-tuning; catalogues of advanced prompting techniques beyond what GCS and the questions above need; automated model-graded evaluation pipelines and the details of Foundry's evaluation SDK (name only); step-by-step lab instructions, code walkthroughs and portal click paths; model architecture mathematics; other cloud platforms; red teaming, security and governance programs (later weeks); anything about Week 2 or later; market size, salary and hiring material; any invented figure, study, interview or quote; any fact about the insurer beyond the stated scenario.

EXPECTED OUTPUT

One markdown file with the ten sections listed under "Output structure". Organise section 3 by the four areas, with a sub-section for each research question, in the order above. Answer in the voice of a curriculum researcher writing for the build step; do not draft narration, storyboards or slides. In section 2, indicate for each area how many distinct concepts need explaining and how much explanation each needs, so the team can decide the number of videos; do not decide it yourself. In section 9, list any research question whose evidence conflicts across sources. In section 10, list any question you could not answer and why.

SUCCESS CRITERIA

1. Every factual claim, number and date carries an inline citation of the form [source: URL, published YYYY-MM-DD, accessed YYYY-MM-DD]; use "undated" where no date exists.
2. Every cited URL appears in the source ledger (section 7) with its published, updated and accessed dates and its source type: official, peer-reviewed, practitioner or other.
3. Every changing technical or product fact cites a source dated inside the product window, and every claim from industry or adoption evidence sits inside the evidence window or carries its justification.
4. Every claim in the unit's learning outcomes and topics appears in the claim verification matrix (section 8), marked Supported, Partly supported or Not supported, with its source.
5. Every conflict between sources, every undated source and how its currency was confirmed, every unread source and every Not supported claim is listed in section 9, with "none" under any heading that has no entries. Every teaching framework is labelled as one, and every worked example is labelled documented or illustrative.
6. Every research question in the unit research brief is answered in the brief or listed as unanswered in section 10. Each conceptual topic has its own numbered section in the order above, each learning outcome is named in at least one section, and nothing outside the unit's scope is taught; adjacent findings go to section 10.
7. Delivery: one markdown document with the ten sections below, in this order, under a heading 1 title and a one-paragraph scope note.

Output structure. Name the file research-brief-chatgpt.md, research-brief-claude.md or research-brief-gemini.md to match the tool you are. Use exactly these sections:

1. Scope and coverage: what the brief covers, the research date, the two windows, and how each learning outcome maps to the sections.
2. Concept map: the concepts of the unit in teaching order, each marked conceptual, platform-specific, hands-on or mentored-session.
3. Topic sections: one per conceptual topic or research area, in the order of the unit research brief where it gives one, else the sheet's. For each: the idea in plain language for a technical newcomer; the mechanism, not only the effect; the evidence with figures and dates; at least one worked example anchored in the enterprise use case above, labelled illustrative unless a named source documents it; where the idea breaks down or is commonly misread; and one short quotable line under fifteen words from a named source.
4. Platform and product facts: current names, versions, limits and behaviours of each product the unit names, each dated inside the product window, with deprecations and renamings called out.
5. Practitioner and industry evidence: dated adoption evidence, incidents and case material, each separated into what is documented and what is a lesson drawn from it.
6. Hands-on and mentored-session notes: only the facts the conceptual sections depend on, and the points where a concept connects to the unit's hands-on or mentored work.
7. Source ledger: one row per source with URL, title, publisher, source type, published date, last updated date, accessed date, and the claims it supports.
8. Claim verification matrix: every claim from the learning outcomes and topics, its status, and its source.
9. Contradictions, undated sources, unread sources and unsupported claims.
10. Evidence gaps and adjacent findings: what you could not establish, and what you found that falls outside the unit's scope.

Before you finish, verify the brief against these seven criteria and fix what fails.
