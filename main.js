{
const $=i=>document.getElementById(i),K=['#8fdcf2','#ffb48f','#9fe3c4','#f3d08a'];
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
const chips=t=>`<div class="chips">${t.split(', ').map(x=>`<span>${x}</span>`).join('')}</div>`;
$('cases').innerHTML=cases.map((c,n)=>`<article class="card case" style="--k:${K[n]}">
<div class="model" aria-hidden="true"><div class="iso">${c.s.map((s,i)=>`<div class="slab" data-i="${i}" style="--z:${(2-i)*48}px"></div>`).reverse().join('')}</div></div>
<div class="layers" role="group" aria-label="Architecture layers">${c.s.map((s,i)=>`<button type="button" data-i="${i}" aria-label="${s[0]}">${i+1}</button>`).join('')}</div>
<p class="step" aria-live="polite"></p>
<p class="tag">${c.m}</p><h3>${c.t}</h3><p class="why">${c.w}</p><p class="result">${c.r}</p>${chips(c.k)}</article>`).join('');
const live=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches;
document.querySelectorAll('.case').forEach((c,n)=>{
 const text=c.querySelector('.step'),iso=c.querySelector('.iso');
 const pick=i=>{c.querySelectorAll('[data-i]').forEach(e=>{const on=e.dataset.i==i;e.classList.toggle('on',on);if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',on)});
  const b=document.createElement('b');b.textContent=cases[n].s[i][0];text.replaceChildren(b,cases[n].s[i][1])};
 c.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)pick(b.dataset.i)});
 pick([2,1,2,4][n]);
 if(live)c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();iso.style.setProperty('--rz',-45+((e.clientX-r.left)/r.width-.5)*40+'deg');iso.style.setProperty('--rx',60-((e.clientY-r.top)/r.height-.5)*14+'deg')});
});
const sk={'Generative AI and agents':'Claude, GPT-4, Llama, Mistral Large, Amazon Nova, LangGraph, LangChain, AWS Strands Agents, Semantic Kernel, Model Context Protocol',
'Retrieval and search':'Advanced RAG, hybrid search, reranking, LlamaIndex, Haystack, Pinecone, pgvector, OpenSearch, Elasticsearch, FAISS',
'Fine-tuning and evaluation':'PEFT, LoRA, QLoRA, quantization, RLHF, Ragas, TruLens, golden datasets, LLM-as-a-judge',
'Machine learning and data':'scikit-learn, XGBoost, TensorFlow, Hugging Face Transformers, PySpark, SQL, Pandas',
'Cloud':'AWS Bedrock, Bedrock AgentCore, SageMaker, Amazon EKS, AWS Lambda, Azure OpenAI, Azure Machine Learning, AKS, Azure Functions, Azure Data Factory',
'Engineering and operations':'Python, TypeScript, FastAPI, Flask, Docker, Kubernetes, CI/CD, MLflow, Airflow, CloudWatch, OpenTelemetry, pytest'};
$('sk').innerHTML=Object.entries(sk).map(([a,b])=>`<div class="card"><h3>${a}</h3>${chips(b)}</div>`).join('');
const jobs=[
['May 2024 to present','Senior AI Engineer (Full Stack)','Healthcare company, Georgia',['Lead an agentic clinical documentation assistant on AWS Bedrock with LangGraph and Strands agents.','Build MCP servers that give agents audited, PHI-safe access to EHR lookup, code search and payer policy tools.','Gate every release on faithfulness, relevance and hallucination scores from golden datasets.']],
['Jul 2021 to Apr 2024','Senior AI/ML Engineer','State government agency, Minnesota',['Introduced a GPT-4 policy assistant that gives caseworkers cited answers to eligibility questions.','Built event-driven document intake with OCR and classification, reducing case backlog and manual handoffs.','Protected resident data with single sign-on, role-based access, masking and audit logging.']],
['Apr 2019 to Jun 2021','Machine Learning Engineer','Global bank, Pennsylvania',['Delivered a risk analytics platform for early detection of trade settlement failures.','Cut model release cycles from several weeks to 3 days with automated retraining and scoring.','Trained autoencoders that flag unusual payment patterns for AML and fraud monitoring.']],
['Aug 2017 to Mar 2019','Data Science Engineer','Global retail and restaurant brand, Washington',['Built store-level demand forecasts that supported inventory and labor planning.','Modeled customer churn and offer response for the loyalty program, and ran A/B tests for national rollouts.']],
['Jul 2015 to Jul 2017','Python Developer','Biopharmaceutical company, Bengaluru',['Built REST APIs and ETL jobs for manufacturing, quality and laboratory systems.','Enforced validation rules and audit trails for GxP and 21 CFR Part 11 compliance.']]];
$('jobs').innerHTML=jobs.map(j=>`<li class="job"><time>${j[0]}</time><div><h3>${j[1]}</h3><p class="org">${j[2]}</p><ul>${j[3].map(x=>`<li>${x}</li>`).join('')}</ul></div></li>`).join('')+'<li class="job"><time>Education</time><div><h3>Bachelor’s in Information Technology</h3><p class="org">Sathyabama Institute of Science and Technology</p></div></li>';
}

