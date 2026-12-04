import './style.css';
import {courses,programs,sources,policy,version} from '../data/catalog.js';
import {parseTranscript,readDocument} from './parser.js';
import {recommend,review,packet,csvExport} from './engine.js';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let records=[],items=[],selectedProgram=programs[0].id,revision=0;
document.querySelector('#app').innerHTML=`
 <header><a class="brand" href="./"><span class="mark">V</span> VetCred</a><span class="badge">CLASSROOM DEMO</span><button id="clear" class="quiet">Clear session</button></header>
 <main><section class="intro"><p class="eyebrow">MILITARY LEARNING → ACADEMIC POSSIBILITY</p><h1>Could military training count<br><em>toward a degree?</em></h1><p class="lede">Take the role of a college reviewer. Compare a veteran’s training with a course syllabus, inspect the evidence, and decide whether to recommend transfer credit.</p><div class="notice"><strong>Recommendations. Never credit awards.</strong> University of Notion Dame is fictional. AI recommendations are simulated using transparent rules. Review roles are demonstrations.</div></section>
 <div class="steps"><span>01 &nbsp; Add learning</span><span>02 &nbsp; Verify & compare</span><span>03 &nbsp; Review & export</span></div>
 <div id="message" role="status" aria-live="polite"></div>
 <section class="panel" aria-labelledby="input-title"><div class="section-head"><div><p class="eyebrow">01 / START HERE</p><h2 id="input-title">Add a transcript</h2></div><span class="subtle">Processed in your browser</span></div>
 <p>Try a synthetic example, or upload a text-based JST / CCAF PDF or TXT. Documents are held in memory; refreshing or clearing discards this session. Use synthetic data for classroom demonstrations.</p>
 <div class="sample-buttons"><button data-sample="jst">Start with an Army transcript (JST)</button><button data-sample="ccaf">Try an Air Force transcript (CCAF)</button><button data-sample="challenge" class="quiet">Try ambiguous example</button></div>
 <div class="input-grid"><div><label for="file">Upload document <small>PDF / TXT · up to 10 MB · 50 pages</small></label><input id="file" type="file" accept=".pdf,.txt"><label for="program">Compare against a degree program</label><select id="program">${programs.map(p=>`<option value="${p.id}">${p.title}</option>`).join('')}</select><p class="subtle">No account, API key, or transcript upload to a server. Exports stay on your device.</p></div><div><label for="transcript">Or paste transcript text</label><textarea id="transcript" rows="9" placeholder="JOINT SERVICES TRANSCRIPT (JST)&#10;Course ID: ...&#10;Course Title: ...&#10;Completion Date: YYYY-MM-DD&#10;Status: Completed&#10;Semester Credits: 3&#10;Level: lower&#10;Learning Outcomes: ..."></textarea></div></div>
 <button id="extract" class="primary">Extract learning →</button><p class="subtle">Limited document layouts are supported. Extraction errors are shown for correction; scanned PDFs need external OCR.</p></section>
 <section id="verification" class="panel" hidden></section><section id="results" hidden></section>
 <section class="panel"><details><summary>Explore the fictional university & source notes</summary><p>${version} · ${courses.length} synthetic courses · ${programs.length} programs · all credits are semester credits.</p><p>Catalog structure was informed by the public sources below. Course descriptions, outcomes, syllabi, policies, mappings, and approvals are invented; no real university or ACE endorses these recommendations.</p><div class="catalog-grid">${programs.map(p=>`<article><h3>${p.title}</h3><p>120 credits: 36 general education + 24 major core + 24 approved major electives + 36 free electives.</p><p>36 upper-division credits and 30 residency credits required. This is not a graduation audit.</p><small>Major core: ${p.major.join(', ')}</small></article>`).join('')}</div><h3>Source register</h3>${sources.map(s=>`<p><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title}</a> <small>Accessed ${s.accessed}</small><br>${s.use}</p>`).join('')}<h3>${policy.id}: ${policy.title}</h3><ul>${policy.rules.map(r=>`<li>${r}</li>`).join('')}</ul><details><summary>View all synthetic course syllabi</summary>${courses.map(c=>`<article class="syllabus"><h3>${c.id} · ${c.title}</h3><p>${c.credits} credits · ${c.level} division · ${c.syllabus.id}</p><p>${c.syllabus.description}</p><ul>${c.outcomes.map(o=>`<li>${o}</li>`).join('')}</ul><p>${c.syllabus.assessment} Contact hours: ${c.syllabus.contactHours}. Prerequisites: ${c.prerequisites.join(', ')||'None'}.</p></article>`).join('')}</details></details></section>
 </main><footer>VetCred · Evidence for a decision. The decision stays human.<br><small>Synthetic educational prototype · No credit awarded · No live AI model</small></footer>`;
