# VetCred classroom revision
November 19, 2026

## Peer feedback and decisions

| What classmates encountered | Decision | Change |
| --- | --- | --- |
| Both could read the description but could not test the app. One received the GitHub Pages missing-site message twice. | Acted on | Added a separately hosted classroom edition and a downloadable offline copy with three embedded transcripts. |
| A reader wondered whether we accredit military training. | Acted on | The opening screen identifies the college reviewer and frames the decision as recommending transfer credit toward a specific degree. |
| A reviewer valued verification, evidence and human review as described in the README. | Adapted | Put the original excerpt beside the editable record, require fresh verification after edits, and express the evidence score in points. |

## Evaluation

Five automated browser cases ran against the standalone production HTML in a clean local Chrome session. All data were synthetic.

| Case | Action | Success criterion | Observed | Result | Implication |
| --- | --- | --- | --- | --- | --- |
| Typical JST | Open Army sample, verify, compare, endorse first item through three roles, export JSON | Two records, six proposed credits, three decisions retained | Two records, six credits, three decisions in packet, JSON export invoked | Pass | Faculty rationale can travel with the recommendation. |
| Typical CCAF | Open Air Force sample, verify, compare, export CSV | Two records and a summary export | Two records, six proposed credits, CSV export invoked | Pass | Both sample formats support the classroom task. |
| Challenge | Try to endorse an ambiguous record, then request evidence | Block endorsement and retain request | Advancement blocked, state changed to needs-evidence | Pass | A reviewer has an actionable response to weak evidence. |
| Empty | Clear session, extract empty input | Explain how to recover and hide stale results | Prompt directed reviewer to add a document or load an example. Prior results hidden. | Pass | The user can recover on the same screen. |
| Risk | Change verified credits to 12 and compare again | Clear old results and require verification | First run allowed comparison. After the fix, previous results cleared, checkbox reset, and comparison was blocked. | Pass after fix | Rechecking source values is enforced at the decision point. |

Before the verification fix, the edited-record case reopened results. Afterward, the same input and action left results hidden until verification. Separately, classmates could not start the earlier sample workflow. The revised classroom file completed it in Chrome. Independent off-campus access and unaided reviewer comprehension still need a fresh peer test.

The tests support a narrow claim: reviewers can inspect a proposed match, challenge its evidence, and carry their decision into an advisory packet. The examples and policy are invented. Next, watch a faculty reviewer decide whether to endorse an unfamiliar record and ask which evidence influenced the decision.

## Risk and AI use

Over-reliance could lead a reviewer to carry an erroneous credit value forward, affecting a veteran's degree planning. Displaying the original excerpt supports comparison, while editing any field invalidates the previous analysis. A reviewer can still check a box without reading, and a plausible course match can still be wrong.

The intended AI would receive military learning records and approved course outcomes and draft cited comparisons for faculty. Today a parser extracts structured fields and a deterministic rules engine produces candidate matches, citations, gaps and evidence scores. Review decisions are manual. No live generative model was evaluated. Authentication, real university policies and model accuracy remain outside this demonstration.

### Draft AI-use disclosure for author review

ChatGPT Codex helped interpret anonymized feedback, revise code and instructions, exercise synthetic examples, and draft evaluation notes. The revision retained the original project decision to leave academic credit judgments with institutional reviewers. The recorded test failure led to an additional verification gate. Jonathan should review the implementation, results and disclosure before submitting and add any other tools or individual decisions that contributed.
