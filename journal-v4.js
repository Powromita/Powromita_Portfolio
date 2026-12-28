const $=id=>document.getElementById(id);
const cases={
cocoon:{name:"COCOON",sub:"Physics-guided thermal shelter design",tech:"Python · FastAPI · Next.js · React · TypeScript · AWS EC2 · ANSYS · PyMAPDL",parts:[["The problem","Cold-climate shelter design involves trade-offs between layout, heat transfer, solar gains and indoor conditions. A simulation platform makes it possible to explore those conditions before construction."],["The implementation","COCOON combines a multi-floor, multi-room layout workflow with a Python resistance-capacitance thermal model. The model simulates transient heat transfer and solar gains across configurable layouts."],["Validation","I built an independent PyMAPDL validation pipeline for a 47 m² shelter model. Python RC predictions were compared against ANSYS simulation outputs using MAE, RMSE and R². The validation workflow was deployed on AWS EC2."],["Scope and results","The resume documents nine user-built projects and 3,600-second transient simulations. The Lab's insulation explorer is a simplified illustrative model, not a reproduction of COCOON's full simulation."]]},
converse:{name:"Converse",sub:"AI-integrated LMS SaaS platform",tech:"Next.js · TypeScript · Supabase · PostgreSQL · Vapi · GPT APIs · Stripe",parts:[["The problem","Text-heavy learning platforms can limit the feeling of interaction. Converse explores learning through voice conversations with subject-specific AI tutors."],["The implementation","GPT APIs and Vapi power speech-to-text, text-to-speech and conversational responses. Embedding-based semantic retrieval helps supply relevant context to the tutor; automated assessment generation extends the experience beyond conversation."],["Results","The resume reports sub-2-second voice latency and 85% quiz accuracy on sample content. These figures describe the project's reported testing, rather than a general guarantee of performance."],["Next iteration","An Agensi employee discovered the Converse GitHub repository and contacted me about the marketplace. I'm now developing an extended AI tutor for that context. The Lab's signal-path demo is explanatory, not a live tutor."]]},
eazy:{name:"EazyVenue",sub:"Real-time venue booking platform",tech:"Next.js · Fastify · GraphQL · PostgreSQL · WebSockets · Socket.IO",parts:[["The problem","Multiple customers can attempt to reserve the same venue at the same time. Availability must remain consistent even when requests compete."],["The implementation","I independently built the frontend booking workflows, Fastify services and GraphQL APIs backed by PostgreSQL. Atomic transactional booking operations prevent duplicate reservations."],["Real-time updates","Socket.IO venue rooms support joining, leaving and availability update events so connected clients can stay informed."],["Results","A test of 20 parallel booking requests allowed exactly one successful booking and zero double bookings. The Lab experiment illustrates that outcome and is not connected to the production database."]]},
cloud:{name:"Adaptive cloud resource scheduling",sub:"ML-based resource-usage forecasting",tech:"Python · PyTorch · CNN-BiLSTM · RevIN · Attention · scikit-learn · Bitbrains",parts:[["The problem","Reactive scheduling can struggle when resource demand changes unexpectedly. Forecasting provides a way to explore how anticipatory scheduling might meet demand."],["The implementation","I built a forecasting pipeline with CNN-BiLSTM, RevIN, attention and P50/P90 quantile estimation, alongside anomaly detection for unusual resource-use patterns."],["Evaluation","Across 381 held-out VMs, the model achieved 3.78 percentage points MAE and 20.3% lower error than persistence."],["Scheduling impact","Predictive, reactive and oracle scheduling strategies were evaluated. The reported evaluation found 16.8% lower unmet demand while maintaining 90.2% P90 coverage. The interactive chart uses synthetic illustrative data, not the evaluation dataset."]]},
research:{name:"Beyond the CGPA",sub:"Research internship at SPJIMR · January–June 2026",tech:"Python · Nonlinear modelling · OLS regression · Spearman correlation · Coefficient of variation",parts:[["Research question","How might a performance index incorporate individual difficulty and effort alongside conventional academic outcomes?"],["The approach","I developed an Academic Performance Index using nonlinear effort modelling and individual-baseline difficulty measures."],["Dataset and validation","The synthetic dataset consisted of 36,000 records across 1,000 students, six terms and 24 courses. The index was validated against CGPA rankings using Spearman correlation (ρ = 0.97)."],["Further analysis","OLS regression and coefficient of variation were used to assess performance trends and consistency. Because the dataset is synthetic, the result should not be treated as validation on real-world student outcomes."]]}}
const dialog=$("caseDialog");
document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>{const c=cases[b.dataset.case];$("caseContent").innerHTML='<p class="eyebrow">'+c.sub+'</p><h2 id="caseTitle">'+c.name+'</h2><div class="tech-list">'+c.tech+'</div>'+c.parts.map(p=>'<h3>'+p[0]+'</h3><p>'+p[1]+'</p>').join("");const links={cocoon:["https://github.com/Powromita/COCOON","https://cocoon-beta.vercel.app/"],converse:["https://github.com/Powromita/converse-ai-lms"],eazy:["https://github.com/Powromita/EazyVenue"],cloud:["https://github.com/Powromita/MLCloudScheduler"]}[b.dataset.case]; if(links) $("caseContent").insertAdjacentHTML("beforeend",'<div class="article-links">'+links.map((url,i)=>'<a class="button" href="'+url+'" target="_blank" rel="noopener noreferrer">'+(i===0?"GitHub repository":"Visit live project")+'</a>').join("")+'</div>');dialog.showModal();$("closeDialog").focus();}));
$("closeDialog").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});document.querySelectorAll(".project").forEach(p=>{const was=p.hidden;p.hidden=b.dataset.filter!=="all"&&!p.dataset.category.split(" ").includes(b.dataset.filter);if(was&&!p.hidden&&!matchMedia("(prefers-reduced-motion: reduce)").matches)p.animate([{opacity:.74,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:220,easing:"ease-out"})});updateFilterIndicator();}));


