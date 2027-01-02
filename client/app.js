const $=s=>document.querySelector(s);
const accessRoot=document.documentElement;
const accessMedia=matchMedia("(prefers-reduced-motion: reduce)");
const accessContrast=matchMedia("(prefers-contrast: more)");
const accessForcedColors=matchMedia("(forced-colors: active)");
const accessTransparency=matchMedia("(prefers-reduced-transparency: reduce)");
const preferenceKey="angelitos-access-v1";
const preferenceNames=["large","contrast","motion","navigation","narration","reading"];
let accessPreferences={};
try{const saved=JSON.parse(localStorage.getItem(preferenceKey)||"{}");for(const name of preferenceNames)accessPreferences[name]=saved?.[name]===true;}catch{}
function reducedMotion(){return accessMedia.matches||accessPreferences.motion===true}
const accessQueries=[accessMedia,accessContrast,accessForcedColors,accessTransparency];
function systemAccessRequested(){return accessQueries.some(query=>query.matches)}
function applyAccessPreferences(){
 for(const name of preferenceNames)accessRoot.classList.toggle("access-"+name,accessPreferences[name]===true);
 accessRoot.classList.toggle("access-system-motion",accessMedia.matches);
 accessRoot.classList.toggle("access-system-contrast",accessContrast.matches);
 // Adapt only to explicitly exposed display preferences; never infer a disability.
 accessRoot.classList.toggle("access-system-navigation",systemAccessRequested());
}
applyAccessPreferences();

const products=[
 {name:"Brindis",file:"brindis.webp",alt:"Copa de brindis con bebida dorada y burbujas"},
 {name:"Tres bocadillos",file:"bocadillos.webp",alt:"Tres bocadillos en plato blanco, dos de hojaldre y uno dulce"},
 {name:"Arroz con maíz",file:"arroz.webp",alt:"Arroz con maíz servido en plato blanco"},
 {name:"Cordon bleu",file:"pollo.webp",alt:"Cordon bleu dorado servido en plato blanco"},
 {name:"Ensalada mixta",file:"ensalada.webp",alt:"Ensalada mixta de lechuga, tomate y pepino"},
 {name:"Pie de limón",file:"pie.webp",alt:"Porción de pie de limón con merengue"},
 {name:"Café",file:"cafe.webp",alt:"Taza de café caliente sobre plato blanco"},
 {name:"Té caliente",file:"tecaliente.webp",alt:"Taza de té caliente con bolsita de té"},
 {name:"Té frío",file:"tefrio.webp",alt:"Vaso de té frío con hielo"},
 {name:"Coca-Cola",file:"cola.webp",alt:"Vaso de Coca-Cola con hielo"},
 {name:"Ginger ale",file:"refresco.webp",alt:"Vaso de ginger ale con hielo"}
];
const featuredOrder=[0,1,6,7,8,2,3,4,5,9,10];
const serviceGalleries={
 menaje:{title:"Menaje",path:"./assets/menaje/",items:[
  {name:"Vajilla y cristalería",file:"vajilla.webp",alt:"Vajilla blanca, cubiertos, taza, copa y vaso para el baby shower"},
  {name:"Centro de mesa con oso de peluche y vela flotante",file:"centro.webp",alt:"Centro de mesa con oso de peluche y vela flotante"},
  {name:"Cubresilla blanca con lazo azul pastel",file:"silla.webp",alt:"Cubresilla blanca con lazo azul pastel"}]},
 equipo:{title:"Equipo",path:"./assets/equipo/",items:[
  {name:"Micrófono inalámbrico",file:"microfono.webp",alt:"Micrófono inalámbrico para la animación"},
  {name:"Sonido",file:"sonido.webp",alt:"Dos altavoces para el salón de eventos"},
  {name:"Iluminación",file:"iluminacion.webp",alt:"Dos luces móviles para eventos"},
  {name:"Aire acondicionado",file:"climatizacion.webp",alt:"Aire acondicionado del salón"}]},
 salon:{title:"Salón",path:"./assets/salon/",items:[
  {name:"Vista general del salón de eventos de Angelitos",file:"panoramica.webp",alt:"Vista general del salón decorado en azul y dorado"},
  {name:"Detalles de mesa con oso de peluche",file:"detalles.webp",alt:"Mesa preparada con oso de peluche, tazas, copas y vasos"},
  {name:"Salón con decoración en tonos pastel",file:"pastel.webp",alt:"Vista frontal del salón con mesas y sillas decoradas en verde menta y lavanda"}]}
};
function galleryItems(key){
 const gallery=serviceGalleries[key];return gallery?gallery.items.map(p=>({...p,src:gallery.path+p.file})):[];
}
// Una sola imagen maestra por fotografía; el encuadre es adaptativo.
const photoData={
 brindis:[.45],bocadillos:[.81],cafe:[.79],tecaliente:[.81],tefrio:[.67],
 arroz:[.81],pollo:[1.02,47.2],ensalada:[.81],pie:[.78],cola:[.57],refresco:[.57],
 vajilla:[.77],centro:[.76],silla:[.65],microfono:[.62],sonido:[.70],
 iluminacion:[.75],climatizacion:[1.04],
 panoramica:[0,50],detalles:[0,50],pastel:[0,50]
};
const photoDimensions={"climatizacion":[1672,941],"iluminacion":[1672,941],"microfono":[1672,941],"sonido":[1672,941],"centro":[1672,941],"silla":[1672,941],"vajilla":[1672,941],"arroz":[1672,941],"bocadillos":[1672,941],"brindis":[1680,936],"cafe":[1672,941],"cola":[1672,941],"ensalada":[1672,941],"pie":[1672,941],"pollo":[1672,941],"refresco":[1672,941],"tecaliente":[1672,941],"tefrio":[1672,941],"detalles":[2048,1536],"panoramica":[2048,1356],"pastel":[1536,1024]};
function universalSlide(src,name){
 const key=src.split("/").pop().replace(/\.webp$/,"");
 const [safe,focus=50]=photoData[key]||[.75,50];
 const salon=src.includes("/salon/");
 const [width,height]=photoDimensions[key];
 return '<div class="home-food gallery-slide '+(salon?"salon-universal":"universal-photo")+'" data-photo="'+esc(key)+'" style="--safe-ratio:'+safe+';--photo-pos:'+focus+'%"><div class="universal-frame"><img src="'+esc(src)+'" alt="'+esc(name)+'" width="'+width+'" height="'+height+'" loading="lazy" decoding="async" draggable="false"></div></div>';
}
function esc(v){return String(v??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]))}
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
function renderFoodGallery(){return featuredOrder.map(i=>{const p=products[i];return universalSlide('./assets/menu/'+p.file,p.alt)}).join("");}
function renderServiceGalleries(){
 const nextPanels={menaje:"equipo",equipo:"salon",salon:"resumen"};
 return Object.entries(serviceGalleries).map(([key,g])=>{
  const items=galleryItems(key);
  return '<section class="section service-gallery-section experience-screen" id="'+key+'"><div class="section-head"><h2>'+g.title+'<span>.</span></h2></div><div class="gallery-stage"><div class="home-gallery" id="'+key+'Rail" tabindex="0" role="region" aria-roledescription="carrusel" aria-label="Galería de '+g.title+'">'+items.map(p=>universalSlide(p.src,p.alt)).join("")+'</div><button class="swipe-cue" type="button" id="'+key+'RailSwipe" aria-controls="'+key+'Rail" aria-label="Deslizar lateralmente o avanzar a la siguiente fotografía">'+icon("swipeGesture")+'</button></div><button class="panel-next" data-scroll-target="'+nextPanels[key]+'" aria-label="Continuar a '+(key==="menaje"?"Equipo":key==="equipo"?"Salón":"Resumen")+'">'+icon("down")+'</button></section>';
 }).join("");
}
const current="home";
function scrollToPanel(id,focus=false){
 if(id!=="cinemaHero")releaseOpening();
 const section=document.getElementById(id);if(!section)return;
 if(focus){const heading=section.querySelector("h1,h2");if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
 section.scrollIntoView({behavior:reducedMotion()?"instant":"smooth",block:"start"});
}
function navigate(page,focus=false){
 if(page!=="home"&&page!=="explore")return;
 $("#heroVideo").pause();
 if(page==="explore"){releaseOpening();requestAnimationFrame(()=>scrollToPanel("servicios",focus))}
 else {showOpening(true);if(focus){const heading=$("#heading");heading.tabIndex=-1;heading.focus({preventScroll:true});}}
 requestAnimationFrame(updateCinema);
}
function slideOffsets(rail){return [...rail.children].map(c=>c.offsetLeft)}
function activeSlide(rail){
 const positions=slideOffsets(rail);let nearest=0,distance=Infinity;
 positions.forEach((x,i)=>{const d=Math.abs(x-rail.scrollLeft);if(d<distance){nearest=i;distance=d}});
 return nearest;
}
function goSlide(rail,index,animate=true){
 const positions=slideOffsets(rail);if(!positions.length)return;
 const target=Math.max(0,Math.min(index,positions.length-1));
 rail.scrollTo({left:positions[target],behavior:animate&&!reducedMotion()?"smooth":"auto"});
}
const pagerStates=new WeakMap();
const swipeStates=new WeakMap();
const announceTimers=new WeakMap();
function announceSlide(rail,i){
 clearTimeout(announceTimers.get(rail));
 announceTimers.set(rail,setTimeout(()=>{
  const bounds=rail.getBoundingClientRect();
  if(bounds.bottom<=0||bounds.top>=innerHeight||activeSlide(rail)!==i)return;
  const slide=rail.children[i],alt=slide?.querySelector("img")?.alt;
  const author=slide?.querySelector("figcaption")?.textContent.trim().replace(/^—\s*/, "");
  const type=rail.id==="testimoniosRail"?"Testimonio":"Fotografía";
  $("#galleryStatus").textContent=type+" "+(i+1)+" de "+rail.children.length+(alt?": "+alt:author?": "+author:".");
 },180));
}
function signalSwipeState(state){
 state.cue.dispatchEvent(new Event("angelitos:swipe-cue-state",{bubbles:true}));
}
function stopSwipe(state){
 if(!state)return;
 const wasDemonstrating=state.cue.classList.contains("is-demonstrating");
 clearTimeout(state.timer);state.timer=null;
 state.animation=null;state.waitForEnd=false;
 state.cue.classList.remove("is-demonstrating");
 if(wasDemonstrating){state.endedAt=performance.now();signalSwipeState(state);}
}
function pagerState(rail,fromScroll=false){
 if(!rail||!rail.clientWidth||!rail.children.length)return;
 const count=rail.children.length,i=activeSlide(rail);
 const swipe=swipeStates.get(rail);
 // Cancel the demonstration as soon as the gallery actually moves.
 if(fromScroll&&swipe?.cue.classList.contains("is-demonstrating")&&Math.abs(rail.scrollLeft-swipe.startLeft)>24)stopSwipe(swipe);
 if(pagerStates.get(rail)===i)return;
 pagerStates.set(rail,i);
 for(let n=Math.max(0,i-1);n<=Math.min(count-1,i+1);n++){
  const card=rail.children[n];
  if(card.dataset.foodBg&&!card.style.getPropertyValue("--food-bg"))card.style.setProperty("--food-bg","url('"+card.dataset.foodBg+"')");
 }
 const cue=$("#"+rail.id+"Swipe");
 if(cue){
  const item=rail.id==="testimoniosRail"?"reseña":"fotografía";
  cue.setAttribute("aria-label",i===count-1?"Inicio: volver a la primera "+item:"Siguiente "+item);
  const label=cue.querySelector(".access-nav-text");if(label)label.textContent=i===count-1?"Inicio":"Siguiente";
  const previous=document.getElementById(rail.id+"Previous");
  if(previous){if(i===0&&document.activeElement===previous)cue.focus({preventScroll:true});previous.hidden=i===0;}
 }
 if(fromScroll)announceSlide(rail,i);
}
function bindSwipeCue(rail){
 const cue=$("#"+rail.id+"Swipe");
 const type=rail.id==="testimoniosRail"?"reseña":"fotografía";
 cue.insertAdjacentHTML("beforeend",'<span class="access-nav-text">Siguiente</span>');
 const previous=document.createElement("button");
 previous.type="button";previous.className="swipe-previous";previous.id=rail.id+"Previous";previous.hidden=true;
 previous.setAttribute("aria-controls",rail.id);previous.setAttribute("aria-label","Anterior "+type);
 previous.innerHTML=icon("down")+'<span class="access-nav-text">Anterior</span>';
 cue.before(previous);
 previous.onclick=()=>{stopSwipe(swipeStates.get(rail));goSlide(rail,activeSlide(rail)-1);};
 rail.setAttribute("aria-describedby","galleryInstructions");
 [...rail.children].forEach((slide,i)=>{
  if(!slide.classList.contains("testimonial-slide")){
   slide.setAttribute("role","group");slide.setAttribute("aria-roledescription","fotografía");slide.setAttribute("aria-label",(i+1)+" de "+rail.children.length);
  }
 });
 cue.onclick=()=>{
  const i=activeSlide(rail),last=rail.children.length-1;
  stopSwipe(swipeStates.get(rail));
  goSlide(rail,i===last?0:i+1,i!==last);
 };
}

function bindPager(rail){
 let pending=false;
 rail.addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;pagerState(rail,true)})}},{passive:true});
 rail.addEventListener("keydown",e=>{if(e.target===rail&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();goSlide(rail,activeSlide(rail)+(e.key==="ArrowLeft"?-1:1));}});
 // Touch uses native snap; desktop mouse users may drag the gallery.
 let drag=null,suppressClick=false;
 rail.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,left:rail.scrollLeft,index:activeSlide(rail),moved:false};});
 rail.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;if(e.buttons!==1){drag=null;rail.classList.remove("is-dragging");return}const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)>9){drag.moved=true;rail.classList.add("is-dragging");rail.setPointerCapture(e.pointerId)}if(drag.moved){e.preventDefault();rail.scrollLeft=drag.left-dx;}});
 function endDrag(e){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;rail.classList.remove("is-dragging");if(!d.moved)return;const dx=e.clientX-d.x;suppressClick=true;goSlide(rail,d.index+(Math.abs(dx)>Math.min(80,rail.clientWidth*.12)?(dx<0?1:-1):0));setTimeout(()=>{suppressClick=false},100);}
 rail.addEventListener("pointerup",endDrag);rail.addEventListener("pointercancel",endDrag);
 rail.addEventListener("click",e=>{if(suppressClick){e.preventDefault();e.stopPropagation();suppressClick=false}},true);
 rail.addEventListener("dragstart",e=>e.preventDefault());
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.scrollTarget){scrollToPanel(b.dataset.scrollTarget,true);return}
 if(b.dataset.nav)navigate(b.dataset.nav,true);
});
const rail=$("#rail");
if(!rail.children.length)rail.innerHTML=renderFoodGallery();
function railState(){pagerState(rail)}
bindSwipeCue(rail);bindPager(rail);window.addEventListener("resize",railState);railState();
const serviceRails={};
function buildServiceGalleries(){
 const root=$("#serviceGalleries");
 if(!root.children.length)root.innerHTML=renderServiceGalleries();
 for(const key of Object.keys(serviceGalleries)){
  const r=$("#"+key+"Rail");
  serviceRails[key]=r;const refresh=()=>pagerState(r);
  bindSwipeCue(r);
  bindPager(r);window.addEventListener("resize",refresh);refresh();
 }
}
buildServiceGalleries();
const testimonialsRail=$("#testimoniosRail");
if(testimonialsRail){bindSwipeCue(testimonialsRail);bindPager(testimonialsRail);window.addEventListener("resize",()=>pagerState(testimonialsRail));pagerState(testimonialsRail);}