{
/* 3D neural network: signals enter on the left, pass through each layer and leave as one answer */
let gl=null;const small=innerWidth<820,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{if(window.THREE)gl=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
if(gl){
const T=THREE,cv=gl.domElement;cv.id='net';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.1,80),net=new T.Group(),tilt=new T.Group();cam.position.z=11;tilt.add(net);scene.add(tilt);
let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const ice=new T.Color('#8fdcf2'),deep=new T.Color('#2f8fb0'),peach=new T.Color('#ffb48f'),white=new T.Color('#ffffff');
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.22,'#ffffffd0');g.addColorStop(.5,'#ffffff30');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const points=(pos,col,size,opacity)=>{const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(pos,3));b.setAttribute('color',new T.Float32BufferAttribute(col,3));return new T.Points(b,new T.PointsMaterial({size,map:dot,vertexColors:true,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}))};
/* layers of nodes along the x axis */
const counts=small?[12,20,26,20,9,1]:[16,30,42,34,14,1],radii=[1.5,2.15,2.55,2.1,1.2,0],layers=counts.map((n,l)=>Array.from({length:n},(_,i)=>{const r=radii[l]*Math.sqrt((i+.5)/n),a=i*2.39996+l;return new T.Vector3((l-2.5)*1.25+(rnd()-.5)*.1,Math.sin(a)*r,Math.cos(a)*r)}));
const tone=x=>x<0?deep.clone().lerp(ice,1+x/3.2):ice.clone().lerp(peach,Math.min(1,x/2.6));
const pos=[],col=[];layers.flat().forEach(p=>{const c=tone(p.x);pos.push(p.x,p.y,p.z);col.push(c.r,c.g,c.b)});
net.add(points(pos,col,.34,1));
/* links to the nearest nodes of the next layer */
const lp=[],lc=[],out=new Map();
layers.slice(0,-1).forEach((A,l)=>A.forEach(p=>{const s=radii[l+1]/(radii[l]||1),to=layers[l+1].map(q=>[(q.y-p.y*s)**2+(q.z-p.z*s)**2,q]).sort((x,y)=>x[0]-y[0]).slice(0,3).map(x=>x[1]);out.set(p,to);to.forEach(q=>{for(const v of[p,q]){const c=tone(v.x);lp.push(v.x,v.y,v.z);lc.push(c.r,c.g,c.b)}})}));
const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));lg.setAttribute('color',new T.Float32BufferAttribute(lc,3));
net.add(new T.LineSegments(lg,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.3,depthWrite:false,blending:T.AdditiveBlending})));
/* the answer */
const end=layers[5][0],glow=new T.Sprite(new T.SpriteMaterial({map:dot,color:'#ff9a6b',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));glow.position.copy(end);net.add(glow);
const gem=new T.Mesh(new T.IcosahedronGeometry(.2,1),new T.MeshBasicMaterial({color:'#ffd9c4'}));gem.position.copy(end);net.add(gem);
/* signals */
const any=a=>a[Math.floor(rnd()*a.length)],start=()=>{const p=any(layers[0]);return[p,any(out.get(p))]};
const M=small?40:80,msg=Array.from({length:M},()=>{let e=start();for(let k=Math.floor(rnd()*4);k--;)e=[e[1],any(out.get(e[1]))];return{e,t:rnd(),v:.7+rnd()*.6}}),mp=points(new Array(M*3).fill(0),new Array(M*3).fill(1),.3,1);net.add(mp);
/* stars */
const sp=[],sc=[];for(let i=0;i<(small?220:520);i++){sp.push((rnd()-.5)*44,(rnd()-.5)*28,-6-rnd()*22);const b=.25+rnd()*.5;sc.push(b*.8,b*.95,b)}const stars=points(sp,sc,.1,.9);scene.add(stars);
let mx=0,my=0,cx=0,cy=0,sy=scrollY,last=0,wide=true;
const draw=(t,dt)=>{
 sy+=(scrollY-sy)*(still?1:.09);cx+=(mx-cx)*.05;cy+=(my-cy)*.05;const f=Math.min(1,sy/(innerHeight*.9));
 tilt.position.set(wide?2.55+f*.6:-.15,wide?.1:.6-f*.4,0);tilt.scale.setScalar(wide?.86-f*.04:.6);
 cv.style.opacity=wide?1-f*.72:.42-f*.18;
 net.rotation.x=t*.00011+sy*.0011;tilt.rotation.set(cy*.14,-.55+cx*.3,.06);const g=1.9+Math.sin(t*.002)*.25;glow.scale.setScalar(g);
 const A=mp.geometry.attributes.position;msg.forEach((m,i)=>{m.t+=m.v*dt;if(m.t>1){const next=out.get(m.e[1]);m.e=next?[m.e[1],any(next)]:start();m.t=0}const [p,q]=m.e;A.setXYZ(i,p.x+(q.x-p.x)*m.t,p.y+(q.y-p.y)*m.t,p.z+(q.z-p.z)*m.t)});A.needsUpdate=true;
 stars.position.set(-cx*.5,sy*.0012+cy*.3,0);gl.render(scene,cam)};
const size=()=>{wide=innerWidth>=820;gl.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.position.z=wide?Math.max(11,17.5/cam.aspect):13;cam.updateProjectionMatrix();if(still)draw(0,0)};
addEventListener('resize',size);size();
if(still)addEventListener('scroll',()=>draw(0,0),{passive:true});
else{addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
 const loop=t=>{requestAnimationFrame(loop);if(t-last>14){draw(t,Math.min(.05,(t-last)/1000));last=t}};requestAnimationFrame(loop)}
}
}
