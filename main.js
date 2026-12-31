/* colours of the 3D scenes */
const LOOK={"bg":"#1b2033","c":["#ffffff","#aab6e6","#6573b8","#3b4470","#ff5a68","#ffb862"],"tone":["#262d49","#2c3455","#343d63","#404a76"],"lit":["#b0404f","#8d3644","#5c6bb0"],"grid":"#3a4468","line":"#d5dcf7"};

{
const $=i=>document.getElementById(i),K=['var(--k1)','var(--k2)','var(--k3)','var(--k4)','var(--k5)','var(--k1)'];
const cases=[
{t:'Clinical documentation assistant',m:'Healthcare, 2024 to present',
 w:'Reviewers need evidence for Medicare risk adjustment coding, and it is spread across encounter notes and lab results. I led development of an agentic assistant that finds the evidence, drafts summaries and cites its sources.',
 r:'Releases are gated on quality thresholds tied to CMS compliance and RADV audit readiness.',
 s:[['Clinical records','Encounter notes and lab results, with PHI redaction guardrails.'],
 ['Retrieval','Hybrid search, query decomposition and Cohere Rerank return cited passages.'],
 ['Agents','LangGraph and AWS Strands agents retrieve evidence, suggest codes and validate compliance through audited MCP tools.'],
 ['Evaluation','Ragas, TruLens and LLM-as-a-judge score each release. Weak answers go to clinician review.'],
 ['Deployment','Amazon Bedrock AgentCore and EKS, with OpenTelemetry traces of every agent decision and tool call.']],
 k:'Python, FastAPI, TypeScript, AWS Bedrock, LangGraph, Strands Agents, MCP, LlamaIndex, SageMaker, GitHub Actions'},
{t:'Policy assistant for caseworkers',m:'State government, from 2023',
 w:'Caseworkers had to search long policy manuals to answer eligibility questions. I built a generative AI assistant that answers from approved policy text and shows the citation.',
 r:'Resident data stayed inside the state’s own Azure tenant.',
 s:[['Policy manuals','Approved source documents, updated by the policy owners.'],
 ['Vector index','Azure OpenAI embeddings in Azure Cognitive Search.'],
 ['Grounded answers','GPT-4 through Semantic Kernel, with few-shot policy examples and refusal rules.'],
 ['Review','Flask tools let policy owners flag wrong answers and correct the source. Every prompt and response is logged for audit.'],
 ['Deployment','Containers on Azure Kubernetes Service behind Azure API Management, released through Azure DevOps.']],
 k:'Python, Azure OpenAI Service, Semantic Kernel, Azure Cognitive Search, Flask, Docker, AKS'},
{t:'Document intake and case routing',m:'State government, 2021 to 2024',
 w:'Scanned forms for benefits and licensing arrived in many formats and were passed between teams by hand. I built an event-driven pipeline that reads each document and sends it to the right queue.',
 r:'The pipeline reduced case backlog and manual handoffs between teams.',
 s:[['Upload','Scanned forms land in Azure Blob Storage and raise a Service Bus event.'],
 ['Extraction','Form Recognizer OCR and entity extraction capture applicant, address and income fields.'],
 ['Classification','Fine-tuned BERT and RoBERTa models identify the document type.'],
 ['Routing','Azure Functions send each case to the correct queue for caseworkers and eligibility specialists.'],
 ['Monitoring','Drift alerts trigger retraining when new document types lower accuracy.']],
 k:'Python, Azure Machine Learning, Azure Functions, Service Bus, Form Recognizer, Hugging Face Transformers, MLflow'},
{t:'Trade settlement risk platform',m:'Global banking, 2019 to 2021',
 w:'Settlement failures needed to be caught earlier across custody, asset servicing and treasury operations. I delivered the machine learning platform that scores the risk, along with the release process around it.',
 r:'Model release cycles went from several weeks to 3 days.',
 s:[['Ingestion','SWIFT messages, custody transactions and market reference data, checked for quality on the way into Amazon S3.'],
 ['Features','Point-in-time-correct PySpark pipelines on Amazon EMR prevent target leakage.'],
 ['Models','XGBoost and scikit-learn models, compared on precision, recall and ROC-AUC.'],
 ['Governance','MLflow Model Registry with lineage and documented reviewer sign-off.'],
 ['Operations','SageMaker serving, with Airflow handling retraining and champion-challenger comparison.']],
 k:'Python, XGBoost, scikit-learn, TensorFlow, PySpark, SageMaker, MLflow, Airflow, Jenkins'}];
$('cases').innerHTML=cases.map((c,n)=>`<article class="card case" style="--k:${K[n]}"><div><p class="tag">${c.m.split(',')[0]}</p><h3>${c.t}</h3><p class="meta">${c.m.split(', ')[1].replace(/^./,x=>x.toUpperCase())}</p><p class="why">${c.w}</p><p class="result">${c.r}</p>
<div class="model" aria-hidden="true"><div class="iso">${c.s.map((s,i)=>`<div class="slab" data-i="${i}" style="--z:${(2-i)*62}px"><span>${i+1}</span></div>`).reverse().join('')}</div></div></div>
<div><ol class="steps">${c.s.map((s,i)=>`<li><button type="button" data-i="${i}"><i>${i+1}</i><span><b>${s[0]}</b><small>${s[1]}</small></span></button></li>`).join('')}</ol><p class="tools"><b>Built with</b> ${c.k}</p></div></article>`).join('');
const live=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches;
const at=(e,el)=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5]};
document.querySelectorAll('.case').forEach((c,n)=>{
 const pick=i=>c.querySelectorAll('[data-i]').forEach(e=>{const on=e.dataset.i==i;e.classList.toggle('on',on);if(e.tagName=='BUTTON')e.setAttribute('aria-pressed',on)});
 c.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)pick(b.dataset.i)});
 pick([2,1,2,4][n]);
 const iso=c.querySelector('.iso');
 if(live)c.addEventListener('pointermove',e=>{const[x,y]=at(e,c);iso.style.setProperty('--rz',-45+x*22+'deg');iso.style.setProperty('--rx',58-y*10+'deg')});
});
const jobs=[
['May 2024 to present','Senior AI Engineer (Full Stack)','Healthcare company, Georgia','Leads agentic AI for clinical documentation: model selection, retrieval, multi-agent workflows, evaluation and deployment on AWS. Fine-tunes open-weight clinical models with LoRA and QLoRA, and uses small language models for high-volume note classification.'],
['Jul 2021 to Apr 2024','Senior AI/ML Engineer','State government agency, Minnesota','Built AI services on Azure for benefits, licensing and case management, including document processing, semantic search and a generative AI policy assistant.'],
['Apr 2019 to Jun 2021','Machine Learning Engineer','Global bank, Pennsylvania','Delivered risk analytics, anomaly detection for AML and fraud monitoring, and NLP for trade exceptions, with full MLOps and model governance on AWS.'],
['Aug 2017 to Mar 2019','Data Science Engineer','Global retail and restaurant brand, Washington','Built demand forecasting, churn and offer models for the loyalty program and mobile ordering, and designed A/B tests that informed national rollouts.'],
['Jul 2015 to Jul 2017','Python Developer','Biopharmaceutical company, Bengaluru','Developed REST APIs, ETL jobs and relational databases for manufacturing, quality and laboratory systems under cGMP and 21 CFR Part 11.']];
const sk={'Generative AI and agents':'Claude, GPT-4, Llama, Mistral Large, Amazon Nova, LangGraph, LangChain, AWS Strands Agents, Semantic Kernel, Model Context Protocol',
'Retrieval and search':'Advanced RAG, hybrid search, reranking, LlamaIndex, Haystack, Pinecone, pgvector, OpenSearch, Elasticsearch, FAISS',
'Fine-tuning and evaluation':'PEFT, LoRA, QLoRA, quantization, RLHF, Ragas, TruLens, golden datasets, LLM-as-a-judge',
'Machine learning and data':'scikit-learn, XGBoost, TensorFlow, Hugging Face Transformers, PySpark, SQL, Pandas',
'Cloud':'AWS Bedrock, Bedrock AgentCore, SageMaker, Amazon EKS, AWS Lambda, Azure OpenAI, Azure Machine Learning, AKS, Azure Functions, Azure Data Factory',
'Engineering and operations':'Python, TypeScript, FastAPI, Flask, Docker, Kubernetes, CI/CD, MLflow, Airflow, CloudWatch, OpenTelemetry, pytest'};
$('sk').innerHTML=Object.entries(sk).map(([a,b],n)=>`<div class="card" style="--k:${K[n]}"><dt>${a}</dt><dd>${b.split(', ').map(x=>`<button type="button" aria-pressed="false">${x}</button>`).join('')}</dd></div>`).join('');
$('jobs').innerHTML=jobs.map((j,n)=>`<article class="card job" style="--k:${K[n]}"><time>${j[0]}</time><div><h3>${j[1]}</h3><p class="org">${j[2]}</p><p class="d">${j[3]}</p></div></article>`).join('')+`<article class="card job" style="--k:var(--k1)"><time>Education</time><div><h3>Bachelor’s in Information Technology</h3><p class="org">Sathyabama Institute of Science and Technology</p></div></article>`;
const uses=['Claude, Amazon Nova, LangGraph, LangChain, AWS Strands Agents, Model Context Protocol, Advanced RAG, hybrid search, reranking, LlamaIndex, Pinecone, pgvector, OpenSearch, PEFT, LoRA, QLoRA, quantization, RLHF, Ragas, TruLens, golden datasets, LLM-as-a-judge, AWS Bedrock, Bedrock AgentCore, SageMaker, Amazon EKS, Python, TypeScript, FastAPI, Docker, Kubernetes, CI/CD, CloudWatch, OpenTelemetry',
'GPT-4, Semantic Kernel, Azure OpenAI, AKS, Python, Flask, Docker, Kubernetes, CI/CD',
'Hugging Face Transformers, Azure Machine Learning, Azure Functions, Python, MLflow',
'scikit-learn, XGBoost, TensorFlow, PySpark, Pandas, SageMaker, Python, Docker, CI/CD, MLflow, Airflow, CloudWatch, pytest'].map(x=>x.split(', '));
$('sk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 $('sk').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const t=b.textContent,hit=cases.filter((c,i)=>uses[i].includes(t));
 $('used').textContent=t+': '+(hit.length?hit.map(c=>c.t).join(', '):'not featured in these four case studies')});