// The normal cue owns its three seconds on the animation timeline, not the entry callback.
// Animation identity prevents a cancelled earlier demonstration from hiding a later one.
function setupSwipeDemonstrations(){
 const sections=[...document.querySelectorAll(".swipe-cue")].map(cue=>({
  cue,section:cue.closest(".experience-screen"),rail:document.getElementById(cue.getAttribute("aria-controls")),
  shown:false,timer:null,animation:null,waitForEnd:false,startLeft:0,endedAt:null
 }));
 sections.forEach(state=>{
  swipeStates.set(state.rail,state);
  // Older engines without the Web Animations API still report CSS completion.
  const finish=event=>{
   if(state.waitForEnd&&event.target===state.cue&&event.animationName==="swipeCueReveal")stopSwipe(state);
  };
  state.cue.addEventListener("animationend",finish);
  state.cue.addEventListener("animationcancel",finish);
 });
 const states=new Map(sections.map(state=>[state.section,state]));
 function update(state,ratio){
  if(ratio>=.65&&!state.shown){
   state.shown=true;state.startLeft=state.rail.scrollLeft;state.endedAt=null;
   state.cue.classList.add("is-demonstrating");
   signalSwipeState(state);
   if(getComputedStyle(state.cue).animationName==="swipeCueReveal"){
    const animation=(state.cue.getAnimations?.()||[]).find(a=>a.animationName==="swipeCueReveal");
    if(animation?.finished){
     state.animation=animation;
     const finish=()=>{if(state.animation===animation)stopSwipe(state);};
     animation.finished.then(finish,finish);
    }else state.waitForEnd=true;
   }else{
    // Preserve the existing behavior for focus and accessibility preferences.
    state.timer=setTimeout(()=>stopSwipe(state),3000);
   }
  }else if(ratio<.25){
   state.shown=false;stopSwipe(state);
  }
 }
 if("IntersectionObserver"in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)update(states.get(entry.target),entry.intersectionRatio);
  },{threshold:[0,.25,.65]});
  sections.forEach(state=>observer.observe(state.section));
 }else{
  const refresh=()=>{
   for(const state of sections){
    const box=state.section.getBoundingClientRect();
    const visible=Math.max(0,Math.min(box.bottom,window.innerHeight)-Math.max(box.top,0));
    update(state,box.height?visible/box.height:0);
   }
  };
  window.addEventListener("scroll",refresh,{passive:true});
  window.addEventListener("resize",refresh);refresh();
 }
}
setupSwipeDemonstrations();
const heroVideo=$("#heroVideo"),heroFeedback=$("#heroFeedback"),heroStatus=$("#heroVideoStatus"),heroToggle=$("#heroToggle"),heroSound=$("#heroSound"),cinemaHero=$("#cinemaHero");
const heroSeek=$("#heroSeek"),heroSeekContainer=$("#heroSeekContainer"),heroTime=$("#heroTime");
const heroTimeText=seconds=>{
 const n=Math.max(0,Math.floor(Number.isFinite(seconds)?seconds:0));
 return Math.floor(n/60)+":"+String(n%60).padStart(2,"0");
};
function syncHeroProgress(){
 const duration=heroVideo.duration;
 const ready=Number.isFinite(duration)&&duration>0&&!heroVideo.error;
 const time=ready?Math.max(0,Math.min(duration,heroVideo.currentTime)):0;
 cinemaHero.style.setProperty("--hero-progress-offset",String(ready?100*(1-time/duration):100));
 heroSeekContainer.hidden=!ready;
 heroSeek.disabled=!ready;
 if(ready){
  heroSeek.max=String(duration);
  heroSeek.value=String(time);
  const elapsed=heroTimeText(time),total=heroTimeText(duration);
  const valueText=elapsed+" de "+total;
  if(heroSeek.getAttribute("aria-valuetext")!==valueText)heroSeek.setAttribute("aria-valuetext",valueText);
  const display=elapsed+" / "+total;
  if(heroTime.textContent!==display)heroTime.textContent=display;
 }
}
function syncHero(){
 const paused=heroVideo.paused||heroVideo.ended;
 cinemaHero.classList.toggle("is-video-playing",!paused&&!heroVideo.seeking);
 syncHeroProgress();
 // The lower control stays visible and focused in every playback state.
 const playbackIcon=paused?"#play":"#pause";
 heroToggle.querySelector("use").setAttribute("href",playbackIcon);
 heroToggle.setAttribute("aria-label",heroVideo.ended?"Repetir el video de Ángel":paused?"Reproducir el video de Ángel":"Pausar el video de Ángel");
 // The central symbol confirms the action just taken, not the next action.
 heroFeedback.querySelector("use").setAttribute("href",paused?"#pause":"#play");
 heroFeedback.classList.toggle("is-play",!paused);
 heroSound.querySelector("use").setAttribute("href",heroVideo.muted?"#volumeOff":"#volumeOn");
 heroSound.setAttribute("aria-label",heroVideo.muted?"Activar sonido":"Silenciar");
 heroSound.setAttribute("aria-pressed",String(!heroVideo.muted));
}
function playHero(manual=true){
 if(heroVideo.ended)heroVideo.currentTime=0;
 heroStatus.hidden=true;
 heroVideo.play().catch(()=>{syncHero();if(manual&&heroVideo.error){heroStatus.textContent="No se pudo reproducir el video. Inténtalo de nuevo.";heroStatus.hidden=false;}});
}
let heroFeedbackTimer;
function showHeroFeedback(){
 clearTimeout(heroFeedbackTimer);
 syncHero();
 heroFeedback.classList.add("is-visible");
 heroFeedbackTimer=setTimeout(()=>heroFeedback.classList.remove("is-visible"),850);
}
function toggleHeroPlayback(){
 if(heroVideo.paused||heroVideo.ended)playHero(true);
 else heroVideo.pause();
 showHeroFeedback();
}
heroToggle.onclick=toggleHeroPlayback;
// A tap on the video toggles playback without changing the playback position.
 // Do not interpret dragging, scrolling, or pinching as playback commands.
 let heroTap=null;
 window.addEventListener("pointerdown",e=>{
  if(!e.isPrimary){if(heroTap)heroTap.blocked=true;return}
  if(e.target===heroVideo&&e.button===0){
   heroTap={id:e.pointerId,x:e.clientX,y:e.clientY,blocked:false};
  }else{heroTap=null}
 },{passive:true,capture:true});
 function trackHeroTap(e){
  if(heroTap?.id===e.pointerId&&Math.hypot(e.clientX-heroTap.x,e.clientY-heroTap.y)>10)heroTap.blocked=true;
 }
 window.addEventListener("pointermove",trackHeroTap,{passive:true,capture:true});
 window.addEventListener("pointerup",trackHeroTap,{passive:true,capture:true});
 window.addEventListener("pointercancel",e=>{
  if(heroTap?.id===e.pointerId)heroTap.blocked=true;
 },{passive:true,capture:true});
 heroVideo.addEventListener("click",()=>{
  const blocked=heroTap?.blocked;
  heroTap=null;
  if(blocked)return;
  toggleHeroPlayback();
 });
