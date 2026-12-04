# VetCred | Final product requirements

Jonathan Lu · ESTEEM · December 3, 2026

## The decision VetCred supports

A veteran brings a Joint Services Transcript (JST) to a college and asks whether a military networking course can count toward a computer science degree. The title gives a registrar somewhere to start. It does little to establish what the veteran completed, which syllabus applies, or whether a faculty member has reviewed the evidence. The veteran needs a defensible answer for degree planning. The primary user is the college reviewer assembling that answer for faculty and the registrar.

VetCred’s unit of work is one source course reviewed against one institutional course in the context of a degree. The intended benefit is a review another person can follow, including a record of why more evidence was requested. Success in this prototype means completing that task with synthetic material. Time saved, educational equivalence and credit actually awarded remain unmeasured.

## Walk through one case

1. Open the classroom edition and choose the Army JST example and BS Computer Science. Two records appear. Compare the original excerpt with each editable record, including its identifier, completion date, level and semester credits. Confirm each record. Editing a field clears its confirmation and the previous analysis.
2. Compare the verified records. For Network Operations Fundamentals, the fictional pathway PATH-001 points to CS220 Computer Networks. Inspect the course outcomes and pathway dates. The sample proposes three semester credits for this item and six across the two items.
3. Enter a rationale as faculty. The reviewer can endorse, request evidence, or decline. Endorsement requires the expected role and an item free of blocking gaps. The demonstration progresses through academic director and registrar review. An unresolved item stays visible when exported.
4. Export the packet as JSON, a summary as CSV, or use browser print. The JSON carries the source, proposed course, rationale and decision history. Refreshing the page discards the working session. No academic record is updated.

## What ships

| Capability | Status | Boundary |
| --- | --- | --- |
| Document intake and extraction | Functional for supported layouts | Embedded Army, Air Force and ambiguous examples, TXT and pasted text in the classroom edition. The Vite app also handles text-based PDFs. No OCR. |
| Source correction and verification | Functional, with manual judgment | Every record requires confirmation. The final interface displays verification progress and repeats the original excerpt inside the recommendation. |
| Matching and degree applicability | Functional rules simulating AI judgment | Forty fictional courses, four programs and a small set of invented pathways. Exact identifiers and eligibility checks govern positive credit proposals. Topic overlap alone produces a research lead. |
| Review, history and export | Functional for one session | One person can demonstrate all three roles. Authentication, persistent cases and registrar-system integration are planned capabilities. |
| Semantic comparison and external evidence | Proposed | No connected language model, ACE lookup, live syllabus retrieval or institutional approval service. |

## Why use AI, and where rules belong

The implemented parser reads a limited set of transcript labels. The comparison engine takes verified records, a degree selection and a bundled catalog. It checks identifier, date, credit and level conditions, and surfaces missing evidence, duplicate targets or policy limits. It builds explanations and citations from those inputs. An eligible pathway receives 95 out of 100 evidence points by rule. That value has no statistical interpretation. The review interface and exports run entirely in the browser.

Search can surface a syllabus that uses the word “networking.” A template can tell a reviewer where to put a citation. Neither explains whether “troubleshoot network faults” supports a specific assessed course outcome when the two sources use different language. A future model could draft that comparison, quote each source and identify an outcome the record fails to establish. Faculty would open the passages, correct or decline the proposal and document the decision. Deterministic policy checks should still govern eligibility. Whether a model improves on the current crosswalk is an empirical question.

## Evidence behind the scope

Two classmates could read the description but could not try the original app. One encountered the missing-site page twice. That feedback justified a separate classroom URL and an offline edition. A classmate’s accreditation question also changed the opening screen. It now assigns the user the college reviewer’s role and names the decision. A successful browser run establishes that the revised flow can execute. It cannot tell us whether an uncoached registrar understands that distinction. [Peer feedback and responses](REVISION.md#peer-feedback-and-decisions)

The five checkpoint browser cases covered two typical record sets, an ambiguous case, empty input and a changed credit value. Both typical sets produced six proposed credits. The ambiguous case blocked endorsement and retained a request for evidence. In the first edited-value run, changing verified credits to 12 still allowed comparison. Repeating the action after the fix cleared the results and required fresh verification. That before-and-after result supports one narrow safeguard. A reviewer can still confirm an incorrect value. [Test table and before-and-after comparison](REVISION.md#evaluation)

## Next priority

Observe a faculty reviewer with an unfamiliar synthetic course and an intentionally incomplete syllabus. Ask for a recommendation, the passage supporting it, and the missing evidence that would change the answer. Record whether the reviewer independently requests evidence, mistakes points for probability, or needs prompting. Use those observations to revise the comparison before adding a live model. Broader transcript formats, accessible interaction testing, authenticated roles and institution-approved sources would be necessary before a real pilot.
