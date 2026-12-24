# Master sheet intake mapping and validation report

Generated for profile `fde` by `python .claude/skills/module-animator/scripts/intake.py validate-sheet --profile fde --root . --out ...`, with this mapping section added by hand. The master sheet itself is never modified: `FDE/program-documents/FDE_Program_Structure.xlsx` is a byte-identical copy of the file supplied.

## Column mapping

| Sheet column | Section in `module-inputs.md` | Handling |
|---|---|---|
| Course # | Course | Filled only on a course's first week; filled down to the following weeks of that course. |
| Course Name | Course name | As above. |
| Week # | Week | Unit key. Stored as 1.0, 2.0 and so on; read as 1, 2. Blank for the pre-work row. |
| Week Name | Week name | As written. The pre-work row is reached by the alias `prework` (matched on its Week Name). |
| Learning Outcomes | Learning outcomes | Numbered list, one per line, wrapped lines joined to their outcome. |
| Topics/Sub Topic | Conceptual topics | Numbered topics with their `-` subtopic bullets, kept as written. Unnumbered lines are kept and warned about. |
| Hands-on | Hands-on exercises | Deferred. Numbered items with bullets, kept whole. No scene. |
| Tools Stack | Tools | Copied line for line, so the groups "Microsoft Azure:" and "Development:" are not merged. |
| Sample- MLS Case Study (WIP) | Mentored Learning Session (MLS) Case Studies | Deferred. Free text kept whole. The header has a trailing space; matching ignores it. |

Row 2 (Orientation, course 0) has "-" in most cells and an agenda in the MLS cell. It is not a video unit; the check reports it as having no learning content. The pre-work row has no week number and no course cells and is selected with `--unit prework`.

## What the check proves

For each of the fourteen units it writes the inputs file in memory and confirms that every non-empty line of every mapped cell appears in it (the "Lost lines" column). It does not prove the sheet is academically right, and the heuristic warnings below are reading aids, not findings.

Sheet: `FDE_Program_Structure.xlsx`, tab 'Program Structure', header row 1. 14 units mapped. Units losing content or failing the check: **0**.

| Unit | Row | Name | LOs | Topics | Subtopics | Deferred items | Tool entries | Lost lines | Errors |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 2 | Orientation | 0 | 0 | 0 | Hands-on 0, Mentored 0; Mentored text kept whole (334 chars) | 0 | 0 | 0 |
| 1 | 4 | Prompting, Discovery and Evaluations | 4 | 2 | 13 | Hands-on 2, Mentored 0; Mentored text kept whole (1200 chars) | 5 | 0 | 0 |
| 2 | 5 | Context and Process Mapping | 3 | 2 | 11 | Hands-on 3, Mentored 0; Mentored text kept whole (1581 chars) | 6 | 0 | 0 |
| 3 | 6 | Deterministic Workflows with LLM Nodes | 4 | 3 | 13 | Hands-on 3, Mentored 0; Mentored text kept whole (1273 chars) | 8 | 0 | 0 |
| 4 | 7 | Grounding Workflows in Enterprise Knowledge | 4 | 3 | 12 | Hands-on 3, Mentored 0; Mentored text kept whole (1316 chars) | 6 | 0 | 0 |
| 5 | 8 | End-to-End Process Redesign | 4 | 4 | 14 | Hands-on 3, Mentored 0; Mentored text kept whole (1278 chars) | 8 | 0 | 0 |
| 6 | 9 | Agent Foundations: The Agent Loop, Tools and MCP | 5 | 3 | 12 | Hands-on 4, Mentored 0; Mentored text kept whole (1209 chars) | 7 | 0 | 0 |
| 7 | 10 | Agent Supervisors: Routing Work to Sub-Agents | 3 | 3 | 12 | Hands-on 3, Mentored 0; Mentored text kept whole (1263 chars) | 6 | 0 | 0 |
| 8 | 11 | Context Engineering, Memory and Agentic RAG | 4 | 4 | 12 | Hands-on 3, Mentored 0; Mentored text kept whole (1331 chars) | 6 | 0 | 0 |
| 9 | 12 | Production Simulation: Agent Observability, Guar | 4 | 3 | 12 | Hands-on 3, Mentored 0; Mentored text kept whole (1091 chars) | 8 | 0 | 0 |
| 10 | 13 | Deep Agents: Planning, Sub-Agent Spawning and Co | 3 | 3 | 10 | Hands-on 3, Mentored 0; Mentored text kept whole (1263 chars) | 6 | 0 | 0 |
| 11 | 14 | Operating Agents at Scale: Red Teaming, Inferenc | 4 | 4 | 15 | Hands-on 3, Mentored 0; Mentored text kept whole (1142 chars) | 8 | 0 | 0 |
| 12 | 15 | Security Review, Safe Releases and Handover | 3 | 3 | 14 | Hands-on 3, Mentored 0; Mentored text kept whole (1127 chars) | 8 | 0 | 0 |
| prework | 3 | Pre-work: The FDE's AI Landscape | 5 | 2 | 8 | Hands-on 3, Mentored 3;  | 7 | 0 | 0 |

## Units with no learning content

- **0** (Orientation): no learning content (required cells are placeholders): not a video unit, nothing to extract

## Warnings by unit

- **0**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (334 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **1**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1200 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **1**: learning outcome 4 is carried mostly by deferred sections (67% of its key terms appear there, 0% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **2**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1581 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **2**: learning outcome 2 is carried mostly by deferred sections (73% of its key terms appear there, 18% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **3**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1273 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **4**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1316 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **4**: learning outcome 3 is carried mostly by deferred sections (75% of its key terms appear there, 25% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **5**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1278 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **6**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1209 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **6**: learning outcome 5 is carried mostly by deferred sections (86% of its key terms appear there, 29% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **7**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1263 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **8**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1331 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **9**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1091 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **10**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1263 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **10**: learning outcome 3 is carried mostly by deferred sections (100% of its key terms appear there, 21% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **11**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1142 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **12**: deferred section 'Mentored Learning Session (MLS) Case Studies' is free text with no numbered titles (1127 characters): kept whole for the process that builds it; planning lists it under Deferred as one item
- **prework**: learning outcome 3 is carried mostly by deferred sections (92% of its key terms appear there, 8% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **prework**: learning outcome 4 is carried mostly by deferred sections (85% of its key terms appear there, 8% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
- **prework**: learning outcome 5 is carried mostly by deferred sections (62% of its key terms appear there, 8% in the conceptual topics): no video scene will teach it unless the plan or the inputs change (heuristic; confirm by reading)