// Day/night switch: native button semantics; preference persists between pages.
const themeButton=$("themeSwitch");
const themeHint=$("themeHint");
const root=document.documentElement;
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
let changing=false;
function syncTheme(t){
 root.dataset.theme=t;
 const dark=t==="night";
 themeButton.setAttribute("aria-checked",String(dark));
 themeHint.textContent=dark?"Switch to day mode":"Switch to night mode";
 try{localStorage.setItem("portfolio-theme",t)}catch{}
}
syncTheme(root.dataset.theme==="night"?"night":"day");
themeButton.addEventListener("click",async e=>{
 if(changing)return;
 const t=root.dataset.theme==="night"?"day":"night";
 if(reduceMotion.matches||typeof document.startViewTransition!=="function"){syncTheme(t);return}
 changing=true;
 const box=themeButton.getBoundingClientRect();
 const x=box.x+box.width/2,y=box.y+box.height/2,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 root.classList.add("theme-changing");
 try{
   const vt=document.startViewTransition(()=>syncTheme(t));
   await vt.ready;
   root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:440,easing:"cubic-bezier(.2,.7,.25,1)",pseudoElement:"::view-transition-new(root)"});
   await vt.finished;
 }catch{syncTheme(t)}finally{changing=false;root.classList.remove("theme-changing")}
});