heroSound.onclick=()=>{heroVideo.muted=!heroVideo.muted;syncHero();if(heroVideo.paused&&!heroVideo.muted)playHero(true)};
for(const ev of ["play","pause","ended","volumechange"])heroVideo.addEventListener(ev,syncHero);
for(const ev of ["loadedmetadata","durationchange","timeupdate","seeking","seeked","emptied"])heroVideo.addEventListener(ev,()=>{
 cinemaHero.classList.toggle("is-video-playing",!heroVideo.paused&&!heroVideo.ended&&!heroVideo.seeking);
 syncHeroProgress();
});
heroSeek.addEventListener("input",()=>{
 if(!heroSeek.disabled&&Number.isFinite(heroVideo.duration)){
  heroVideo.currentTime=Math.max(0,Math.min(heroVideo.duration,Number(heroSeek.value)));
  syncHeroProgress();
 }
});
heroVideo.addEventListener("error",()=>{heroStatus.textContent="El video no está disponible. Comprueba tu conexión.";heroStatus.hidden=false;syncHero()});
function updateCinema(){
 const box=cinemaHero.getBoundingClientRect();
 const on=current==="home";
 document.body.classList.toggle("cinema",on);
 document.documentElement?.classList.toggle("immersive-home",on);
 if(current!=="home"||box.bottom<box.height*.45||document.hidden)heroVideo.pause();
}
let scrollFrame=false;window.addEventListener("scroll",()=>{if(!scrollFrame){scrollFrame=true;requestAnimationFrame(()=>{scrollFrame=false;updateCinema()})}},{passive:true});
window.addEventListener("resize",updateCinema);
// The opening gesture preserves the cinematic first view. All sections remain
// in normal document flow before and after the gesture; no hidden outer content.
const introRoot=document.documentElement;
const introLocked=()=>introRoot.classList.contains("intro-ready");
function releaseOpening(){
 if(!introLocked())return;
 introRoot.classList.remove("intro-ready");
 // Refresh gallery state without changing the document layout.
 railState();
 for(const [key,r] of Object.entries(serviceRails)){
  pagerState(r);
 }
 pagerState(testimonialsRail);
}
function showOpening(restart=false){
 if(current!=="home")return;
 const guide=$("#guia");if(guide?.open)guide.open=false;
 introRoot.classList.add("intro-ready");
 window.scrollTo({top:0,left:0,behavior:"instant"});
 if(restart&&heroVideo.currentTime>0){heroVideo.currentTime=0}
 updateCinema();
 if(!document.hidden&&!reducedMotion()&&heroVideo.paused)playHero(false);
}
const openingAvailable=()=>current==="home"&&introLocked();
let introWheelUntil=0;
window.addEventListener("wheel",e=>{
 if($("#accessPanel")?.open||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 if(openingAvailable()&&e.deltaY>0){
  e.preventDefault();
  introWheelUntil=performance.now()+360;
  navigate("explore");
 }else if(introWheelUntil>performance.now()&&e.deltaY>0){e.preventDefault()}
},{passive:false,capture:true});
// Preserve the deliberate first upward swipe. Pinch-zoom remains available;
// the rest of the document remains in the scrollable layout.
let introTouch=null,introTouchNavigated=false;
window.addEventListener("touchstart",e=>{
 if(!$("#accessPanel")?.open&&openingAvailable()&&e.touches.length===1){
  introTouch={x:e.touches[0].clientX,y:e.touches[0].clientY};introTouchNavigated=false;
 }else if(e.touches.length>1){introTouch=null;introTouchNavigated=false}
},{passive:true,capture:true});
window.addEventListener("touchmove",e=>{
 if($("#accessPanel")?.open){clearOpeningTouch();return}
 if(introTouchNavigated&&e.touches.length===1){if(e.cancelable)e.preventDefault();return}
 if(!introTouch||!openingAvailable()||e.touches.length!==1)return;
 const t=e.touches[0],dy=introTouch.y-t.clientY,dx=Math.abs(introTouch.x-t.clientX);
 if(dy>32&&dy>dx*1.2){
  if(e.cancelable)e.preventDefault();
  introTouchNavigated=true;introTouch=null;navigate("explore");
 }
},{passive:false,capture:true});
function clearOpeningTouch(){introTouch=null;introTouchNavigated=false}
window.addEventListener("touchend",clearOpeningTouch,{passive:true,capture:true});
window.addEventListener("touchcancel",clearOpeningTouch,{passive:true,capture:true});
window.addEventListener("keydown",e=>{
 if($("#accessPanel")?.open||!openingAvailable()||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
 if(e.key==="ArrowDown"||e.key==="PageDown"||e.key==="End"||(e.key===" "&&!e.target.closest?.("button,input,textarea,select,a"))){
  e.preventDefault();navigate("explore");
 }
});
// v85: medir la cabecera real y liberar la lectura cuando el foco o el texto lo requieren.
const fixedHeader=$(".top");
function measureHeader(){
 introRoot.style.setProperty("--access-header",Math.ceil(fixedHeader.getBoundingClientRect().height)+"px");
}
measureHeader();
if("ResizeObserver" in window)new ResizeObserver(measureHeader).observe(fixedHeader);
window.addEventListener("resize",measureHeader,{passive:true});
function ensureReadingFocus(target){
 if(!(target instanceof HTMLElement)||!target.matches(":focus-visible")||target.closest(".top,.access-panel,.cinema-hero")||target.matches(".skip-link"))return;
 if(!target.closest(".home-content"))return;
 const insideReading=!!target.closest("#resumen,.testimonials-screen,.editorial-footer");
 introRoot.classList.toggle("access-reading-focus",insideReading);
 requestAnimationFrame(()=>{
  if(document.activeElement!==target||!target.isConnected)return;
  const box=target.getBoundingClientRect(),top=fixedHeader.getBoundingClientRect().bottom+8;
  // Los carruseles completos están enfocados aunque ocupen toda la pantalla.
  if(box.height<=innerHeight-top-8&&box.bottom<=top){
   target.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
  }else if(insideReading&&box.height<=innerHeight-top-8&&box.top<top){
   target.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
  }
 });
}
document.addEventListener("focusin",e=>{
 if(e.target.closest?.(".top,.cinema-hero"))introRoot.classList.remove("access-reading-focus");
 else ensureReadingFocus(e.target);
});
document.addEventListener("pointerdown",e=>{
 if(!e.target.closest?.("#resumen,.testimonials-screen,.editorial-footer,.access-panel"))
  introRoot.classList.remove("access-reading-focus");
},{passive:true});
// Tabbing into content or activating an internal fragment must not be trapped by the opening gesture.
document.addEventListener("focusin",e=>{if(e.target.closest?.(".home-content"))releaseOpening()});
heroVideo.muted=true;syncHero();showOpening();
window.addEventListener("pageshow",e=>{
 if(e.persisted){releaseOpening();updateCinema();}
});
document.addEventListener("visibilitychange",updateCinema);
// Access: native controls, device-local preferences and optional spoken text.
const accessTrigger=$("#accessTrigger"),accessPanel=$("#accessPanel"),accessClose=$("#accessClose");
const accessRead=$("#readDescription"),accessTextToggle=$("#toggleDescriptionText"),accessDescriptionText=$("#descriptionText");
const accessStatus=$("#accessStatus"),descriptionStatus=$("#descriptionStatus");
const accessInputs=[...accessPanel.querySelectorAll("[data-preference]")];
const descriptionAudio=$("#descriptionAudio");
function syncDescription(){
 const playing=!descriptionAudio.paused&&!descriptionAudio.ended;
 accessRead.classList.toggle("is-playing",playing);
 const label=playing?"Pausar descripción":descriptionAudio.currentTime>0&&!descriptionAudio.ended?"Continuar descripción":"Reproducir descripción";
 accessRead.setAttribute("aria-label",label+" del video de Ángel");
 accessRead.title=label;
}
function setDescriptionText(open){
 accessDescriptionText.hidden=!open;
 accessTextToggle.setAttribute("aria-expanded",String(open));
 const label=open?"Ocultar descripción":"Leer descripción";
 accessTextToggle.setAttribute("aria-label",label+" del video de Ángel");
 accessTextToggle.title=label;
}
function stopDescription(){
 descriptionAudio.pause();
 if(descriptionAudio.readyState>0)descriptionAudio.currentTime=0;
 syncDescription();
}
function syncAccessInputs(){for(const input of accessInputs)input.checked=accessPreferences[input.dataset.preference]===true}
function refreshAccess(pause=false){
 applyAccessPreferences();syncAccessInputs();
 if(pause&&reducedMotion()){heroVideo.pause();for(const state of [rail,...Object.values(serviceRails),testimonialsRail])stopSwipe(swipeStates.get(state));}
}
function savePreferences(){
 try{localStorage.setItem(preferenceKey,JSON.stringify(accessPreferences));}catch{}
}
// v90: voluntary, private adaptive notice and a keyboard/mouse hint.
const accessEntry=$("#accessEntry"),accessHint=$("#accessHint");
const accessNotice=$("#accessNotice"),accessNoticeClose=$("#accessNoticeClose"),accessNoticeStatus=$("#accessNoticeStatus");
const noticeKey="angelitos-access-notice-v1";
let accessNoticeSeen=false,accessHover=false,hintDismissed=false;
try{accessNoticeSeen=sessionStorage.getItem(noticeKey)==="1"}catch{}
function syncAccessHint(){
 const focus=accessTrigger.matches(":focus-visible");
 accessHint.hidden=hintDismissed||accessPanel.open||!accessNotice.hidden||!(accessHover||focus);
}
function hideAccessNotice(){
 const hadFocus=document.activeElement===accessNoticeClose;
 accessNotice.hidden=true;
 accessNoticeStatus.textContent="";
 if(hadFocus)accessTrigger.focus({preventScroll:true});
 syncAccessHint();
}
function updateAccessNotice(){
 if(!systemAccessRequested()){
  if(!accessNotice.hidden)hideAccessNotice();
  return;
 }
 if(accessNoticeSeen||accessPanel.open)return;
 accessNoticeSeen=true;
 // Only a session-level acknowledgement is stored, not the user's system preferences.
 try{sessionStorage.setItem(noticeKey,"1")}catch{}
 accessNotice.hidden=false;
 syncAccessHint();
 requestAnimationFrame(()=>{if(!accessNotice.hidden)accessNoticeStatus.textContent="Este sitio cuenta con opciones de accesibilidad. Puedes personalizar tu experiencia."});
}
accessEntry.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){accessHover=true;hintDismissed=false;syncAccessHint()}});
accessEntry.addEventListener("pointerleave",()=>{accessHover=false;hintDismissed=false;syncAccessHint()});
accessTrigger.addEventListener("focus",()=>{hintDismissed=false;syncAccessHint()});
accessTrigger.addEventListener("blur",()=>{hintDismissed=false;syncAccessHint()});
accessNoticeClose.addEventListener("click",hideAccessNotice);
document.addEventListener("keydown",e=>{
 if(e.key!=="Escape"||accessPanel.open)return;
 if(!accessNotice.hidden){hideAccessNotice();hintDismissed=true;syncAccessHint();}
 else if(!accessHint.hidden){hintDismissed=true;syncAccessHint();}
});
accessTrigger.hidden=false;
updateAccessNotice();
accessTrigger.addEventListener("click",()=>{
 hintDismissed=true;
 hideAccessNotice();
 syncAccessHint();
 heroVideo.pause();
 $("#guideAudio")?.pause();
 if(typeof accessPanel.showModal==="function")accessPanel.showModal();
 else accessPanel.setAttribute("open","");
 accessClose.focus();
});
accessClose.addEventListener("click",()=>{
 if(typeof accessPanel.close==="function")accessPanel.close();
 else {accessPanel.removeAttribute("open");stopDescription();accessTrigger.focus({preventScroll:true});}
});
accessPanel.addEventListener("close",()=>{stopDescription();accessTrigger.focus({preventScroll:true});});
accessPanel.addEventListener("cancel",stopDescription);
accessPanel.addEventListener("click",e=>{if(e.target===accessPanel){const r=accessPanel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)accessPanel.close();}});
for(const input of accessInputs)input.addEventListener("change",()=>{
 accessPreferences[input.dataset.preference]=input.checked;savePreferences();refreshAccess(true);
 accessStatus.textContent=(input.getAttribute("aria-label")||input.parentElement.innerText)+(input.checked?": activado.":": desactivado.");
});
$("#accessReset").addEventListener("click",()=>{
 accessPreferences={};
 try{localStorage.removeItem(preferenceKey)}catch{}
 refreshAccess(true);accessStatus.textContent="Preferencias restablecidas. Se respetan las del dispositivo.";
});
for(const query of accessQueries){
 const change=()=>{refreshAccess(true);updateAccessNotice()};
 if(query.addEventListener)query.addEventListener("change",change);else if(query.addListener)query.addListener(change);
}
// Narración grabada de la descripción: solo a petición, sin alterar el video.
descriptionAudio.controls=false;
descriptionAudio.hidden=true;
accessRead.hidden=false;
syncDescription();
accessTextToggle.addEventListener("click",()=>setDescriptionText(accessDescriptionText.hidden));
function descriptionError(){
 stopDescription();
 descriptionStatus.textContent="No se pudo reproducir el audio de la descripción. Puedes leerla aquí o intentarlo de nuevo.";
 if(accessPanel.open)setDescriptionText(true);
}
accessRead.addEventListener("click",()=>{
 if(!descriptionAudio.paused&&!descriptionAudio.ended){
  descriptionAudio.pause();syncDescription();return;
 }
 descriptionStatus.textContent="";
 heroVideo.pause();
 $("#guideAudio")?.pause();
 if(descriptionAudio.error)descriptionAudio.load();
 if(descriptionAudio.ended)descriptionAudio.currentTime=0;
 descriptionAudio.play().catch(error=>{
  if(error.name!=="AbortError"&&accessPanel.open)descriptionError();
  else syncDescription();
 });
 syncDescription();
});
descriptionAudio.addEventListener("play",()=>{
 if(!accessPanel.open||document.hidden){stopDescription();return}
 heroVideo.pause();
 $("#guideAudio")?.pause();
 syncDescription();
});
for(const event of ["playing","pause","emptied"])descriptionAudio.addEventListener(event,syncDescription);
descriptionAudio.addEventListener("ended",stopDescription);
descriptionAudio.addEventListener("error",descriptionError);
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopDescription()});
window.addEventListener("pagehide",stopDescription);
heroVideo.addEventListener("play",stopDescription);
$("#guideAudio")?.addEventListener("play",stopDescription);
document.querySelector(".skip-link").addEventListener("click",e=>{e.preventDefault();scrollToPanel("resumen",true)});
syncAccessInputs();

// Narración de la guía: nunca automática, sin competir con el video de Ángel.
const guideDisclosure=$("#guia"),guideAudio=$("#guideAudio"),guideAudioToggle=$("#guideAudioToggle"),guideAudioLabel=$("#guideAudioLabel"),guideAudioError=$("#guideAudioError");
if(guideDisclosure&&guideAudio&&guideAudioToggle&&guideAudioLabel&&guideAudioError){
 let hasStarted=false;
 const guideWords=Array.from(guideDisclosure.querySelectorAll(".guide-copy .guide-word"));
 const guideWordTimes=[[0.105,0.345],[0.425,0.905],[0.985,1.065],[1.145,1.225],[1.305,1.785],[1.865,1.945],[2.025,2.745],[2.785,2.825],[2.905,3.625],[3.705,3.865],[3.985,4.185],[4.265,4.465],[4.505,4.585],[4.705,5.265],[5.465,5.705],[5.745,5.785],[5.865,6.265],[6.345,6.425],[6.505,6.825],[6.852,6.878],[6.905,7.065],[7.145,7.625],[7.785,8.105],[8.145,8.185],[8.345,8.785],[8.985,9.225],[9.345,9.465],[9.665,9.945],[10.025,10.425],[10.505,10.585],[10.705,11.065],[11.105,11.145],[11.225,11.465],[11.545,12.185],[12.265,12.345],[12.425,13.505],[13.545,13.625],[13.705,14.638],[14.692,14.745],[14.865,15.065],[15.145,15.305],[15.425,15.625],[15.665,15.705],[15.745,15.785],[15.945,16.585],[16.665,16.985],[17.065,17.105],[17.145,17.385],[17.545,17.705],[17.745,17.785],[17.865,17.945],[18.025,18.745],[18.945,19.705],[19.785,20.665],[20.745,20.825],[20.945,21.105],[21.145,21.705],[21.825,21.945],[22.065,22.425],[22.505,23.225],[23.278,23.545],[23.625,24.025],[24.105,24.265],[24.425,24.505],[24.585,24.665],[24.745,25.465],[25.545,25.865],[25.905,25.945],[26.052,26.585],[26.665,26.745],[26.825,27.145],[27.225,27.705],[27.745,27.785],[27.865,28.105],[28.185,28.425],[28.505,29.385],[29.425,29.465],[29.545,29.945],[30.025,30.105],[30.212,30.665],[30.745,31.065],[31.145,31.225],[31.305,32.025],[32.105,32.265],[32.345,32.425],[32.505,32.985],[33.065,33.105],[33.145,33.545],[33.625,33.785],[33.865,34.105],[34.185,34.425],[34.505,34.585],[34.665,34.745],[34.825,35.385],[35.505,36.025],[36.185,37.225],[37.265,37.305],[37.385,37.785],[37.905,38.585],[38.705,38.985],[39.065,39.105],[39.145,39.225],[39.305,39.785],[39.865,39.945],[40.025,40.505],[40.585,40.665],[40.745,40.825],[40.905,41.465],[41.545,41.865],[41.945,42.185],[42.265,42.745],[42.825,42.985],[43.025,43.465],[43.545,43.625],[43.745,44.265],[44.345,44.585],[44.665,45.745],[45.945,46.105],[46.185,46.825],[46.865,46.905],[46.985,47.945],[48.025,48.105],[48.185,48.825],[48.905,48.985],[49.065,49.625],[49.665,49.705],[49.745,49.785],[49.865,50.505],[50.745,51.225],[51.305,51.385],[51.465,52.265],[52.385,52.505],[52.585,52.745],[52.825,53.065],[53.105,53.145],[53.225,53.865],[53.905,53.945],[54.025,54.105],[54.185,54.665],[54.825,54.905],[54.985,55.065],[55.185,55.865],[55.945,56.105],[56.185,56.825],[56.905,56.985],[57.065,58.025],[58.105,58.185],[58.345,59.065],[59.145,59.225],[59.305,59.625],[59.705,59.865],[59.985,60.105],[60.185,60.585],[60.665,60.745],[60.825,60.905],[61.065,61.465],[61.545,62.025],[62.105,62.185],[62.265,62.505],[62.665,62.905],[62.985,63.385],[63.505,63.865],[63.945,64.585],[64.665,64.745],[64.825,65.145],[65.305,65.625],[65.705,65.785],[65.865,66.665],[66.785,67.465],[67.505,67.705],[67.785,67.945],[67.985,68.025],[68.065,68.345],[68.425,68.585],[68.665,68.905],[68.985,69.025],[69.065,69.305],[69.385,69.945],[70.065,70.425],[70.505,70.585],[70.745,71.145],[71.225,71.305],[71.385,71.785],[72.025,72.265],[72.345,72.505],[72.585,72.665],[72.785,72.905],[72.985,73.545],[73.625,74.025],[74.065,74.105],[74.225,74.745],[74.905,75.225],[75.305,75.465],[75.545,76.425],[76.545,77.065],[77.145,77.225],[77.305,77.625],[77.705,78.025],[78.105,78.185],[78.265,78.745],[78.825,78.905],[78.985,79.145],[79.305,79.625],[79.705,80.025],[80.425,80.585],[80.665,81.065],[81.145,81.225],[81.265,81.545],[81.665,81.785],[81.865,82.505],[82.545,82.665],[82.745,83.305],[83.385,83.545],[83.705,84.32]];
 let guideWordIndex=-1,guideFrame=0;
 function paintGuideWord(index){
  if(index===guideWordIndex)return;
  guideWords[guideWordIndex]?.classList.remove("is-spoken");
  guideWordIndex=index;
  guideWords[index]?.classList.add("is-spoken");
 }
 function activeGuideWord(time){
  let lo=0,hi=guideWordTimes.length;
  while(lo<hi){const mid=(lo+hi)>>>1;if(guideWordTimes[mid][0]<=time)lo=mid+1;else hi=mid;}
  const index=lo-1;
  return index>=0&&time<guideWordTimes[index][1]?index:-1;
 }
 function syncGuideWords(){
  if(guideFrame){cancelAnimationFrame(guideFrame);guideFrame=0;}
  if(guideAudio.paused||guideAudio.ended||!guideDisclosure.open||document.hidden||guideWords.length!==guideWordTimes.length){
   paintGuideWord(-1);return;
  }
  paintGuideWord(activeGuideWord(guideAudio.currentTime));
  guideFrame=requestAnimationFrame(()=>{guideFrame=0;syncGuideWords();});
 }
 function syncGuideAudio(){
  const playing=!guideAudio.paused&&!guideAudio.ended;
  guideAudioLabel.textContent=playing?"Pausar la historia":guideAudio.ended?"Volver a escuchar":hasStarted?"Continuar escuchando":"Escuchar la historia";
  guideAudioToggle.querySelector("use").setAttribute("href",playing?"#pause":"#listen");
  guideAudioToggle.dataset.playing=String(playing);
  syncGuideWords();
 }
 function showGuideError(){
  guideAudioError.textContent="No se pudo reproducir el audio. Inténtalo de nuevo.";
  guideAudioError.hidden=false;
  syncGuideAudio();
 }
 guideAudio.controls=false;
 guideAudio.hidden=true;
 guideAudioToggle.hidden=false;
 syncGuideAudio();
 guideAudioToggle.addEventListener("click",()=>{
  if(!guideAudio.paused&&!guideAudio.ended){guideAudio.pause();return}
  guideAudioError.hidden=true;
  heroVideo.pause();
  if(guideAudio.error)guideAudio.load();
  if(guideAudio.ended)guideAudio.currentTime=0;
  guideAudio.play().catch(error=>{if(error.name!=="AbortError")showGuideError();else syncGuideAudio()});
 });
 guideAudio.addEventListener("play",()=>{
  if(!guideDisclosure.open||document.hidden){guideAudio.pause();return}
  heroVideo.pause();
  hasStarted=true;
  syncGuideAudio();
 });
 for(const event of ["playing","pause","ended","emptied"])guideAudio.addEventListener(event,syncGuideAudio);
 for(const event of ["timeupdate","seeked","seeking"])guideAudio.addEventListener(event,syncGuideWords);
 guideAudio.addEventListener("error",showGuideError);
 guideDisclosure.addEventListener("toggle",()=>{if(!guideDisclosure.open)guideAudio.pause()});
 heroVideo.addEventListener("play",()=>guideAudio.pause());
 document.addEventListener("visibilitychange",()=>{if(document.hidden)guideAudio.pause()});
 window.addEventListener("pagehide",()=>guideAudio.pause());
}