const $=s=>document.querySelector(s);
function message(text,error=false){$('#message').textContent=text;$('#message').className=error?'error':'success';}
function invalidate(){revision++;items=[];$('#results').hidden=true;$('#results').innerHTML='';}
function resetExtraction(){invalidate();records=[];$('#verification').hidden=true;$('#verification').innerHTML='';}
$('#clear').onclick=()=>{resetExtraction();$('#transcript').value='';$('#file').value='';message('Session cleared. No transcript or review data retained.');};
$('#transcript').oninput=resetExtraction;
$('#program').onchange=e=>{selectedProgram=e.target.value;invalidate();message('Program changed. Analyze again to update applicability.');};
document.querySelectorAll('[data-sample]').forEach(button=>button.onclick=async()=>{
 resetExtraction();const token=revision;
 try {const response=await fetch(`${import.meta.env.BASE_URL}samples/${button.dataset.sample}.txt`);if(!response.ok)throw new Error('Example unavailable.');const text=await response.text();if(token!==revision)return;$('#transcript').value=text;$('#file').value='';extract();}catch(e){message(e.message,true);}
});
$('#file').onchange=async e=>{
 const file=e.target.files[0];resetExtraction();$('#transcript').value='';const token=revision;
 try{message('Reading document locally…');const text=await readDocument(file);if(token!==revision)return;$('#transcript').value=text;extract();}catch(error){if(token===revision)message(error.message,true);}
};
function extract(){
 resetExtraction();
 try{const parsed=parseTranscript($('#transcript').value);records=parsed.records;renderVerification();message(`${records.length} ${parsed.type} learning records extracted. ${parsed.warnings[0]}`);}
 catch(error){message(error.message,true);}
}
$('#extract').onclick=extract;
function renderVerification(){
 $('#verification').hidden=false;
 $('#verification').innerHTML=`<p class="eyebrow">02 / VERIFY THE EVIDENCE</p><h2>Check what we extracted</h2><p>Correct fields against the original, then confirm each record. Changing the input or program clears previous recommendations and decisions.</p>${records.map((r,i)=>`<fieldset data-record="${i}"><legend>Learning record ${i+1} <small>${escape(r.evidence.location)}</small></legend><div class="fields"><label>Source course ID<input data-key="sourceId" value="${escape(r.sourceId)}"></label><label>Course title<input data-key="title" value="${escape(r.title)}"></label><label>Semester credits<input data-key="credits" type="number" min="0.5" max="30" step="0.5" value="${r.credits??''}"></label><label>Completion date<input data-key="date" type="date" value="${escape(r.date)}"></label><label>Academic level<select data-key="level">${['unknown','lower','upper'].map(v=>`<option ${r.level===v?'selected':''}>${v}</option>`).join('')}</select></label><label>Completion status<select data-key="status">${['unknown','completed'].map(v=>`<option ${r.status===v?'selected':''}>${v}</option>`).join('')}</select></label></div><label>Learning outcomes / topics<textarea data-key="outcomes" rows="2">${escape(r.outcomes)}</textarea></label><label class="source-excerpt"><strong>Source excerpt</strong><pre style="white-space:pre-wrap">${escape(r.evidence.excerpt)}</pre></label><label class="check"><input type="checkbox" data-key="verified"> I checked these extracted fields against the source.</label></fieldset>`).join('')}<p id="verification-progress" role="status"></p><button id="analyze" class="primary">Compare learning & build recommendations →</button>`;
 function updateVerificationProgress() {
  const checked = records.filter(record => record.verified).length;
  $('#verification-progress').textContent = checked + ' of ' + records.length + ' records checked against the source.';
 }
 updateVerificationProgress();
 document.querySelectorAll('[data-record]').forEach(fieldset=>fieldset.oninput=e=>{
  const key=e.target.dataset.key;if(!key)return;
  const r=records[Number(fieldset.dataset.record)];r[key]=key==='credits'?(e.target.value===''?null:Number(e.target.value)):key==='verified'?e.target.checked:e.target.value;
  if(key!=='verified'){r.verified=false;fieldset.querySelector('[data-key="verified"]').checked=false;}
  invalidate();
  updateVerificationProgress();
 });
 $('#analyze').onclick=()=>{try{if(records.some(record=>!record.verified))throw new Error('Check each record against its source before comparing courses.');items=recommend(records,selectedProgram);renderResults();message('Recommendations ready. Read the evidence and complete the human review steps.');$('#results').scrollIntoView({behavior:'smooth',block:'start'});}catch(e){message(e.message,true);}};
}
function renderResults(){
 $('#results').hidden=false;
 const proposed=items.reduce((n,r)=>n+r.credits,0);
 $('#results').innerHTML=`<section class="panel"><p class="eyebrow">03 / A HUMAN MAKES THE CALL</p><div class="section-head"><h2>Review recommendations</h2><span class="badge">ADVISORY ONLY</span></div><div class="metrics"><div><strong>${items.length}</strong><span>learning records</span></div><div><strong>${proposed}</strong><span>proposed semester credits</span></div><div><strong>${items.filter(i=>i.gaps.length).length}</strong><span>need more evidence</span></div></div><p class="subtle">Confidence is an uncalibrated evidence heuristic, not a probability: 95 for an eligible synthetic pathway; topic overlap × 55 otherwise; capped at 40 when a gap exists. No live AI or ACE verification.</p></section>
 ${items.map((item,i)=>`<article class="panel recommendation"><div class="section-head"><div><p class="eyebrow">${item.id} / ${escape(item.record.sourceId)}</p><h3>${escape(item.record.title)}</h3></div><span class="confidence">${item.confidence}/100<small>evidence heuristic</small></span></div><div class="target"><strong>${item.course?escape(item.course.id+' · '+item.course.title):'No supported match'}</strong><span>${item.credits} credits proposed · ${escape(item.applicability)}</span></div><p>${escape(item.rationale)}</p>${item.gaps.length?`<div class="gap"><strong>Evidence gaps — do not advance</strong><ul>${item.gaps.map(g=>`<li>${escape(g)}</li>`).join('')}</ul></div>`:''}<details><summary>Inspect rationale & cited evidence (${item.evidence.length})</summary><section class="evidence"><strong>Original transcript excerpt</strong><p style="white-space:pre-wrap">${escape(item.record.evidence?.excerpt || 'No excerpt available. Return to the source before endorsing.')}</p></section>${item.evidence.map(e=>`<div class="evidence"><strong>${escape(e.id)} · ${escape(e.type)}</strong><p>${escape(e.detail)}</p></div>`).join('')}${item.course?`<p>Assessment: ${escape(item.course.syllabus.assessment)}<br>Prerequisites: ${item.course.prerequisites.join(', ')||'None'}; prerequisite satisfaction must be assessed separately.</p>`:''}</details><div class="review"><p><strong>Review status:</strong> ${escape(item.state)}</p>${item.state.startsWith('pending-')?`<form data-review="${i}"><div class="fields"><label>Demo reviewer role<select name="role"><option>Faculty</option><option>Academic director</option><option>Registrar</option></select></label><label>Decision<select name="action"><option value="advance">Endorse and advance advisory review</option><option value="request-evidence">Request more evidence</option><option value="reject">Do not recommend</option></select></label></div><label>Review rationale<textarea name="note" required maxlength="2000" rows="2" placeholder="Explain your decision and cite supporting evidence."></textarea></label><button type="submit">Save review decision</button><p class="form-message" role="status"></p></form>`:'<p>To reconsider this decision, correct or reconfirm the input and run a new analysis.</p>'}${item.history.length?`<details><summary>Review history (${item.history.length})</summary><ol>${item.history.map(h=>`<li>${escape(h.role)} · ${escape(h.action)} · ${escape(h.at)}<p>${escape(h.note)}</p></li>`).join('')}</ol></details>`:''}</div></article>`).join('')}
 <section class="panel"><h2>Take the evidence with you</h2><p>Export a draft at any time; unresolved reviews stay labeled. JSON includes extracted learning, citations and the full decision history. CSV summarizes the review. Files may contain what you entered—keep real records private.</p><div class="sample-buttons"><button id="json" class="primary">Export review packet (JSON)</button><button id="csv">Export summary (CSV)</button><button id="print" class="quiet">Print / save PDF</button></div></section>`;
 document.querySelectorAll('[data-review]').forEach(form=>{
  const i=Number(form.dataset.review);
  form.elements.role.value={'pending-faculty':'Faculty','pending-director':'Academic director','pending-registrar':'Registrar'}[items[i].state];
  form.onsubmit=e=>{e.preventDefault();try{items[i]=review(items[i],Object.fromEntries(new FormData(form)));renderResults();message('Review decision recorded in this session. No credit awarded.');}catch(error){form.querySelector('.form-message').textContent=error.message;}};
 });
 $('#json').onclick=()=>download('vetcred-advisory.json',JSON.stringify(packet(items,selectedProgram),null,2),'application/json');
 $('#csv').onclick=()=>download('vetcred-advisory.csv',csvExport(items),'text/csv;charset=utf-8');
 $('#print').onclick=()=>window.print();
}
function download(name,text,type){const url=URL.createObjectURL(new Blob([text],{type}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);message('Export created on your device. Advisory only; no credit awarded.');}
