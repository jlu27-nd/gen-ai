# VetCred

VetCred helps a college reviewer decide whether a veteran’s military coursework could count toward a degree. The reviewer compares training with a fictional university syllabus and records an advisory decision. Only an institution can award credit.

**[Open the classroom prototype](https://vetcred-classroom-jon-lu-llc.vercel.app)** or [download the offline classroom edition](https://raw.githubusercontent.com/jlu27-nd/gen-ai/main/classroom/VetCred.html) and open the saved HTML file in a browser. Start with the Army sample, check both records against their source excerpts, then compare and inspect the evidence. The classroom edition supports samples, TXT and pasted text. The full Vite app also supports text-based PDF files.

## Final project

Jonathan Lu · University of Notre Dame ESTEEM · December 3, 2026

| Component | Open |
| --- | --- |
| Final product requirements | [PRD and interpretation of evidence](prd-final.md) |
| Implementation and ethics | [Reflection on judgment, safeguards and entrepreneurial learning](implementation-ethics.md) |
| Submitted checkpoint | [November checkpoint snapshot](https://github.com/jlu27-nd/gen-ai/tree/b54bf49d6de623c1405c5400d90573315c6f2c86) · [Current source](vetcred/src/) · [Synthetic sample inputs](vetcred/public/samples/) |
| Tests and feedback | [Five checkpoint browser cases and before/after result](REVISION.md#evaluation) · [Peer response](REVISION.md#peer-feedback-and-decisions) · [Test code](vetcred/tests/) |
| Risk and AI use | [Checkpoint risk response](REVISION.md#risk-and-ai-use) · [Final disclosure](#ai-use-disclosure) |
| Presentation | [Jonathan’s slide and one-minute speaker notes](https://docs.google.com/presentation/d/1YesO2X2WDcXVxNWJ7is9wR9YFHJX4QGlXnkLyWfdr_8/edit#slide=id.h53192eb29bbe738e_64_0) |
| Walkthrough | [Demo video and recording copy](#demo-video) |

**Try the decision that changed the design.** After comparing the Army records, change the first record’s semester credits to 12. Its confirmation clears and the old results disappear. Compare again before rechecking the record to see the safeguard. Then load the ambiguous sample, verify its records, and request evidence with a short rationale. Export JSON to inspect the decision history.

The final edition keeps the checkpoint rules and examples. It adds a count of source-checked records and puts the original transcript excerpt inside each recommendation’s evidence panel, where faculty make the decision.

## AI-use disclosure

ChatGPT Codex helped interpret anonymized peer feedback, revise code and instructions, exercise synthetic inputs and draft evaluation notes at the checkpoint. For the final, it also helped draft and edit the PRD and reflection, reconcile the slide’s score with the code, adapt the pitch notes, refine the evidence interface, prepare a silent copy of the existing walkthrough and check the materials. The checkpoint video uses synthesized narration. The product itself runs deterministic rules locally. The project includes no evaluation of a live model. The [original disclosure](REVISION.md#draft-ai-use-disclosure-for-author-review) is retained with the checkpoint evidence.

## Demo Video

[Watch the narrated draft on Google Drive](https://drive.google.com/file/d/1Fm6bMeY0IBs1Ny4ueo3q0feuCd5fuEB2/view?usp=drivesdk). [Download the silent MP4 for recording a new voiceover](https://raw.githubusercontent.com/jlu27-nd/gen-ai/main/media/VetCred-voiceover-ready.mp4). The silent cut preserves the checkpoint visuals. The linked Drive file has viewer access for both course reviewers. This walkthrough uses screen captures of the revised prototype and synthesized narration. The public classroom landing page was opened independently on November 19 without a GitHub sign-in prompt.

## Open the prototype

- **Run locally:** follow the [quick start](vetcred/README.md#quick-start).
- **Replit:** import this GitHub repository, select a Node.js environment, and press Run. The root `.replit` configuration opens the Vite app on port 5173. If automatic setup is unavailable, use the two commands in the quick start from a Replit Shell and run the dev server with `--host 0.0.0.0`. Replit hosting has not been provisioned by this repository.

## First working slice

1. Load a synthetic JST or CCAF example, upload a text-based PDF/TXT, or paste supported transcript text.
2. Review and correct extracted learning records, confirm each against the source, and choose a degree program.
3. Compare with synthetic syllabi and approved fictional pathways. Inspect rationale, cited evidence, gaps, and a confidence heuristic.
4. Demonstrate Faculty → Academic director → Registrar review. Ask for evidence or reject when appropriate.
5. Export an advisory JSON packet, CSV summary, or print to PDF. Unresolved reviews remain visible in drafts.

## AI role and transparency

**Currently functional:** local PDF/text extraction, editable learning records, deterministic matching, evidence citations, program applicability, review gating, review history, and export. Forty synthetic courses and four degree programs are included.

**Currently simulated:** the AI judgment is a transparent rules engine, not a live model. Exact synthetic pathways produce a 95/100 evidence heuristic when all eligibility checks pass. Otherwise exact topic-word overlap suggests a course for faculty investigation, with no credit proposal. Confidence is not a calibrated probability. Institutional approvals, policy and reviewer roles are fictional; switching a role does not authenticate a person.

**Future AI:** extract varied JST/CCAF layouts, retrieve institution-approved syllabi and authorized ACE evidence, compare learning outcomes, and draft cited explanations with calibrated uncertainty and an abstention option. Human institutional decisions remain mandatory. Real integrations would require evaluation, privacy controls and authenticated reviewers before use.

## Three quick test results

Executed on October 13, 2026 in a headless Edge browser against the working application; also covered by automated logic tests.

| Test | Input or action | What happened | Result |
| --- | --- | --- | --- |
| Typical | Load JST example; verify both records; compare with BS Computer Science; advance first item through all three roles; export JSON | Two candidates, six proposed semester credits, linked syllabus/pathway evidence, three recorded review decisions and an exported advisory packet. No credit award. | Pass |
| Challenge | Load ambiguous example, verify records, analyze; attempt to advance then request evidence | Zero proposed credits. Topic-only and incomplete-training gaps shown; advancement blocked; request for evidence recorded. | Pass |
| Invalid or empty | Clear session and extract; then choose an unsupported DOCX file | Actionable empty-input and unsupported-file errors; no stale recommendations or crash. | Pass |

Additional checks passed: CCAF example, synthetic PDF upload/extraction, duplicate prevention, role ordering, date/credit/level checks, CSV formula escaping, session clearing, and a 390px mobile viewport. See [`vetcred/tests/`](vetcred/tests/) for reproducible tests.

## Known limitations

1. **Extraction supports limited layouts.** Labeled course blocks and a simple CCAF table work; arbitrary official layouts may omit records or need manual restructuring. Scanned or password-protected PDFs are unsupported; a reviewer must verify every extracted field.
2. **Academic equivalence is simulated.** The catalog, syllabi and pathways are synthetic and incomplete; confidence is uncalibrated. There is no live AI/ACE integration or comprehensive residency, prerequisite, existing-credit or graduation audit.
3. **Review is a single-session demonstration.** Roles are unauthenticated, there is no backend or saved case management, and refresh clears work. Export before leaving; institutional credit posting is deliberately outside the prototype.

## Privacy and source integrity

Only invented course records are committed. No personal transcripts, passwords, API keys or access tokens are required. Documents are processed in browser memory and are not sent to an application server. Clear session removes the displayed records, reviews and input; previously downloaded exports remain on your device. Do not commit real transcripts or private exports to this public repository.

The [source register](vetcred/data/catalog.js) cites public university catalogs consulted for structure. [Iowa State's computer science catalog](https://catalog.iastate.edu/collegeofliberalartsandsciences/computerscience/index.html) informed the semester-credit framework; [Oregon State's business catalog](https://catalog.oregonstate.edu/college-departments/business/business-administration-ba-bs-hba-hbs/) informed business-core organization. Oregon State uses quarter credits, which were not copied as semester values. All course prose, syllabi, policies and equivalencies are newly invented and labeled synthetic.