// Atmósfera Sonora: una narración voluntaria para cada fotografía del piloto.
const imageListen=$("#imageListen"),imageListenSymbol=$("#imageListenSymbol"),imageListenEntry=$("#imageListenEntry"),imageListenHint=$("#imageListenHint"),imageAudio=$("#imageAudio"),imageAudioStatus=$("#imageAudioStatus"),imageSection=$("#servicios");
if(imageListen&&imageListenSymbol&&imageListenEntry&&imageListenHint&&imageAudio&&imageAudioStatus&&imageSection&&rail){
 const menajeSection=$("#menaje"),menajeRail=serviceRails.menaje;
 const equipoSection=$("#equipo"),equipoRail=serviceRails.equipo;
 const salonSection=$("#salon"),salonRail=serviceRails.salon;
 const summarySection=$("#resumen");
 const testimonialSection=$("#testimonios");
 const narrationGalleries=[[imageSection,rail],[menajeSection,menajeRail],[equipoSection,equipoRail],[salonSection,salonRail],[testimonialSection,testimonialsRail]].filter(([section,gallery])=>section&&gallery);
 const menajeNarrations=new Set(["vajilla","centro","silla"]);
 const equipoNarrations=new Set(["microfono","sonido","iluminacion","climatizacion"]);
 const salonNarrations=new Set(["panoramica","detalles","pastel"]);
 const testimonialNarrations=new Set(["testimonio1","testimonio2","testimonio3","testimonio4","testimonio5","testimonio6"]);
 const narrationRail=()=>context==="resumen"?null:testimonialNarrations.has(context)?testimonialsRail:menajeNarrations.has(context)?menajeRail:equipoNarrations.has(context)?equipoRail:salonNarrations.has(context)?salonRail:rail;
 const narrations={
  angel:{title:"Ángel",src:"./assets/descripcion.mp3?v=ce9e0ddb742723b58388630e3d46de6544e272f28abfd8046a2677ae40af479c"},
  vajilla:{title:"vajilla y cristalería",src:"./assets/vajilla.mp3?v=a3a5458172a3959503051f644874e53ea1d51b8773c469953cd7efcde6c2b189"},
  centro:{title:"centro de mesa",src:"./assets/centro.mp3?v=9f48a6fce6e8187972c04b8f9940c0ea3484808ab59290e6fda2f08486cadfd3"},
  silla:{title:"cubresillas",src:"./assets/silla.mp3?v=48651652d14c356f80aa8f294e8cd2d532bc27e229eaf1cc824bf6d64f60b596"},
  microfono:{title:"micrófono Sennheiser",src:"./assets/microfono.mp3?v=44c755b2330f94d2fc9f71db7395ba58678c04ed0c246d0bac6f1f8f92080fe8"},
  sonido:{title:"equipo de sonido Mackie",src:"./assets/sonido.mp3?v=4bf75272870277524604a4b005df172c258f27b271f61c8863321a5b6fa97123"},
  iluminacion:{title:"iluminación robótica Beam",src:"./assets/iluminacion.mp3?v=a4f1644c7707f7ff6be1c76f992a0674224cf424c49ab9c1d3e8852a08d51bed"},
  climatizacion:{title:"aire acondicionado Carrier",src:"./assets/climatizacion.mp3?v=9dff072240e883acc5eaaee7b4c9b495bde641787097374fa51ab7a7726fdc39"},
  panoramica:{title:"salón Angelitos",src:"./assets/panoramica.mp3?v=1c3ae96e294e7fc4b234b6091364294b0a3c1d3e8d59f75c62c641690e055291"},
  detalles:{title:"detalles del salón",src:"./assets/detalles.mp3?v=bc34d40c94778ff89090539d5b6ca3f92fc90b5d34fbad123b2da8fb712b1ae6"},
  pastel:{title:"salón en tonos pastel",src:"./assets/pastel.mp3?v=4f5dca80ee9fa3a05033b4f6e64133e40d6c2573b7c03f2b77a27e3bde74f323"},
  resumen:{title:"resumen comercial",src:"./assets/resumen.mp3?v=66226571dc90d68bedd939d73bb01d6b7f58e369545a61d8f26009fd6f1393bb"},
  testimonio1:{title:"primer testimonio, lectura con la voz de Angelitos",src:"./assets/testimonio1.mp3?v=2509fb4d125dcb8053a98d2e4d1fc9d1d379a5ac220e0db0818062a143a6b6f5"},
  testimonio2:{title:"segundo testimonio, lectura con la voz de Angelitos",src:"./assets/testimonio2.mp3?v=8094463eac92c399ba06c52e3f3ab20dc0b6ae8315b38a3779d891c7e8963dd6"},
  testimonio3:{title:"tercer testimonio, lectura con la voz de Angelitos",src:"./assets/testimonio3.mp3?v=c8526ba1565c50a4bf718273d0a5178437ebc0857f875eafa82a81850e3f0a5c"},
  testimonio4:{title:"cuarto testimonio, lectura con la voz de Angelitos",src:"./assets/testimonio4.mp3?v=1f7047589fb298bb46bf0f2b7127f458fa76bfa11b1e4b3124fe680b55013ac7"},
  testimonio5:{title:"quinto testimonio, lectura con la voz de Angelitos",src:"./assets/testimonio5.mp3?v=40b8f78aeaae4345bdfaa4e2b02ae29cefcdf1926822e7a1d15474955d807658"},
  testimonio6:{title:"sexto testimonio, lectura con la voz de Angelitos",src:"./assets/testimonio6.mp3?v=fdb285259d83d919ff16ebf748944cfdbeababdb1db7edfd35f22f2aa1ff5eb9"},
  brindis:{title:"brindis",src:"./assets/brindis.mp3?v=8c20cf510d3d3041d49aa99a5d0ef88ed5d04965776334a9364723f2ce6f6b3c"},
  bocadillos:{title:"bocadillos",src:"./assets/bocadillos.mp3?v=ea1577b87fc67c2c0c2daace2ea768598dd1d65a76969a54e581d7dc46ed79f9"},
  cafe:{title:"café",src:"./assets/cafe.mp3?v=48258a3355c876a8dcbdaad2c2ea6f774afa17bf922ed2d7e43c318845e24214"},
  tecaliente:{title:"té caliente",src:"./assets/tecaliente.mp3?v=976039c3afd5e518a6abfb5b26810ab12a161dde6c217d842506e9febbb2c585"},
  tefrio:{title:"té frío",src:"./assets/tefrio.mp3?v=60aa4da712685fef03fb05d4a77b99c349c5e0d1956f49462cd49796385c1da2"},
  arroz:{title:"arroz con maíz",src:"./assets/arroz.mp3?v=361cb5f09ed7f03b1ee9cdfdef2e77e36730d76f8f13a356a12f412dfad931fa"},
  ensalada:{title:"ensalada",src:"./assets/ensalada.mp3?v=ce9012cb6f4bcdca0d2fee85c658c3024eea03bee7c93aaf5d8287157a4ea2f7"},
  pie:{title:"pie de limón",src:"./assets/pie.mp3?v=47f5459aff9eaa333329ef91857af5cb49f86c9f7d7335beb01f5e1c51ba833d"},
  refresco:{title:"ginger ale",src:"./assets/refresco.mp3?v=b287e892f50ae06dc246d3cd28a8068de9ff68399b83434c22a8f4f0a1d8a19e"},
  cola:{title:"Coca-Cola",src:"./assets/cola.mp3?v=010563765104592ba72c20d8fe32c2ae772375b4f885b843d2acdd36fa5f38c5"},
  pollo:{title:"cordon bleu",src:"./assets/pollo.mp3?v=810fa583361469e6ff3bb1f9b0ce7ee3921f48eab15d1ea51b5a109e45b168be"}
 };
 let context=null,loaded=null,requested=false,requestId=0,startedAt=0,hover=false,dismissed=false;
 // v155 · Prueba piloto: anclajes de pausas medidos; tiempos de cada palabra provisionales.
 const captionCues={"brindis":[[0.168,1.608,["Una","delicada","champaña"],[0.168,0.408,1.048],[0.328,0.968,1.608]],[1.768,2.888,["libre","de","alcohol,"],[1.768,2.088,2.168],[2.008,2.128,2.888]],[2.968,5.448,["de","suaves","burbujas","y","reflejos","dorados,"],[2.968,3.128,3.528,4.168,4.248,4.768],[3.048,3.448,4.088,4.208,4.728,5.448]],[5.608,7.608,["acompaña","uno","de","los","momentos","más"],[5.608,6.248,6.408,6.488,6.848,7.408],[6.168,6.328,6.448,6.648,7.368,7.608]],[7.688,9.768,["especiales","de","la","celebración."],[7.688,8.288,8.368,8.488],[8.248,8.328,8.408,9.768]],[9.848,10.928,["Entre","sonrisas,"],[9.848,10.008],[9.928,10.928]],[10.968,13.235,["miradas","y","copas","que","se","encuentran,"],[10.968,11.688,11.888,12.168,12.248,12.448],[11.608,11.768,12.088,12.208,12.328,13.235]],[13.261,14.248,["brindamos","con","amor"],[13.261,13.768,13.968],[13.688,13.848,14.248]],[14.328,15.928,["por","esa","nueva","vida","que","pronto"],[14.328,14.528,14.688,15.088,15.288,15.608],[14.408,14.648,14.968,15.208,15.528,15.928]],[16.008,17.44,["llegará","a","nuestros","brazos."],[16.008,16.288,16.368,16.768],[16.248,16.328,16.728,17.44]]],"bocadillos":[[0.105,2.025,["Tres","deliciosos","bocadillos,"],[0.105,0.425,1.145],[0.345,1.065,2.025]],[2.185,2.985,["dos","salados"],[2.185,2.465],[2.345,2.985]],[3.025,3.865,["y","uno","dulce,"],[3.025,3.145,3.305],[3.065,3.225,3.865]],[4.025,5.705,["nos","invitan","a","descubrir","una","armonía"],[4.025,4.185,4.545,4.705,5.145,5.305],[4.105,4.505,4.585,5.065,5.225,5.705]],[5.785,8.372,["de","sabores","y","delicadas","texturas."],[5.785,5.945,6.545,6.665,7.305],[5.865,6.505,6.585,7.225,8.372]],[8.398,9.385,["Pequeños","placeres"],[8.398,8.825],[8.745,9.385]],[9.465,11.985,["que,","entre","sonrisas","y","conversaciones,"],[9.465,9.945,10.305,10.825,10.985],[9.905,10.185,10.745,10.905,11.985]],[12.025,14.025,["hacen","aún","más","especial","la","alegría"],[12.025,12.305,12.665,12.985,13.545,13.625],[12.265,12.585,12.905,13.465,13.585,14.025]],[14.065,15.04,["de","estar","juntos."],[14.065,14.265,14.465],[14.105,14.425,15.04]]],"cafe":[[0.167,2.647,["Una","taza","de","café","recién","preparado,"],[0.167,0.407,0.727,0.807,1.287,1.927],[0.327,0.647,0.767,1.207,1.847,2.647]],[2.807,4.247,["con","su","aroma","envolvente"],[2.807,3.007,3.127,3.367],[2.967,3.047,3.287,4.247]],[4.287,5.727,["y","su","delicado","vapor,"],[4.287,4.407,4.567,5.127],[4.327,4.487,5.047,5.727]],[5.927,7.847,["invita","a","disfrutar","de","una","pausa."],[5.927,6.274,6.327,6.927,7.047,7.207],[6.247,6.3,6.887,6.967,7.127,7.847]],[8.087,10.167,["Entre","sonrisas","y","conversaciones,"],[8.087,8.407,9.007,9.127],[8.327,8.967,9.047,10.167]],[10.327,12.487,["cada","sorbo","nos","acerca","un","poquito"],[10.327,10.647,11.047,11.287,11.767,12.047],[10.487,10.967,11.127,11.687,11.927,12.487]],[12.567,12.727,["más"],[12.567],[12.727]],[12.807,13.92,["a","quienes","queremos."],[12.807,12.927,13.287],[12.887,13.207,13.92]]],"tecaliente":[[0.245,1.925,["Una","taza","de","té","caliente,"],[0.245,0.485,0.765,0.885,1.165],[0.405,0.725,0.805,1.045,1.925]],[2.085,3.925,["con","su","suave","aroma","y","delicado"],[2.085,2.245,2.485,2.885,3.325,3.445],[2.165,2.405,2.805,3.285,3.365,3.925]],[4.005,4.605,["vapor,"],[4.005],[4.605]],[4.805,6.085,["nos","invita","a","disfrutar","de","un"],[4.805,5.045,5.325,5.445,5.965,6.045],[4.965,5.285,5.365,5.925,6.005,6.085]],[6.325,7.485,["instante","de","calma."],[6.325,6.725,6.925],[6.645,6.805,7.485]],[7.765,10.645,["Su","agradable","calidez","acompaña","las","conversaciones"],[7.765,7.925,8.405,9.045,9.605,9.765],[7.845,8.325,8.965,9.525,9.685,10.645]],[10.805,12.405,["y","nos","recuerda","lo","hermoso","que"],[10.805,10.885,11.045,11.525,11.605,12.325],[10.845,10.965,11.445,11.565,12.245,12.405]],[12.485,14.485,["es","compartir","los","pequeños","momentos","de"],[12.485,12.645,13.245,13.445,14.125,14.445],[12.565,13.125,13.365,13.925,14.405,14.485]],[14.565,15.12,["la","vida."],[14.565,14.725],[14.645,15.12]]],"tefrio":[[0.168,1.608,["Un","vaso","de","té","frío,"],[0.168,0.328,0.648,0.808,1.048],[0.248,0.568,0.728,0.968,1.608]],[1.768,3.048,["con","sus","cubos","de","hielo"],[1.768,1.928,2.168,2.488,2.648],[1.848,2.088,2.408,2.568,3.048]],[3.088,4.608,["y","su","delicado","sabor,"],[3.088,3.208,3.368,4.008],[3.128,3.288,3.928,4.608]],[4.808,6.968,["ofrece","una","pausa","refrescante","en","medio"],[4.808,5.248,5.408,5.808,6.648,6.808],[5.128,5.368,5.688,6.568,6.728,6.968]],[7.008,8.448,["de","la","celebración."],[7.008,7.128,7.328],[7.048,7.208,8.448]],[8.488,10.448,["Su","frescura","acompaña","las","risas","y"],[8.488,8.648,9.208,9.688,9.928,10.408],[8.568,9.048,9.608,9.848,10.328,10.448]],[10.488,11.448,["las","conversaciones"],[10.488,10.688],[10.648,11.448]],[11.488,12.808,["que","hacen","de","esta","tarde"],[11.488,11.608,11.888,12.008,12.328],[11.528,11.848,11.928,12.248,12.808]],[12.888,14.16,["un","momento","especial."],[12.888,13.168,13.448],[12.968,13.408,14.16]]],"arroz":[[0.105,1.145,["El","arroz","suave"],[0.105,0.345,0.665],[0.265,0.585,1.145]],[1.225,3.225,["y","el","delicado","sabor","del","maíz"],[1.225,1.305,1.465,2.185,2.585,2.785],[1.265,1.385,2.105,2.505,2.665,3.225]],[3.305,4.585,["se","combinan","en","un","plato"],[3.305,3.545,3.945,4.105,4.225],[3.465,3.865,4.025,4.185,4.585]],[4.665,5.545,["lleno","de","color"],[4.665,5.065,5.345],[4.985,5.145,5.545]],[5.585,6.798,["y","calidez."],[5.585,5.705],[5.625,6.798]],[6.852,8.345,["Una","receta","que","evoca","los","sabores"],[6.852,6.985,7.425,7.505,7.865,7.998],[6.905,7.385,7.465,7.785,7.945,8.345]],[8.425,9.065,["de","casa"],[8.425,8.692],[8.505,9.065]],[9.105,10.265,["y","nos","invita","a","disfrutar"],[9.105,9.225,9.385,9.665,9.785],[9.145,9.305,9.625,9.705,10.265]],[10.305,12.025,["de","esos","pequeños","momentos"],[10.305,10.425,10.865,11.465],[10.345,10.745,11.385,12.025]],[12.105,12.905,["que","hacen","especial"],[12.105,12.185,12.505],[12.145,12.425,12.905]],[12.985,14.24,["una","comida","compartida."],[12.985,13.145,13.545],[13.065,13.465,14.24]]],"ensalada":[[0.167,1.927,["La","frescura","de","la","lechuga,"],[0.167,0.287,0.887,1.007,1.127],[0.247,0.807,0.967,1.047,1.927]],[2.087,3.367,["el","color","del","tomate"],[2.087,2.407,2.647,2.807],[2.247,2.567,2.727,3.367]],[3.447,5.447,["y","la","delicada","textura","del","pepino"],[3.447,3.527,3.687,4.327,4.807,5.047],[3.487,3.607,4.247,4.727,4.967,5.447]],[5.527,7.447,["se","encuentran","en","una","ensalada","ligera"],[5.527,5.687,6.127,6.247,6.447,6.967],[5.607,6.087,6.167,6.327,6.887,7.447]],[7.527,8.94,["y","armoniosa."],[7.527,7.607],[7.567,8.94]],[8.994,9.927,["Un","toque","de","frescura"],[8.994,9.087,9.327,9.447],[9.047,9.287,9.367,9.927]],[10.007,11.367,["que","realza","los","sabores","de","la"],[10.007,10.167,10.727,10.86,11.167,11.287],[10.087,10.647,10.807,11.127,11.207,11.367]],[11.447,11.847,["mesa"],[11.447],[11.847]],[11.927,13.287,["y","nos","invita","a","disfrutar","de"],[11.927,12.087,12.247,12.607,12.727,13.247],[12.007,12.167,12.567,12.647,13.207,13.287]],[13.367,14.96,["la","sencillez","de","lo","natural."],[13.367,13.487,14.127,14.247,14.327],[13.447,14.087,14.167,14.287,14.96]]],"pie":[[0.246,2.206,["Un","suave","relleno","de","limón,"],[0.246,0.486,0.966,1.366,1.446],[0.326,0.886,1.286,1.406,2.206]],[2.406,4.486,["una","delicada","capa","de","merengue"],[2.406,2.686,3.446,3.726,3.846],[2.566,3.286,3.686,3.766,4.486]],[4.566,6.006,["y","una","base","crujiente"],[4.566,4.646,4.966,5.206],[4.606,4.806,5.126,6.006]],[6.086,7.366,["se","combinan","en","un","postre"],[6.086,6.326,6.726,6.886,7.086],[6.246,6.646,6.806,6.966,7.366]],[7.406,7.926,["que","equilibra"],[7.406,7.526],[7.446,7.926]],[8.006,8.646,["la","dulzura"],[8.006,8.086],[8.046,8.646]],[8.686,10.059,["y","la","frescura."],[8.686,8.806,8.966],[8.726,8.886,10.059]],[10.113,10.806,["El","pay","de","limón"],[10.113,10.246,10.406,10.606],[10.166,10.326,10.486,10.806]],[10.886,12.646,["es","la","manera","perfecta","de","cerrar"],[10.886,11.006,11.126,11.846,12.326,12.486],[10.966,11.046,11.526,12.246,12.406,12.646]],[12.726,15.046,["la","comida","y","prolongar","un","poquito"],[12.726,12.886,13.526,13.686,14.326,14.606],[12.806,13.446,13.606,14.246,14.486,15.046]],[15.126,15.286,["más"],[15.126],[15.286]],[15.366,16.72,["el","placer","de","compartir."],[15.366,15.526,15.886,16.006],[15.446,15.846,15.926,16.72]]],"refresco":[[0.245,2.605,["Las","delicadas","burbujas","del","ginger","ale,"],[0.245,0.405,1.125,1.685,1.845,2.245],[0.325,1.045,1.605,1.765,2.165,2.605]],[2.725,4.485,["con","su","suave","toque","de","jengibre"],[2.725,2.885,3.125,3.525,3.805,3.925],[2.805,3.045,3.445,3.765,3.845,4.485]],[4.525,5.485,["y","su","frescura,"],[4.525,4.645,4.765],[4.565,4.725,5.485]],[5.685,7.765,["despiertan","los","sentidos","desde","el","primer"],[5.685,6.325,6.565,7.045,7.205,7.565],[6.245,6.405,6.965,7.165,7.365,7.765]],[7.845,8.698,["sorbo."],[7.845],[8.698]],[8.752,10.685,["Una","bebida","ligera","y","refrescante","que"],[8.752,8.885,9.285,9.765,9.845,10.645],[8.805,9.205,9.685,9.805,10.565,10.685]],[10.725,12.085,["acompaña","con","naturalidad"],[10.725,11.285,11.565],[11.205,11.365,12.085]],[12.165,13.525,["los","momentos","de","alegría","de","la"],[12.165,12.485,12.805,12.885,13.365,13.485],[12.325,12.725,12.845,13.285,13.445,13.525]],[13.605,14.4,["celebración."],[13.605],[14.4]]],"cola":[[0.105,1.385,["El","sonido","del","hielo"],[0.105,0.345,0.745,0.985],[0.265,0.665,0.905,1.385]],[1.412,2.105,["y","las","burbujas"],[1.412,1.465,1.665],[1.438,1.625,2.105]],[2.185,4.025,["de","una","Coca-Cola","bien","fría"],[2.185,2.265,2.478,3.145,3.625],[2.225,2.425,3.065,3.545,4.025]],[4.105,6.665,["anuncian","un","instante","refrescante."],[4.105,4.585,4.945,5.425],[4.505,4.665,5.305,6.665]],[6.745,7.065,["Su","sabor"],[6.745,6.865],[6.825,7.065]],[7.145,8.345,["inconfundible,"],[7.145],[8.345]],[8.385,9.065,["familiar"],[8.385],[9.065]],[9.145,10.425,["y","lleno","de","vida,"],[9.145,9.385,9.705,9.945],[9.265,9.625,9.785,10.425]],[10.585,12.345,["acompaña","las","conversaciones,"],[10.585,10.985,11.225],[10.905,11.145,12.345]],[12.425,13.305,["las","risas"],[12.425,12.585],[12.505,13.305]],[13.332,14.745,["y","esos","pequeños","momentos"],[13.332,13.385,13.705,14.265],[13.358,13.625,14.185,14.745]],[14.785,16.025,["que","hacen","tan","especial"],[14.785,14.865,15.385,15.545],[14.825,15.305,15.465,16.025]],[16.105,17.04,["una","celebración."],[16.105,16.305],[16.185,17.04]]],"pollo":[[0.167,2.327,["Una","delicada","pechuga","de","pollo,"],[0.167,0.447,1.207,1.687,1.847],[0.327,1.047,1.607,1.767,2.327]],[2.487,3.447,["rellena","de","jamón"],[2.487,2.887,3.127],[2.807,2.967,3.447]],[3.527,4.167,["y","queso,"],[3.527,3.767],[3.607,4.167]],[4.327,6.247,["se","esconde","bajo","una","cubierta","dorada"],[4.327,4.407,4.767,5.087,5.26,5.767],[4.367,4.727,4.967,5.207,5.687,6.247]],[6.287,7.367,["y","crujiente."],[6.287,6.407],[6.327,7.367]],[7.687,8.407,["El","cordon","bleu"],[7.687,7.847,8.167],[7.767,8.087,8.407]],[8.487,9.767,["reúne","sabores","suaves"],[8.487,8.887,9.367],[8.807,9.287,9.767]],[9.807,11.207,["y","texturas","contrastantes"],[9.807,9.927,10.407],[9.847,10.327,11.207]],[11.287,11.767,["en","un","plato"],[11.287,11.407,11.527],[11.367,11.447,11.767]],[11.847,13.967,["preparado","para","disfrutar","con","calma,"],[11.847,12.407,12.567,13.167,13.367],[12.327,12.487,13.047,13.287,13.967]],[14.007,15.447,["mientras","compartimos","la","alegría"],[14.007,14.407,14.927,15.047],[14.327,14.887,14.967,15.447]],[15.487,16.247,["de","este","día"],[15.487,15.687,16.047],[15.527,15.847,16.247]],[16.367,17.28,["tan","especial."],[16.367,16.567],[16.487,17.28]]],"angel":[[0.245,0.925,["Ángel,"],[0.245],[0.925]],[1.125,4.005,["una","futura","mamá,","acaricia","su","vientre"],[1.125,1.365,1.845,2.725,3.205,3.405],[1.285,1.765,2.485,3.125,3.365,4.005]],[4.045,5.885,["e","imagina","su","celebración."],[4.045,4.165,4.805,5.005],[4.085,4.725,4.885,5.885]],[6.165,8.885,["Observa","los","preparativos","con","ilusión,","descubre"],[6.165,6.645,6.805,7.445,7.605,8.485],[6.565,6.725,7.365,7.525,8.285,8.885]],[9.045,11.285,["Angelitos","en","su","computadora","y","visualiza"],[9.045,9.525,9.685,9.965,10.725,10.805],[9.445,9.605,9.765,10.645,10.765,11.285]],[11.365,13.125,["una","mesa","preparada","para","su","baby"],[11.365,11.645,11.925,12.485,12.725,12.965],[11.525,11.845,12.405,12.645,12.805,13.125]],[13.205,13.965,["shower."],[13.205],[13.965]],[14.005,16.325,["Finalmente","sonríe","y","vuelve","a","consultar"],[14.005,14.565,15.365,15.525,15.845,16.112],[14.485,15.285,15.445,15.765,15.978,16.325]],[16.405,17.6,["la","propuesta","en","pantalla."],[16.405,16.565,16.925,17.005],[16.485,16.885,16.965,17.6]]],"vajilla":[[0.105,1.465,["Cada","detalle","de","la","mesa"],[0.105,0.585,0.865,0.985,1.145]],[1.545,3.785,["ha","sido","elegido","con","delicadeza."],[1.545,1.705,1.905,2.425,2.585]],[3.825,5.545,["La","elegancia","de","la","vajilla,"],[3.825,3.905,4.385,4.505,4.585]],[5.585,6.985,["la","armonía","de","los","colores"],[5.585,5.705,6.105,6.265,6.425]],[7.145,9.225,["y","la","belleza","de","los","pequeños","detalles"],[7.145,7.225,7.345,7.865,8.025,8.225,8.825]],[9.625,11.305,["crean","un","ambiente","acogedor,"],[9.625,9.905,10.025,10.425]],[11.385,12.825,["donde","quienes","más","queremos"],[11.385,11.758,12.065,12.345]],[12.905,15.12,["se","sienten","especialmente","bienvenidos."],[12.905,13.065,13.425,14.345]]],"centro":[[0.168,2.128,["Un","delicado","osito","de","peluche,"],[0.168,0.328,0.968,1.328,1.448]],[2.328,4.008,["acompañado","por","la","suave","luz"],[2.328,3.048,3.168,3.368,3.848]],[4.088,5.408,["de","una","vela","flotante,"],[4.088,4.168,4.408,4.608]],[5.608,7.448,["llena","la","mesa","de","ternura."],[5.608,5.928,6.208,6.488,6.728]],[7.768,8.888,["Su","encanto","nos","recuerda"],[7.768,7.968,8.328,8.488]],[8.968,10.728,["la","ilusión","de","esa","pequeña","vida"],[8.968,9.048,9.568,9.728,9.968,10.488]],[10.808,11.928,["que","está","por","llegar"],[10.808,10.888,11.128,11.288]],[11.968,13.448,["y","la","alegría","de","reunirnos"],[11.968,12.088,12.168,12.728,12.888]],[13.528,14.88,["para","darle","la","bienvenida."],[13.528,13.768,14.008,14.128]]],"silla":[[0.167,2.247,["La","suavidad","de","las","telas","blancas"],[0.167,0.327,0.887,0.967,1.207,1.607]],[2.287,3.927,["y","la","delicadeza","de","los","lazos"],[2.287,2.407,2.487,3.247,3.367,3.607]],[4.007,5.047,["en","tonos","pastel"],[4.007,4.167,4.487]],[5.127,7.527,["visten","cada","silla","de","elegancia."],[5.127,5.687,6.087,6.367,6.447]],[7.607,8.647,["Una","hermosa","manera"],[7.607,7.807,8.327]],[8.687,10.647,["de","recibir","a","quienes","compartirán","contigo"],[8.687,8.807,9.247,9.327,9.687,10.247]],[10.687,12.087,["la","ilusión","y","la","alegría"],[10.687,10.807,11.487,11.567,11.687]],[12.167,13.92,["de","este","día","tan","especial."],[12.167,12.247,12.687,12.967,13.207]]],"microfono":[[0.105,1.865,["Hay","palabras","que","merecen","escucharse"],[0.105,0.265,0.785,0.905,1.305]],[1.945,3.585,["con","especial","claridad."],[1.945,2.185,2.825]],[3.865,5.385,["Nuestro","micrófono","Sennheiser"],[3.865,4.185,4.665]],[5.465,7.145,["permite","que","cada","mensaje,"],[5.465,5.865,6.105,6.425]],[7.305,8.585,["cada","expresión","de","cariño"],[7.305,7.545,8.025,8.145]],[8.705,10.505,["y","cada","palabra","de","felicitación"],[8.705,8.865,9.265,9.625,9.785]],[10.545,12.385,["llegue","a","todos","los","presentes,"],[10.545,10.905,10.985,11.305,11.705]],[12.425,13.545,["conservando","la","emoción"],[12.425,12.985,13.065]],[13.585,14.64,["de","quien","las","comparte."],[13.585,13.665,13.865,14.065]]],"sonido":[[0.168,1.728,["Una","melodía","suave,"],[0.168,0.448,0.968]],[1.928,3.288,["una","canción","especial"],[1.928,2.088,2.568]],[3.448,5.288,["o","una","música","que","invita","a","bailar"],[3.448,3.608,3.848,4.328,4.528,4.848,4.928]],[5.528,7.768,["pueden","transformar","un","instante."],[5.528,5.848,6.528,6.648]],[7.808,9.128,["Nuestros","parlantes","Mackie"],[7.808,8.168,8.728]],[9.168,9.848,["llenan","el","salón"],[9.168,9.488,9.608]],[9.928,12.061,["de","un","sonido","claro","y","envolvente,"],[9.928,10.035,10.168,10.648,11.048,11.208]],[12.115,13.848,["creando","la","atmósfera","perfecta"],[12.115,12.448,12.568,13.408]],[13.928,16.56,["para","disfrutar","cada","momento","de","la","celebración."],[13.928,14.088,14.808,15.048,15.528,15.648,15.768]]],"iluminacion":[[0.167,0.967,["La","luz","también"],[0.167,0.327,0.527]],[1.007,2.167,["tiene","su","propia","manera"],[1.007,1.327,1.567,1.847]],[2.247,3.567,["de","contar","historias."],[2.247,2.447,2.847]],[3.847,5.607,["Nuestras","luces","robóticas","Beam"],[3.847,4.247,4.567,5.207]],[5.647,7.447,["dibujan","delicados","haces","de","luz"],[5.647,6.167,6.847,7.127,7.287]],[7.527,9.287,["que","se","entrelazan","en","el","salón,"],[7.527,7.647,7.767,8.287,8.407,8.607]],[9.367,10.567,["transformando","el","ambiente"],[9.367,9.967,10.087]],[10.647,12.247,["y","envolviendo","cada","momento"],[10.647,10.727,11.487,11.967]],[12.287,13.207,["de","la","celebración"],[12.287,12.367,12.487]],[13.287,14.167,["en","una","atmósfera"],[13.287,13.407,13.527]],[14.247,16,["llena","de","magia","y","encanto."],[14.247,14.607,14.807,15.207,15.287]]],"climatizacion":[[0.245,1.712,["Hay","sensaciones","que,"],[0.245,0.485,1.445]],[1.738,2.885,["aunque","no","se","ven,"],[1.738,2.085,2.325,2.485]],[3.045,5.325,["hacen","toda","la","diferencia."],[3.045,3.605,3.925,4.112]],[5.365,7.045,["Nuestro","aire","acondicionado","Carrier"],[5.365,5.685,5.885,6.645]],[7.125,9.125,["mantiene","una","temperatura","agradable,"],[7.125,7.525,7.685,8.325]],[9.205,11.285,["creando","un","ambiente","fresco","y","confortable"],[9.205,9.525,9.605,10.165,10.565,10.645]],[11.365,13.045,["para","que","disfrutes","de","la","celebración"],[11.365,11.565,11.685,12.205,12.285,12.445]],[13.165,14.858,["con","total","tranquilidad,"],[13.165,13.485,13.765]],[14.912,15.925,["sin","otra","preocupación"],[14.912,15.045,15.285]],[16.005,17.84,["que","compartir","y","ser","feliz."],[16.005,16.165,16.965,17.125,17.285]]],"panoramica":[[0.105,1.065,["Un","espacio","donde"],[0.105,0.345,0.825]],[1.105,2.705,["la","calidez","de","la","madera,"],[1.105,1.225,1.745,1.825,1.945]],[2.905,5.065,["la","delicada","luz","de","los","candelabros"],[2.905,2.985,3.705,3.985,4.105,4.265]],[5.225,6.825,["y","la","armonía","de","cada","mesa"],[5.225,5.305,5.425,5.865,6.145,6.505]],[7.065,8.665,["crean","el","escenario","perfecto"],[7.065,7.345,7.465,8.225]],[8.745,9.865,["para","celebrar","la","llegada"],[8.745,8.905,9.345,9.465]],[9.905,11.492,["de","una","nueva","vida."],[9.905,10.025,10.265,11.025]],[11.518,12.505,["Un","lugar","para","reunir"],[11.518,11.625,12.025,12.185]],[12.545,13.945,["a","quienes","más","queremos"],[12.545,12.625,13.065,13.425]],[14.025,15.145,["y","transformar","la","alegría"],[14.025,14.345,14.705,14.825]],[15.225,16.185,["de","estar","juntos"],[15.225,15.305,15.625]],[16.225,17.84,["en","un","recuerdo","inolvidable."],[16.225,16.345,16.545,16.905]]],"detalles":[[0.167,1.407,["Sobre","cada","mesa,"],[0.167,0.567,0.887]],[1.527,3.207,["un","pequeño","osito","de","peluche"],[1.527,1.807,2.327,2.647,2.807]],[3.287,4.567,["nos","recuerda","la","ternura"],[3.287,3.447,3.847,4.207]],[4.607,6.327,["de","lo","que","estamos","celebrando."],[4.607,4.727,4.847,4.967,5.407]],[6.407,8.247,["Las","delicadas","tonalidades,"],[6.407,6.567,7.127]],[8.287,9.767,["la","cristalería","y","cada"],[8.287,8.407,9.327,9.527]],[10.007,11.927,["detalle","cuidadosamente","dispuesto"],[10.007,10.327,11.367]],[12.167,14.167,["crean","una","sensación","de","bienvenida,"],[12.167,12.487,12.647,13.207,13.287]],[14.247,15.527,["como","si","cada","invitado"],[14.247,14.487,14.807,15.047]],[15.607,18.007,["tuviera","un","lugar","especialmente","preparado"],[15.607,15.927,16.114,16.407,17.527]],[18.127,19.6,["para","compartir","esta","ilusión."],[18.127,18.327,18.847,19.007]]],"pastel":[[0.105,2.105,["La","delicadeza","de","los","tonos","pastel"],[0.105,0.265,0.985,1.065,1.305,1.625]],[2.185,3.785,["se","funde","con","la","luz","cálida"],[2.185,2.385,2.745,2.865,2.985,3.385]],[3.825,4.985,["de","los","candelabros,"],[3.825,3.945,4.105]],[5.145,7.705,["creando","una","atmósfera","de","serena","elegancia."],[5.145,5.505,5.665,6.265,6.425,6.865]],[7.945,9.025,["Entre","las","mesas,"],[7.945,8.265,8.425]],[9.065,10.025,["un","espacio","abierto"],[9.065,9.265,9.625]],[10.105,11.345,["invita","al","encuentro,"],[10.105,10.385,10.505]],[11.385,12.345,["a","las","sonrisas"],[11.385,11.465,11.625]],[12.425,14.025,["y","a","esos","abrazos","espontáneos"],[12.425,12.478,12.585,12.825,13.305]],[14.105,15.385,["que","hacen","tan","especial"],[14.105,14.185,14.705,14.905]],[15.465,17.44,["la","dulce","espera","de","una","nueva","vida."],[15.465,15.705,16.025,16.425,16.585,16.705,17.065]]],"resumen":[[0.105,1.145,["En","Angelitos,"],[0.105,0.265]],[1.305,3.385,["celebrar","la","llegada","de","una","nueva","vida"],[1.305,1.785,1.865,2.305,2.425,2.665,3.065]],[3.465,4.905,["es","una","experiencia","pensada"],[3.465,3.625,3.785,4.425]],[4.985,7.412,["para","que","disfrutes","cada","instante."],[4.985,5.185,5.305,6.105,6.345]],[7.438,9.225,["Por","veintisiete","dólares","por","persona,"],[7.438,7.545,8.105,8.505,8.665]],[9.305,11.865,["nuestro","paquete","básico","de","baby","shower","incluye"],[9.305,9.625,10.025,10.425,10.505,10.825,11.305]],[11.945,13.745,["un","brindis,","tres","bocadillos,"],[11.945,12.105,12.745,12.985]],[13.865,15.865,["arroz","con","maíz,","cordon","bleu,"],[13.865,14.185,14.345,14.985,15.305]],[15.945,18.705,["ensalada","mixta,","pie","de","limón","y","bebidas."],[15.945,16.345,17.012,17.145,17.345,17.785,17.865]],[18.745,20.105,["Además,","el","salón,"],[18.745,19.385,19.545]],[20.145,21.825,["la","vajilla,","los","manteles,"],[20.145,20.265,20.905,21.225]],[21.865,22.905,["los","centros","de","mesa,"],[21.865,22.065,22.345,22.505]],[22.985,24.745,["las","cubresillas,","los","meseros"],[22.985,23.145,24.105,24.265]],[24.825,26.958,["y","la","animación","están","incluidos,"],[24.825,24.945,25.105,25.705,26.225]],[27.012,28.025,["para","que","puedas","dedicarte"],[27.012,27.145,27.265,27.545]],[28.065,29.625,["a","lo","más","importante:"],[28.065,28.225,28.425,28.665]],[29.745,31.52,["disfrutar","junto","a","quienes","amas."],[29.745,30.345,30.625,30.705,31.065]]],"testimonio1":[[0.432,1.536,["Una","muy","buena","opción"],[0.432,0.656,0.896,1.136]],[1.616,2.976,["para","desentenderse"],[1.616,1.856]],[3.056,5.2,["y","solo","dedicarse","a","disfrutar."],[3.056,3.376,3.776,4.336,4.416]]],"testimonio2":[[0.264,1.464,["La","atención","al","cliente"],[0.264,0.344,0.904,1.224]],[1.544,2.864,["es","excepcional;"],[1.544,1.704]],[3.144,4.344,["nunca","me","habían","atendido"],[3.144,3.504,3.624,3.944]],[4.424,5.304,["de","esta","manera."],[4.424,4.504,4.864]]],"testimonio3":[[0.167,0.807,["Hacen","que","uno"],[0.167,0.487,0.687]],[0.847,2.72,["se","sienta","como","en","casa."],[0.847,1.047,1.807,2.007,2.167]]],"testimonio4":[[0.167,1.487,["Desde","el","primer","contacto"],[0.167,0.407,0.647,0.887]],[1.527,2.727,["hasta","el","día","del","evento"],[1.527,1.807,1.927,2.167,2.487]],[2.807,4.96,["fue","todo","claro","y","detallado."],[2.807,3.327,3.607,4.007,4.087]]],"testimonio5":[[0.105,0.985,["Transforman","lo","que"],[0.105,0.785,0.905]],[1.065,1.945,["el","cliente","tiene"],[1.065,1.385,1.705]],[2.025,4.08,["en","su","mente","a","la","realidad."],[2.025,2.185,2.625,3.065,3.185,3.305]]],"testimonio6":[[0.321,1.766,["El","detalle,","cuidado"],[0.321,0.686,1.286]],[1.846,3.046,["y","pasión","generan"],[1.846,2.086,2.646]],[3.166,5.36,["una","gran","confianza","y","tranquilidad."],[3.166,3.366,3.846,4.366,4.526]]]};
 const transcriptEntry=$("#imageTranscriptEntry"),transcriptButton=$("#imageTranscript"),transcriptHint=$("#imageTranscriptHint"),captionPanel=$("#imageCaption"),captionText=$("#imageCaptionText"),captionAccessible=$("#imageCaptionAccessible"),captionMute=$("#imageCaptionMute"),captionSoundOn=$("#imageCaptionSoundOn"),captionSoundOff=$("#imageCaptionSoundOff");
 const galleryCaptionNext=captionPanel.nextElementSibling;
 let captionEnabled=false,captionError=false,captionFrame=null,captionGroup=-1,captionWord=-1,captionKey=null,transcriptHover=false,transcriptDismissed=false;
 let captionFadeTimer=null;
 // v159: confirmación contextual de Leer independiente de la reproducción.
 const readingStatus=$("#imageReadingStatus");
 let readingFeedback=0,readingFeedbackTimer=null;
 // v158: Leer es una preferencia de sesión; mostrar texto sigue siendo contextual.
 const readingKey="angelitos-reading-preference";
 let readingPreferred=false;
 try{readingPreferred=sessionStorage.getItem(readingKey)==="1"}catch{}
 // v165: Lectura conserva la preferencia de transcripción, nunca inicia la pista.
 const persistentReading=()=>accessPreferences.reading===true;
 let panelReading=persistentReading();
 if(panelReading)readingPreferred=true;
 function storeReadingPreference(enabled){
  readingPreferred=enabled;
  try{if(enabled)sessionStorage.setItem(readingKey,"1");else sessionStorage.removeItem(readingKey)}catch{}
 }
 function syncPanelReading(){
  const enabled=persistentReading();
  if(enabled!==panelReading){panelReading=enabled;storeReadingPreference(enabled);}
 }
 function setReadingPreference(enabled){
  storeReadingPreference(enabled);
  // Leer sigue siendo una elección de sesión en modo normal. Apagarlo también
  // desactiva la preferencia persistente, para que ambos indicadores sean coherentes.
  if(!enabled&&persistentReading()){
   accessPreferences.reading=false;panelReading=false;savePreferences();syncAccessInputs();applyAccessPreferences();
  }
 }

 // v160: el silencio es una preferencia independiente de sesión para las narraciones de imágenes.
 const soundKey="angelitos-sound-muted";
 let soundMuted=false;
 try{soundMuted=sessionStorage.getItem(soundKey)==="1"}catch{}
 imageAudio.muted=soundMuted;
 function setSoundMuted(muted){
  soundMuted=muted;
  try{if(muted)sessionStorage.setItem(soundKey,"1");else sessionStorage.removeItem(soundKey)}catch{}
  imageAudio.muted=soundMuted;
 }

 // v163: narración automática solo por elección explícita en Accesibilidad.
 let automaticTimer=null,automaticAttempted=false,automaticFallback=false,automaticPlayback=false;
 const automaticEnabled=()=>accessPreferences.narration===true;
 function clearAutomatic(){
  if(automaticTimer!==null)clearTimeout(automaticTimer);
  automaticTimer=null;
 }
 function automaticEligible(){
  return automaticEnabled()&&!!context&&context===currentImage()&&!automaticAttempted&&!isActive();
 }
 function startAutomatic(){
  clearAutomatic();
  if(!automaticEligible())return;
  automaticAttempted=true;
  // Una acción en otro reproductor tiene prioridad sobre la narración automática.
  if([heroVideo,descriptionAudio,guideAudio].some(media=>media?.paused===false&&!media.ended))return;
  playNarration(true);
 }
 function scheduleAutomatic(){
  if(!automaticEligible()){clearAutomatic();return}
  if(automaticTimer===null)automaticTimer=setTimeout(startAutomatic,450);
 }

 // v154: ayuda contextual solo por cursor o foco; se conserva la comparación por URL.
 const imageListenLabel=$("#imageListenLabel");
 const touchLayout=matchMedia("(hover: none), (pointer: coarse), (max-width: 600px)");
 const compareLabel=new URLSearchParams(location.search).get("escucha")==="etiqueta";
 const realMouseHover=matchMedia("(any-hover: hover) and (any-pointer: fine)");
 const permanentLabel=()=>compareLabel&&touchLayout.matches;
 // v150: una vibración perceptible por visita a una imagen, hasta dos escuchas efectivas.
 const pulseKey="angelitos-listen-pulse-v139";
 let narrationStarts=0,pulseStart=0,pulseFrame=null,pulseRunning=false,narrationStarted=false,pulseDismissed=false;
 let pulseVisitStart=0,pulseVisitShown=false;
 try{
  const saved=JSON.parse(sessionStorage.getItem(pulseKey)||"{}");
  narrationStarts=Math.min(2,Math.max(0,Number(saved.starts)||0));
 }catch{}
 function savePulseState(){
  try{sessionStorage.setItem(pulseKey,JSON.stringify({starts:narrationStarts,revision:148}))}catch{}
 }
 function clearPulse(){
  clearTimeout(pulseStart);
  if(pulseFrame!==null)cancelAnimationFrame(pulseFrame);
  pulseStart=0;pulseFrame=null;pulseRunning=false;
  imageListen.classList.toggle("is-listen-pulsing",false);
  imageListenSymbol.style.removeProperty("transform");
  imageListenSymbol.style.removeProperty("-webkit-transform");
 }
 // La indicación de navegar tiene prioridad y conserva dos segundos de silencio visual.
 function pulseSwipeState(){
  return context&&context!=="angel"&&context!=="resumen"?swipeStates.get(narrationRail()):null;
 }
 function pulseSwipeReady(){
  const state=pulseSwipeState();
  return !state||(state.shown&&!state.cue.classList.contains("is-demonstrating")&&state.endedAt!==null);
 }
 function pulseDelay(now=performance.now()){
  const state=pulseSwipeState();
  const since=Math.max(pulseVisitStart,state?.endedAt??pulseVisitStart);
  return Math.max(0,2000-(now-since));
 }
 function pulseEligible(){
  return pulseSwipeReady()&&!!context&&context===currentImage()&&!imageListenEntry.hidden&&!document.hidden&&!accessPanel.open&&
   !reducedMotion()&&!accessContrast.matches&&!accessForcedColors.matches&&!accessPreferences.contrast&&
   (!automaticEnabled()||automaticFallback)&&narrationStarts<2&&(!pulseVisitShown||pulseRunning)&&!pulseDismissed&&!isActive()&&!captionEnabled&&!readingFeedback&&!hover&&!transcriptHover&&!imageListen.matches(":focus-visible")&&
   accessNotice.hidden&&accessHint.hidden;
 }
 // Mismo recorrido lateral de v144, con una caja HTML y un reloj de fotogramas.
 const pulsePoints=[[0,0],[.12,-2.8],[.24,2.8],[.36,-2.8],[.48,2.8],[.60,-2.8],[.72,2.8],[.84,0],[1,0]];
 function pulsePosition(progress){
  const i=pulsePoints.findIndex((point,index)=>index>0&&progress<=point[0]);
  if(i<1)return 0;
  const [start,a]=pulsePoints[i-1],[end,b]=pulsePoints[i];
  const t=(progress-start)/(end-start),ease=t*t*(3-2*t);
  return a+(b-a)*ease;
 }
 function runPulse(){
  pulseRunning=true;
  let start=null,counted=false;
  const frame=(now)=>{
   pulseFrame=null;
   if(!pulseRunning||!pulseEligible()||context!==currentImage()){clearPulse();return}
   if(start===null){
    start=now;
    imageListen.classList.toggle("is-listen-pulsing",true);
   }
   const progress=Math.min(1,(now-start)/3000);
   if(progress>=1){clearPulse();syncPulse();return}
   const offset=pulsePosition(progress);
   const transform="translate3d("+offset.toFixed(3)+"px,0,0)";
   imageListenSymbol.style.setProperty("-webkit-transform",transform);
   imageListenSymbol.style.setProperty("transform",transform);
   // No volver a animar esta visita una vez que la señal haya sido perceptible.
   if(!counted&&Math.abs(offset)>=.5){counted=true;pulseVisitShown=true}
   pulseFrame=requestAnimationFrame(frame);
  };
  pulseFrame=requestAnimationFrame(frame);
 }
 function syncPulse(){
  if(!pulseEligible()){clearPulse();return}
  if(pulseStart||pulseRunning)return;
  pulseStart=setTimeout(()=>{
   pulseStart=0;
   if(!pulseEligible())return;
   if(pulseDelay()>0){syncPulse();return}
   runPulse();
  },pulseDelay());
 }
 function recordNarrationStart(){
  if(narrationStarted||loaded!==currentImage()||imageAudio.paused)return;
  narrationStarted=true;
  if(automaticPlayback)return; // No confundir reproducción automática con aprendizaje del botón.
  narrationStarts=Math.min(2,narrationStarts+1);
  savePulseState();
 }
 function syncDiscovery(){
  if(imageListenLabel){
   const show=permanentLabel();
   imageListenLabel.hidden=!show;
   imageListen.classList.toggle("has-listen-label",show);
  }
 }
 const isActive=()=>requested||(!imageAudio.paused&&!imageAudio.ended);
 const canResume=()=>!!context&&loaded===context&&imageAudio.currentTime>0&&!imageAudio.ended;
 function resetCaptionFrame(){if(captionFrame!==null)cancelAnimationFrame(captionFrame);captionFrame=null;}
 function resetCaptionWords(){captionGroup=-1;captionWord=-1;captionKey=null;}
 function cancelCaptionFade(){
  if(captionFadeTimer!==null)clearTimeout(captionFadeTimer);
  captionFadeTimer=null;
 }
 function finishCaption(){
  if(!captionEnabled||captionError)return;
  renderCaption();
  captionEnabled=false;captionError=false;
  resetCaptionFrame();cancelCaptionFade();
  if(!reducedMotion()){
   captionFadeTimer=setTimeout(()=>{captionFadeTimer=null;syncCaption()},280);
  }
  // La preferencia de silencio se conserva al terminar la transcripción.
 }
 function clearReadingFeedback(){
  if(readingFeedbackTimer!==null)clearTimeout(readingFeedbackTimer);
  readingFeedbackTimer=null;readingFeedback=0;
  transcriptHint.textContent="leer";
  transcriptHint.classList.toggle("is-reading-feedback",false);
  readingStatus.textContent="";
 }
 function showReadingFeedback(){
  clearReadingFeedback();
  readingFeedback=1;
  transcriptHint.textContent=readingPreferred?"activado":"desactivado";
  transcriptHint.classList.toggle("is-reading-feedback",true);
  readingStatus.textContent=readingPreferred?"Lectura activada":"Lectura desactivada";
  syncHint();
  readingFeedbackTimer=setTimeout(()=>{
   readingFeedback=2;syncHint();
   readingFeedbackTimer=setTimeout(()=>{
    clearReadingFeedback();transcriptDismissed=true;syncHint();
   },reducedMotion()?0:270);
  },2000);
 }
 function syncTranscriptHint(){
  if(readingFeedback){transcriptHint.hidden=readingFeedback===2||transcriptEntry.hidden||!accessNotice.hidden||!accessHint.hidden;return}
  transcriptHint.hidden=transcriptEntry.hidden||transcriptDismissed||!accessNotice.hidden||!accessHint.hidden||!(transcriptHover||transcriptButton.matches(":focus-visible"));
 }
 function renderCaption(){
  if(!captionEnabled||!context||!captionCues[context])return;
  const groups=captionCues[context],time=loaded===context?imageAudio.currentTime:0;
  if(captionKey!==context){resetCaptionWords();captionKey=context;captionAccessible.textContent=$(context==="angel"?"#angelDescription":"#narrativa"+context)?.textContent||groups.flatMap(g=>g[2]).join(" ");}
  if(captionError&&context!=="angel"){if(captionGroup!==-2){captionText.textContent=captionAccessible.textContent;captionGroup=-2;captionWord=-1;}return;}
  let group=0;
  for(let i=0;i<groups.length;i++){if(time>=groups[i][0])group=i;else break;}
  const [start,end,words,starts,ends]=groups[group];
  let word=-1;
  if(time>=start&&time<end&&!imageAudio.ended){for(let i=0;i<starts.length;i++){if(time>=starts[i])word=ends&&time>=ends[i]?-1:i;else break;}}
  if(group!==captionGroup){
   const fragment=document.createDocumentFragment();
   words.forEach((value,i)=>{if(i)fragment.append(document.createTextNode(" "));const span=document.createElement("span");span.textContent=value;fragment.append(span);});
   captionText.replaceChildren(fragment);captionGroup=group;captionWord=-1;
  }
  if(word!==captionWord){
   if(captionWord>=0)captionText.children[captionWord]?.classList.remove("is-spoken");
   if(word>=0)captionText.children[word]?.classList.add("is-spoken");
   captionWord=word;
  }
 }
 function captionTick(){
  captionFrame=null;
  if(!captionEnabled||!context)return;
  renderCaption();
  if(!imageAudio.paused&&!imageAudio.ended)captionFrame=requestAnimationFrame(captionTick);
 }
 function syncCaption(){
  const available=!!context&&!!captionCues[context];
  if(!available&&(document.activeElement===transcriptButton||document.activeElement===captionMute))accessTrigger.focus({preventScroll:true});
  transcriptEntry.hidden=!available;
  const visible=available&&captionEnabled;
  // Si Leer está desactivado y la narración está silenciada, ofrecer el mismo
  // control en solitario durante la reproducción o pausa para poder restaurar el sonido.
  const soundOnly=available&&!visible&&soundMuted&&captionFadeTimer===null&&(isActive()||canResume()||(loaded===context&&narrationStarted&&!imageAudio.ended));
  if(available&&!visible&&!soundOnly&&document.activeElement===captionMute)transcriptButton.focus({preventScroll:true});
  transcriptButton.setAttribute("aria-pressed",String(readingPreferred));
  transcriptButton.setAttribute("aria-label","Leer transcripciones");
  const fading=available&&!visible&&captionFadeTimer!==null;
  captionPanel.hidden=!visible&&!fading&&!soundOnly;
  captionPanel.classList.toggle("is-sound-only",soundOnly);
  captionPanel.setAttribute("aria-label",soundOnly?"Sonido de la narración":context==="angel"?"Descripción del video de Ángel":context==="resumen"?"Transcripción del resumen comercial":testimonialNarrations.has(context)?"Transcripción del testimonio leído por Angelitos":"Transcripción de la fotografía");
  captionPanel.classList.toggle("is-finishing",fading);
  captionPanel.inert=fading;
  if(fading)captionPanel.setAttribute("aria-hidden","true");else captionPanel.removeAttribute("aria-hidden");
  captionMute.setAttribute("aria-pressed",String(soundMuted));
  captionMute.setAttribute("aria-label","Silenciar narraciones");
  captionSoundOn.style.display=soundMuted?"none":"";
  captionSoundOff.style.display=soundMuted?"":"none";
  captionSoundOff.removeAttribute("hidden");
  const staticText=captionError&&context!=="angel";
  captionMute.hidden=staticText;
  captionPanel.classList.toggle("is-reading",staticText);
  if(!visible){resetCaptionFrame();if(!fading){resetCaptionWords();captionAccessible.textContent="";captionText.textContent="";}}
  else{renderCaption();if(!imageAudio.paused&&!imageAudio.ended&&captionFrame===null)captionFrame=requestAnimationFrame(captionTick);else if(imageAudio.paused||imageAudio.ended)resetCaptionFrame();}
  syncTranscriptHint();
 }
 function closeCaption(){
  cancelCaptionFade();captionEnabled=false;captionError=false;
  // Leer nunca cambia el reloj ni el sonido de la pista.
  sync();
 }

 function currentImage(){
  const r=imageSection.getBoundingClientRect(),viewport=window.visualViewport;
  const top=viewport?.offsetTop||0,h=viewport?.height||window.innerHeight;
  if(document.hidden||current!=="home"||accessPanel.open)return null;
  const visible=box=>box.height>0&&Math.min(box.bottom,top+h)-Math.max(box.top,top)>=Math.min(h,box.height)*.55;
  if(visible(cinemaHero.getBoundingClientRect()))return "angel";
  for(const [section,gallery] of narrationGalleries){
   if(!visible(section===imageSection?r:section.getBoundingClientRect()))continue;
   const photo=gallery.children[activeSlide(gallery)]?.dataset.photo;
   return Object.hasOwn(narrations,photo)?photo:null;
  }
  if(summarySection&&visible(summarySection.getBoundingClientRect()))return "resumen";
  return null;
 }
 function syncHint(){
  syncDiscovery();
  const focused=imageListen.matches(":focus-visible");
  imageListenHint.hidden=imageListenEntry.hidden||isActive()||canResume()||dismissed||readingFeedback||transcriptHover||transcriptButton.matches(":focus-visible")||!accessNotice.hidden||!accessHint.hidden||!((!permanentLabel()&&hover)||focused);
  syncTranscriptHint();
  syncPulse();
 }
 function sync(){
  const available=!!context,active=available&&isActive();
  if(!available&&document.activeElement===imageListen)accessTrigger.focus({preventScroll:true});
  imageListenEntry.hidden=!available;
  imageListen.querySelector("use").setAttribute("href",active?"#pause":"#listen");
  const action=active?"Pausar narración":canResume()?"Continuar narración":context==="angel"?"Narrar descripción":context==="resumen"?"Narrar":testimonialNarrations.has(context)?"Narrar testimonio":"Narrar imagen";
  imageListen.setAttribute("aria-label",action+(available?": "+narrations[context].title:""));
  imageListenHint.textContent=active||canResume()?"":"narrar";
  if(imageListenLabel)imageListenLabel.textContent=active?"Pausar":action==="Continuar narración"?"Continuar":"Escuchar";
  syncCaption();syncHint();
 }
 function stop(reset=false){
  ++requestId;
  requested=false;
  imageAudio.pause();
  if(reset){clearReadingFeedback();cancelCaptionFade();captionEnabled=false;captionError=false;narrationStarted=false;if(loaded){try{imageAudio.currentTime=0}catch(_){}}}
  sync();
 }
 function refresh(){
  syncPanelReading();
  const next=currentImage();
  if(next===context){if(next){syncPulse();scheduleAutomatic()}return}
  clearAutomatic();automaticAttempted=false;automaticFallback=false;
  clearPulse();
  stop(true);
  if(next){pulseVisitStart=performance.now();pulseVisitShown=false}
  context=next;
  if(next==="angel"){cinemaHero.append(captionPanel);resetCaptionWords();}
  else if(menajeNarrations.has(next)){if(captionPanel.parentElement!==menajeSection)menajeSection.insertBefore(captionPanel,menajeSection.querySelector(".panel-next"));}
  else if(equipoNarrations.has(next)){if(captionPanel.parentElement!==equipoSection)equipoSection.insertBefore(captionPanel,equipoSection.querySelector(".panel-next"));}
  else if(salonNarrations.has(next)){if(captionPanel.parentElement!==salonSection)salonSection.insertBefore(captionPanel,salonSection.querySelector(".panel-next"));}
  else if(next==="resumen"){if(captionPanel.parentElement!==summarySection)summarySection.append(captionPanel);}
  else if(testimonialNarrations.has(next)){const slide=testimonialsRail.querySelector('[data-photo="'+next+'"]');if(captionPanel.parentElement!==slide)slide.append(captionPanel);}
  else if(captionPanel.parentElement!==imageSection)imageSection.insertBefore(captionPanel,galleryCaptionNext);
  if(!next){hover=false;transcriptHover=false;}
  dismissed=false;transcriptDismissed=false;
  imageAudioStatus.textContent="";
  sync();scheduleAutomatic();
 }
 function fail(){
  if(context==="angel"){captionEnabled=false;captionError=false;}
  else if(captionEnabled){captionError=true;resetCaptionWords();}
  stop();
  imageAudioStatus.textContent="No se pudo reproducir esta narración. Inténtalo de nuevo.";
  imageListenHint.textContent="audio no disponible";
  if(!imageListenEntry.hidden)imageListenHint.hidden=false;
 }
 imageListenEntry.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"&&(!touchLayout.matches||realMouseHover.matches)){hover=true;dismissed=false;syncHint()}});
 imageListenEntry.addEventListener("pointerleave",()=>{hover=false;dismissed=false;syncHint()});
 imageListen.addEventListener("focus",()=>{dismissed=false;syncHint()});
 imageListen.addEventListener("blur",()=>{dismissed=false;syncHint()});
 transcriptEntry.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"&&(!touchLayout.matches||realMouseHover.matches)){transcriptHover=true;transcriptDismissed=false;syncHint()}});
 transcriptEntry.addEventListener("pointerleave",()=>{transcriptHover=false;transcriptDismissed=false;syncHint()});
 transcriptButton.addEventListener("focus",()=>{transcriptDismissed=false;syncHint()});
 transcriptButton.addEventListener("blur",()=>{transcriptDismissed=false;syncHint()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(pulseStart||pulseRunning){pulseDismissed=true;clearPulse()}dismissed=true;transcriptDismissed=true;clearReadingFeedback();if(captionEnabled||captionFadeTimer!==null){setReadingPreference(false);closeCaption()}syncHint()}});
 document.addEventListener("angelitos:swipe-cue-state",e=>{if(e.target===pulseSwipeState()?.cue)syncPulse()});
 touchLayout.addEventListener?.("change",syncHint);
 for(const query of [accessMedia,accessContrast,accessForcedColors])query.addEventListener?.("change",syncPulse);
 if("MutationObserver" in window){
  const noticeObserver=new MutationObserver(syncHint);
  for(const node of [accessNotice,accessHint])noticeObserver.observe(node,{attributes:true,attributeFilter:["hidden"]});
  noticeObserver.observe(accessRoot,{attributes:true,attributeFilter:["class"]});
 }
 function playNarration(automatic=false){
  if(!context||isActive())return;
  clearAutomatic();automaticAttempted=true;automaticPlayback=automatic;automaticFallback=false;
  cancelCaptionFade();captionError=false;imageAudioStatus.textContent="";
  captionEnabled=readingPreferred&&!!captionCues[context];
  if(captionEnabled)resetCaptionWords();
  // Solo Narrar o Narración inicia la pista; Sonido conserva su preferencia.
  imageAudio.muted=soundMuted;
  heroVideo.pause();
  descriptionAudio.pause();
  guideAudio?.pause();
  const token=++requestId,key=context;
  if(loaded!==key||imageAudio.error){
   narrationStarted=false;
   imageAudio.src=narrations[key].src;
   loaded=key;
   imageAudio.load();
  }
  if(imageAudio.ended){narrationStarted=false;imageAudio.currentTime=0}
  startedAt=narrationRail()?.scrollLeft??0;
  requested=true;
  sync();
  imageAudio.play().then(()=>{
   if(token===requestId&&context===key){requested=false;sync()}
  }).catch(error=>{
   if(token!==requestId)return;
   if(automatic&&error.name==="NotAllowedError"){
    requested=false;automaticFallback=true;cancelCaptionFade();
    // Si se solicitó Lectura, conservar el texto completo aunque el navegador
    // no permita iniciar el reloj audiovisual automáticamente.
    captionEnabled=context!=="angel"&&readingPreferred&&persistentReading()&&!!captionCues[context];
    captionError=captionEnabled;if(captionError)resetCaptionWords();
    imageAudio.pause();sync();
    imageAudioStatus.textContent="El navegador requiere una pulsación en Narrar para iniciar el audio.";
   }else if(error.name!=="AbortError")fail();
   else{requested=false;sync()}
  });
 }
 imageListen.addEventListener("click",()=>{
  refresh();if(!context)return;
  clearAutomatic();automaticAttempted=true;syncHint();
  if(isActive()){stop();return;}playNarration();
 });
 transcriptButton.addEventListener("click",()=>{
  refresh();if(!context)return;
  setReadingPreference(!readingPreferred);
  if(!readingPreferred){closeCaption();showReadingFeedback();return;}
  cancelCaptionFade();
  // No se carga ni reproduce audio: si hay una narración, mostrar su posición actual.
  captionEnabled=!!captionCues[context]&&(isActive()||canResume()||(loaded===context&&narrationStarted&&!imageAudio.ended));
  captionError=false;resetCaptionWords();sync();showReadingFeedback();
 });
 captionMute.addEventListener("click",()=>{
  if(!context||captionPanel.hidden||captionPanel.inert||captionMute.hidden)return;
  setSoundMuted(!soundMuted);syncCaption();
 });
 for(const event of ["timeupdate","seeking","seeked","loadedmetadata","ratechange","volumechange"])imageAudio.addEventListener(event,()=>{if(captionEnabled)syncCaption()});
 imageAudio.addEventListener("play",()=>{
  if(!requested||loaded!==currentImage()){stop(true);return}
  heroVideo.pause();descriptionAudio.pause();guideAudio?.pause();
  sync();
 });
 imageAudio.addEventListener("playing",()=>{recordNarrationStart();sync()});
 imageAudio.addEventListener("pause",sync);
 imageAudio.addEventListener("ended",()=>{requested=false;narrationStarted=false;finishCaption();sync()});
 imageAudio.addEventListener("error",()=>{if(requested||isActive()||(captionEnabled&&loaded===context))fail()});
 for(const [,gallery] of narrationGalleries)gallery.addEventListener("scroll",()=>{
  clearAutomatic();
  if(context!=="angel"&&context&&gallery===narrationRail()&&isActive()&&Math.abs(gallery.scrollLeft-startedAt)>12)stop(true);
  refresh();
 },{passive:true});
 if("IntersectionObserver" in window){const observer=new IntersectionObserver(refresh,{threshold:[0,.55,1]});for(const [section] of narrationGalleries)observer.observe(section);observer.observe(cinemaHero);if(summarySection)observer.observe(summarySection);}
 window.addEventListener("scroll",()=>{clearAutomatic();refresh()},{passive:true});
 window.addEventListener("resize",refresh);
 window.addEventListener("scrollend",refresh,{passive:true});
 window.visualViewport?.addEventListener("resize",refresh,{passive:true});
 window.visualViewport?.addEventListener("scroll",refresh,{passive:true});
 document.addEventListener("visibilitychange",refresh);
 window.addEventListener("pagehide",()=>{clearAutomatic();stop(true);clearPulse()});
 window.addEventListener("pageshow",()=>{refresh();syncPulse()});
 accessTrigger.addEventListener("click",()=>{clearAutomatic();stop(true);refresh()});
 // Las opciones y Restablecer se aplican al volver de Accesibilidad, antes de programar otra pista.
 accessPanel.addEventListener("close",refresh);
 // Al cerrar mediante pulsación, aprovechar la interacción consentida del usuario
 // si está ante una fotografía narrada; los demás contextos esperan estabilidad.
 $("#accessClose")?.addEventListener("click",()=>{refresh();startAutomatic()});
 for(const media of [heroVideo,descriptionAudio,guideAudio])media?.addEventListener("play",()=>{clearAutomatic();if(context)automaticAttempted=true;stop(true)});

 refresh();sync();
}