/* the scene panel leans toward the pointer */
if(live)for(const el of[$('panel')]){const m=el.id?5:9;
 el.addEventListener('pointermove',e=>{if(e.buttons)return;const[x,y]=at(e,el);el.style.transform=`perspective(1100px) rotateY(${x*m}deg) rotateX(${-y*m}deg)`});
 el.addEventListener('pointerleave',()=>el.style.transform='')}
}

{
/* 900 tiles rearrange into four stages of an AI system. */
const stages=[['Documents','Clinical notes, policy manuals and trade messages arrive as unstructured pages.'],
['Retrieval','Each passage is placed by meaning. A question pulls in its closest matches.'],
['Agents','A supervising agent passes work to specialists that retrieve, draft and check.'],
['Deployment','Evaluated releases ship as containers that can be traced and monitored.']];
const box=document.getElementById('scene'),bar=document.getElementById('stages'),cap=document.getElementById('cap');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let stage=0,since=0,auto=!calm,show=()=>{};
bar.innerHTML=stages.map((s,i)=>`<button type="button" data-s="${i}">${s[0]}</button>`).join('');
const go=i=>{stage=i;cap.textContent=stages[i][1];[...bar.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));show()};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b){auto=false;cap.setAttribute('aria-live','polite');go(+b.dataset.s)}});
if(auto)cap.setAttribute('aria-live','off');
go(0);
let gl=null;
try{if(window.THREE)gl=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
if(gl){
const T=THREE,N=900,P=.26,V=(x,y,z)=>new T.Vector3(x,y,z),Z=V(0,0,1);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,g=()=>rnd()+rnd()+rnd()-1.5;
const C={w:new T.Color('#ffffff'),s:new T.Color('#aab6e6'),m:new T.Color('#6573b8'),d:new T.Color('#3b4470'),a:new T.Color('#ff5a68'),v:new T.Color('#ffb862')};
const paint=()=>LOOK.c.forEach((x,i)=>C['wsmdav'[i]].set(x));paint();
const face=n=>new T.Quaternion().setFromUnitVectors(Z,n.clone().normalize());
const sets=[[],[],[],[]],links=[null,[],[],null];
/* documents: three pages of 15 by 20 tiles */
for(let p=0;p<3;p++)for(let r=0;r<20;r++)for(let c=0;c<15;c++){
 const len=[0,0,9,0,13,13,11,0,13,12,13,7,0,13,13,10,0,6,0,0][r],text=len&&c>0&&c<=len;
 sets[0].push({p:V((c-7)*P+(p-1)*1.0,(9.5-r)*P-(p-1)*.35,(1-p)*1.25*-1),q:new T.Quaternion(),s:1,
 c:text?(r===2?C.a:p===2?C.d:p===1?C.m:C.s):[C.v,C.s,C.w][p]});}
/* retrieval: clusters around a query */
const cent=[V(-2.6,1.3,.4),V(2.5,1.6,-.6),V(-2.1,-1.7,-.8),V(2.7,-1.3,.7),V(.2,2.3,-1.6),V(.4,-2.3,1.1)];
for(let i=0;i<N;i++){
 if(i<50){const a=i*2.4,y=1-(i+.5)/25,r=Math.sqrt(1-y*y);const n=V(Math.cos(a)*r,y,Math.sin(a)*r);sets[1].push({p:n.clone().multiplyScalar(.42),q:face(n),s:.8,c:C.w});continue}
 const k=cent[i%6],n=V(g(),g(),g()),hit=i>=50&&i<62;
 const pos=k.clone().add(V(g()*1.25,g()*1.0,g()*1.25));
 if(hit){pos.copy(k).multiplyScalar(.5+.12*(i%3));links[1].push(V(0,0,0),pos.clone())}
 sets[1].push({p:pos,q:face(n),s:hit?1.5:.5,c:hit?C.a:[C.s,C.m,C.v][i%3]});}
/* agents: one supervisor, four specialists, messages between */
const hub=[V(0,0,0),V(-2.7,1.35,.5),V(2.7,1.35,-.5),V(-2.5,-1.6,-.5),V(2.5,-1.6,.6)];
const ball=(o,n,R,c,s)=>{for(let i=0;i<n;i++){const y=1-(i+.5)*2/n,r=Math.sqrt(1-y*y),a=i*2.39996,d=V(Math.cos(a)*r,y,Math.sin(a)*r);sets[2].push({p:d.clone().multiplyScalar(R).add(o),q:face(d),s,c})}};
ball(hub[0],300,1.18,C.w,.86);for(let i=1;i<5;i++){ball(hub[i],140,.74,[0,C.s,C.v,C.m,C.w][i],.8);links[2].push(hub[0],hub[i])}
for(let i=0;i<40;i++){const h=hub[1+i%4],f=.42+.032*Math.floor(i/4),d=h.clone();sets[2].push({p:d.multiplyScalar(f),q:face(h),s:i<20?.42:.42,c:C.a,m:1})}
/* deployment: six containers, 150 surface tiles each */
[[-1.6,-1.2],[0,-1.2],[1.6,-1.2],[-.8,.3],[.8,.3],[0,1.8]].forEach(([x,y],b)=>{for(let f=0;f<6;f++)for(let i=0;i<25;i++){
 const u=(i%5-2)*P,v=(Math.floor(i/5)-2)*P,h=2.5*P,s=f%2?-1:1,ax=f>>1;
 const p=ax===0?V(s*h,u,v):ax===1?V(u,s*h,v):V(u,v,s*h),n=ax===0?V(s,0,0):ax===1?V(0,s,0):V(0,0,s);
 sets[3].push({p:p.add(V(x,y-.3,0)),q:face(n),s:1,c:ax===2&&v>P?C.a:[C.w,C.m,C.v,C.s,C.w,C.s][b]});}});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,60),root=new T.Group();root.scale.setScalar(.93);scene.add(root);const floor=new T.GridHelper(26,26,0x46507a,0x2f375a);floor.position.y=-3.1;scene.add(floor);
scene.add(new T.HemisphereLight(0xffffff,0x4a5384,2.1));const sun=new T.DirectionalLight(0xffffff,1.9);sun.position.set(3,5,8);scene.add(sun);
const mesh=new T.InstancedMesh(new T.BoxGeometry(.235,.235,.035),new T.MeshLambertMaterial(),N);mesh.frustumCulled=false;root.add(mesh);
const lines=links.map(l=>{if(!l)return null;const o=new T.LineSegments(new T.BufferGeometry().setFromPoints(l),new T.LineBasicMaterial({color:0xd5dcf7,transparent:true,opacity:0}));root.add(o);return o});
const cur=sets[0].map(t=>({p:t.p.clone(),q:t.q.clone(),s:t.s,c:t.c.clone()})),dummy=new T.Object3D();
const tint=()=>{paint();floor.material.vertexColors=false;floor.material.color.set(LOOK.grid);floor.material.needsUpdate=true;lines.forEach(l=>l&&l.material.color.set(LOOK.line));show()};tint();
const view=[[.5,.16],[.3,.12],[.25,.18],[.6,.34]];
let ry=.5,rx=.12,dx=0,dy=0,drag=null,last=0,vis=true,snap=calm;
gl.setClearColor(0,0);gl.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));box.append(gl.domElement);box.classList.add('ready');
const size=()=>{const w=box.clientWidth,h=box.clientHeight;gl.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(11.2,13.4/cam.aspect);cam.updateProjectionMatrix();if(calm)draw(0)};
function draw(t){
 const S=sets[stage];
 for(let i=0;i<N;i++){const a=cur[i],b=S[i],k=snap?1:.045+.05*((i*37%100)/100);
  let tp=b.p;if(b.m&&!calm){const f=.42+.32*((i*.137+t*.00012)%1);tp=hub[1+(i-860)%4].clone().multiplyScalar(f)}
  a.p.lerp(tp,k);a.q.slerp(b.q,k);a.s+=(b.s-a.s)*k;a.c.lerp(b.c,k);
  dummy.position.copy(a.p);dummy.quaternion.copy(a.q);dummy.scale.setScalar(a.s);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,a.c)}
 mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;
 lines.forEach((l,i)=>{if(l){l.material.opacity+=((i===stage?.75:0)-l.material.opacity)*(snap?1:.06);l.visible=l.material.opacity>.01}});
 const e=snap?1:.05,sway=calm?0:Math.sin(t*.0004)*.14;
 ry+=(view[stage][0]+dx+sway-ry)*e;rx+=(view[stage][1]+dy-rx)*e;root.rotation.set(rx,ry,0);gl.render(scene,cam)}