// Reading progress: a single animation frame per scroll, never a continuous loop.
const reading=$("readingLine");
let progressFrame=0;
function drawProgress(){progressFrame=0;const max=root.scrollHeight-innerHeight;reading.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`}
addEventListener("scroll",()=>{if(!progressFrame)progressFrame=requestAnimationFrame(drawProgress)},{passive:true});
addEventListener("resize",drawProgress);drawProgress();

// Segmented-control indicator. The buttons remain usable without JS animation.
const filters=document.querySelector(".filters");
let indicator;
function updateFilterIndicator(){
 if(!filters||!indicator)return;
 const b=filters.querySelector(".active");
 if(!b)return;
 const f=filters.getBoundingClientRect(),a=b.getBoundingClientRect();
 indicator.style.width=a.width+"px";indicator.style.height=a.height+"px";
 indicator.style.transform=`translate(${a.left-f.left}px,${a.top-f.top}px)`;
}
if(filters){indicator=document.createElement("span");indicator.className="filter-indicator";indicator.setAttribute("aria-hidden","true");filters.prepend(indicator);filters.dataset.enhanced="true";updateFilterIndicator();if("ResizeObserver"in window)new ResizeObserver(updateFilterIndicator).observe(filters);if(document.fonts)document.fonts.ready.then(updateFilterIndicator);addEventListener("resize",updateFilterIndicator)}

// A small, inspectable layer on the cover artwork; no fabricated simulation data.
const openNotes=$("showNotes"),notes=$("modelNotes"),closeNotes=$("closeNotes");
if(openNotes&&notes&&closeNotes){
 function showNotes(){notes.hidden=false;openNotes.setAttribute("aria-expanded","true");closeNotes.focus({preventScroll:true})}
 function hideNotes(){notes.hidden=true;openNotes.setAttribute("aria-expanded","false");openNotes.focus({preventScroll:true})}
 openNotes.addEventListener("click",showNotes);closeNotes.addEventListener("click",hideNotes);
 notes.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();hideNotes()}});
}

// Pointer-responsive artwork. Small offsets only; never tilt or move the whole card.
const finePointer=matchMedia("(hover:hover) and (pointer:fine)");
if(finePointer.matches){
 document.querySelectorAll("[data-art-motion],.story-art,.work-art").forEach(el=>{
  let frame=0,last;
  const render=()=>{frame=0;if(!last)return;const b=el.getBoundingClientRect();const x=Math.min(1,Math.max(0,(last.clientX-b.left)/b.width)),y=Math.min(1,Math.max(0,(last.clientY-b.top)/b.height));el.style.setProperty("--art-x",((x-.5)*7).toFixed(2)+"px");el.style.setProperty("--art-y",((y-.5)*7).toFixed(2)+"px");el.style.setProperty("--light-x",x*100+"%");el.style.setProperty("--light-y",y*100+"%")};
  el.addEventListener("pointerenter",()=>{if(!reduceMotion.matches)el.dataset.active="true"});
  el.addEventListener("pointermove",e=>{if(reduceMotion.matches)return;last=e;if(!frame)frame=requestAnimationFrame(render)},{passive:true});
  el.addEventListener("pointerleave",()=>{last=null;if(frame)cancelAnimationFrame(frame);frame=0;delete el.dataset.active;el.style.setProperty("--art-x","0px");el.style.setProperty("--art-y","0px")});
 });
}

// Different entrances based on content: gentle slide for copy, mask for art,
// small horizontal reveal for the workbench. No hidden/unrendered page content.
if(!reduceMotion.matches&&typeof Element.prototype.animate==="function"){
 const ease="cubic-bezier(.22,1,.36,1)";
 const play=(el,kind)=>{
  if(reduceMotion.matches)return;
  const frames=kind==="art"?[{clipPath:"inset(0 1.8% 0 1.8%)",opacity:.8,transform:"translateY(7px)"},{clipPath:"inset(0 0 0 0)",opacity:1,transform:"none"}]:
  kind==="side"?[{opacity:.72,transform:"translateX(9px)"},{opacity:1,transform:"none"}]:
  kind==="title"?[{opacity:.78,transform:"translateY(8px)"},{opacity:1,transform:"none"}]:
  [{opacity:.77,transform:"translateY(12px)"},{opacity:1,transform:"none"}];
  el.animate(frames,{duration:kind==="art"?620:kind==="title"?480:440,easing:ease});
 };
 document.querySelectorAll(".masthead h1,.page-intro h1").forEach(el=>play(el,"title"));
 document.querySelectorAll(".cover-art").forEach(el=>play(el,"art"));
 if("IntersectionObserver"in window){
  const elements=[...document.querySelectorAll(".story-art,.section-heading h2,.work-copy,.work-art,.experiment,.dispatch,.lower>div,.about-article .detail-row,.timeline article")];
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);if(entry.target.hidden)return;const kind=entry.target.matches(".story-art,.work-art")?"art":entry.target.matches(".dispatch,.timeline article")?"side":"copy";play(entry.target,kind)}}),{threshold:.16});
  elements.forEach(el=>{if(el.getBoundingClientRect().top>innerHeight*.88)observer.observe(el)})
 }
}