// Preserve PWA compatibility without a visible app installation or account prompt.
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

// Copyright and the discreet history disclosure follow Costa Rica local time.
const copyrightYear=$("#copyrightYear");
const copyrightHistory=$("#copyrightHistory");
const copyrightRange=$("#copyrightRange");
const copyrightRangeText=$("#copyrightRangeText");
const copyrightCalendar=new Intl.DateTimeFormat("es-CR",{year:"numeric",timeZone:"America/Costa_Rica"});
function updateCopyrightYear(){
 if(!copyrightYear)return;
 const currentYear=copyrightCalendar.format(new Date());
 if(copyrightYear.textContent!==currentYear)copyrightYear.textContent=currentYear;
 if(copyrightRangeText&&copyrightRangeText.textContent!=="1994–"+currentYear)copyrightRangeText.textContent="1994–"+currentYear;
 copyrightYear.setAttribute("aria-label",currentYear+", trayectoria de Angelitos");
}
updateCopyrightYear();
window.addEventListener("pageshow",updateCopyrightYear);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateCopyrightYear()});
if(copyrightYear&&copyrightHistory&&copyrightRange){
 function setCopyrightRange(open){
  if(open)updateCopyrightYear();
  copyrightRange.hidden=!open;
  copyrightYear.setAttribute("aria-expanded",String(open));
 }
 let lastPointer="";
 copyrightHistory.addEventListener("pointerenter",event=>{if(event.pointerType==="mouse")setCopyrightRange(true)});
 copyrightHistory.addEventListener("pointerleave",event=>{if(event.pointerType==="mouse"&&!copyrightYear.matches(":focus-visible"))setCopyrightRange(false)});
 copyrightYear.addEventListener("pointerdown",event=>{lastPointer=event.pointerType});
 copyrightYear.addEventListener("focus",()=>{if(copyrightYear.matches(":focus-visible")&&!lastPointer)setCopyrightRange(true)});
 copyrightYear.addEventListener("blur",()=>{lastPointer="";setCopyrightRange(false)});
 copyrightYear.addEventListener("click",event=>{
  if(event.detail&&lastPointer==="mouse"){setCopyrightRange(true)}
  else setCopyrightRange(copyrightRange.hidden);
  lastPointer="";
 });
 document.addEventListener("pointerdown",event=>{if(!copyrightHistory.contains(event.target))setCopyrightRange(false)});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!copyrightRange.hidden)setCopyrightRange(false)});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)setCopyrightRange(false)});
 window.setInterval(()=>{if(!document.hidden)updateCopyrightYear()},60000);
}