function loop(t){if(!vis)return;requestAnimationFrame(loop);if(!since)since=t;if(auto&&t-since>6500){since=t;go((stage+1)%4)}if(t-last>12){last=t;draw(t)}}
show=()=>{if(calm)draw(0)};show();
box.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,dx,dy];auto=false;box.setPointerCapture(e.pointerId)});
box.addEventListener('pointermove',e=>{if(!drag)return;dx=drag[2]+(e.clientX-drag[0])*.008;dy=Math.max(-.8,Math.min(.8,drag[3]+(e.clientY-drag[1])*.006));if(calm)draw(0)});
for(const n of['pointerup','pointercancel'])box.addEventListener(n,()=>drag=null);
const ro=new ResizeObserver(size);ro.observe(box);size();
if(!calm){vis=false;const io=new IntersectionObserver(([e])=>{const was=vis;vis=e.isIntersecting;if(vis&&!was){since=0;requestAnimationFrame(loop)}});io.observe(box)}
}
}

{
/* the role types itself once; the space is reserved so nothing jumps */
const el=document.getElementById('typed'),full=el.textContent;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let n=0;const shown=document.createElement('span'),rest=document.createElement('u');shown.className='c';el.replaceChildren(shown,rest);
const tick=()=>{shown.textContent=full.slice(0,n);rest.textContent=full.slice(n);if(n++<full.length)setTimeout(tick,75);else setTimeout(()=>shown.className='',1400)};tick()}
}
{
/* 3D background: a rolling field of tiles with sheets floating above it */
let gl=null;const small=innerWidth<700,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{if(window.THREE)gl=new THREE.WebGLRenderer({antialias:!small,powerPreference:'low-power'})}catch(e){}
if(gl){
const T=THREE,W=small?34:64,D=small?34:44,G=1.15,N=W*D,F=small?26:60,bg=0x1b2033;
const cv=gl.domElement;cv.id='sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const scene=new T.Scene();scene.background=new T.Color(bg);scene.fog=new T.Fog(bg,9,42);
const cam=new T.PerspectiveCamera(52,1,.1,80);
scene.add(new T.HemisphereLight(0xe6eaff,0x10131f,1.5));const sun=new T.DirectionalLight(0xffffff,1.5);sun.position.set(-6,9,2);scene.add(sun);
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const o=new T.Object3D(),mat=()=>new T.MeshLambertMaterial();
const field=new T.InstancedMesh(new T.BoxGeometry(1,.5,1),mat(),N),sheets=new T.InstancedMesh(new T.BoxGeometry(.62,.84,.03),mat(),F);
field.frustumCulled=sheets.frustumCulled=false;scene.add(field,sheets);
const tone=['#262d49','#2c3455','#343d63','#404a76'].map(c=>new T.Color(c)),lit=['#b0404f','#8d3644','#5c6bb0'].map(c=>new T.Color(c));
const pick=Array.from({length:N},(_,i)=>rnd()<.014?lit[i%3]:tone[Math.floor(rnd()*4)]);
const fl=[];for(let i=0;i<F;i++){fl.push({x:(rnd()-.5)*34,y:rnd()*15,z:-4-rnd()*24,a:rnd()*6,b:rnd()*6,s:.6+rnd()*.7});}
const paint=()=>{const L=LOOK;tone.forEach((x,i)=>x.set(L.tone[i]));lit.forEach((x,i)=>x.set(L.lit[i]));scene.background.set(L.bg);scene.fog.color.set(L.bg);pick.forEach((x,i)=>field.setColorAt(i,x));for(let i=0;i<F;i++)sheets.setColorAt(i,[lit[0],lit[2],tone[2],tone[3]][i%4]);field.instanceColor.needsUpdate=sheets.instanceColor.needsUpdate=true};paint();
let mx=0,my=0,cx=0,cy=0,sc=scrollY,last=0;
const draw=t=>{
 sc+=(scrollY-sc)*(still?1:.08);cx+=(mx-cx)*.04;cy+=(my-cy)*.04;
 const go=sc*.006,off=go%G,row=Math.floor(go/G),w=t*.00045;
 for(let j=0;j<D;j++)for(let i=0;i<W;i++){const x=(i-W/2+.5)*G,z=6-j*G+off,wz=j+row;
  const y=Math.sin(i*.34+w)*.75+Math.cos(wz*.3-w*.8)*.85+Math.sin((i+wz)*.17+w*.6)*.7;
  o.position.set(x,y-4.6,z);o.rotation.set(0,0,0);o.scale.setScalar(1);o.updateMatrix();field.setMatrixAt(j*W+i,o.matrix)}
 field.instanceMatrix.needsUpdate=true;
 fl.forEach((f,i)=>{const y=((f.y+sc*.004*f.s+t*.00012*f.s)%15+15)%15-3.5;o.position.set(f.x,y,f.z);o.rotation.set(f.a+t*.00013,f.b+t*.00017,0);o.scale.setScalar(f.s);o.updateMatrix();sheets.setMatrixAt(i,o.matrix)});
 sheets.instanceMatrix.needsUpdate=true;
 cv.style.opacity=(.85-.47*Math.min(1,sc/(innerHeight*.8)));
 cam.position.set(cx*2.2,1.7-cy*.9,9);cam.lookAt(cx*.6,-.4,-8);gl.render(scene,cam)};
const size=()=>{gl.setPixelRatio(Math.min(devicePixelRatio,small?1:1.5));gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();if(still)draw(0)};
addEventListener('resize',size);size();
if(still)addEventListener('scroll',()=>draw(0),{passive:true});
else{addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
 const loop=t=>{requestAnimationFrame(loop);if(t-last>(small?32:15)){last=t;draw(t)}};requestAnimationFrame(loop)}
}
}