// Conversion integration point. No analytics data is transmitted or persisted.
document.querySelectorAll(".contact,.location-contact").forEach(link=>{
 link.addEventListener("click",()=>{
  document.dispatchEvent(new CustomEvent("angelitos:contact",{detail:{channel:"whatsapp"}}));
 });
});

// v236: una señal breve cuando se descubre el contacto inferior, sin mover su área táctil.
const footerContact=$(".editorial-footer .location-contact");
if(footerContact&&"IntersectionObserver" in window){
 let contactDiscoveryTimer=null,contactDiscoveryShown=false;
 const contactDiscoveryObserver=new IntersectionObserver(entries=>{
  const entry=entries[entries.length-1];
  clearTimeout(contactDiscoveryTimer);
  if(contactDiscoveryShown||!entry.isIntersecting||entry.intersectionRatio<.75)return;
  contactDiscoveryTimer=setTimeout(()=>{
   if(document.hidden||reducedMotion()||accessContrast.matches||accessForcedColors.matches||accessPreferences.contrast||footerContact.matches(":hover,:focus-visible,:active"))return;
   const rect=footerContact.getBoundingClientRect();
   if(rect.top<0||rect.bottom>window.innerHeight)return;
   contactDiscoveryShown=true;
   footerContact.classList.add("is-contact-pulsing");
   contactDiscoveryObserver.disconnect();
  },2000);
 },{threshold:[0,.75]});
 contactDiscoveryObserver.observe(footerContact);
 for(const event of ["animationend","animationcancel"])footerContact.querySelector(".location-whatsapp")?.addEventListener(event,()=>footerContact.classList.remove("is-contact-pulsing"));
 for(const event of ["pointerdown","focus"])footerContact.addEventListener(event,()=>{
  clearTimeout(contactDiscoveryTimer);
  footerContact.classList.remove("is-contact-pulsing");
  contactDiscoveryShown=true;
  contactDiscoveryObserver.disconnect();
 });
}
