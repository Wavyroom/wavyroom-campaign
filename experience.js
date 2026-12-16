(() => {
'use strict';
const $ = (q, el = document) => el.querySelector(q);
const all = (q, el = document) => [...el.querySelectorAll(q)];
const bind = (key, value) => all('[data-bind="'+key+'"]').forEach(el=>el.textContent=value);
const on = (q, handler) => all(q).forEach(el=>el.addEventListener('click',handler));
const icons = name => '<svg class="icon i-'+name+'" aria-hidden="true"><use href="#'+name+'"></use></svg>';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const params = new URLSearchParams(location.search);
const isOffline = location.protocol === 'file:' || !!window.wavyroomPreview;
if (location.protocol==='file:' && !window.wavyroomPreview) {
  for(const a of all('a[href$="/"]'))if(!a.href.startsWith('http'))a.href+='index.html';
}
const endpoint = 'https://script.google.com/macros/s/AKfycbyAx0BShb-8VQ2Fdyk_D53qawlQSYm0tywOWx2ewTrY7sfDRjQtaxUHd2y7NKXzichx/exec';
const kits = {
  studio:{
    name:'The Studio', image:'room-exterior',prices:{us:24900,ca:30900},
    intro:'One studio, four ways to make it yours.',
    note:'Studio renderings show a timber finish. Standard walls and ceilings are painted white. Furniture is not included.',
    hot:['A wall of glass','A broad window brings daylight to your desk and keeps the garden in view.'],
    finish:'White paint, LVT floor', path:'backyard-studio/'
  },
  sauna:{
    name:'The Sauna', image:'sauna-hero',prices:{us:25900,ca:33900},
    intro:'A cedar-lined retreat for four, a few steps from home.',
    note:'Photographed in Korea. North American fittings may differ. Heater, controls and stones sold separately.',
    hot:['Charred timber','Two coats of oil stain protect the dark wood exterior. Step inside and the finish changes to cedar.'],
    finish:'Cedar, two-tier bench',path:'outdoor-sauna/'
  }
};
const gallery = {
  studio:[
    ['office','Home office','room-office','A desk facing the light under a pitched ceiling','Leave work on the other side of the garden.','Take your first call in the morning sun. At the end of the day, close the door and walk home without a laptop under your arm.'],
    ['play','Playroom','room-play','Two children playing on a rug beside low shelves','The block tower can stay up until tomorrow.','Keep the floor clear for a train track and the shelves low enough for small hands. A wide window gives you a view of the garden as you play together.'],
    ['yoga','Yoga room','room-yoga','A person practicing yoga by a full-height window','Start the day with the garden in view.','Leave your mat unrolled and a block within reach. A few steps across the lawn are all that separate your first stretch from the rest of the day.'],
    ['prayer','Prayer room','room-prayer','A quiet place to pray in the light from the garden','A quiet place to meet God each morning.','Set a Bible and journal by the window. Step away from the noise of the house for a few minutes of reading, prayer and reflection.']
  ],
  sauna:[
    ['sauna','At dusk','sauna-exterior-evening','Evening light through the sauna window in the hills','A warm glow across the lawn.','Hang up your robe, step through the glass door and let the day wind down. The compact footprint leaves room in the garden for a cool-down between rounds.'],
    ['sauna','Cedar interior','sauna-interior','Light under the built-in cedar benches','Two levels of warmth, one quiet room.','Choose the upper bench for more warmth or settle into the lower tier. The cedar lining and built-in seats are part of the Sauna kit.'],
    ['sauna','Room for four','sauna-people','Guests sitting on the illuminated benches in Korea','Make time for a longer conversation.','Two tiers of benches seat up to four people. Finish a run with friends, cool off outside and come back in for another round.'],
    ['sauna','The heater','heater-in-sauna','A cylindrical electric heater beside a timber bench','The heart of a Finnish sauna.','We specify a 9 kW Harvia Cilindro PC90E. You buy the heater, controls and stones locally. We’ll confirm the equipment with you before assembly.']
  ]
};
let saved='', zone='';
try {saved=localStorage.getItem('wr-market'); zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'';} catch {}
const canada=/^America\/(Vancouver|Edmonton|Winnipeg|Toronto|Halifax|St_Johns|Regina|Whitehorse|Yellowknife|Iqaluit|Moncton|Glace_Bay|Goose_Bay|Dawson_Creek|Fort_Nelson|Creston|Swift_Current|Rankin_Inlet|Resolute|Cambridge_Bay|Inuvik|Atikokan|Blanc-Sablon|Nipigon|Rainy_River|Thunder_Bay|Montreal|Toronto)$/;
const markets=['us','ca','au'];
let market=[params.get('m')?.toLowerCase(),saved].find(m=>markets.includes(m))||(/^Australia\//.test(zone)?'au':canada.test(zone)?'ca':'us');
let purpose=gallery.studio.some(v=>v[0]===params.get('space'))?params.get('space'):'studio';
let kind=params.get('space')==='sauna'||location.hash==='#the-sauna'?'sauna':'studio';
let metric=market!=='us', view='built', model, tourIndex=0, viewerUsed=false;
const price = k => market==='au'?'On request':(market==='ca'?'C$':'$')+kits[k].prices[market].toLocaleString('en-US');
const area = k => market==='au' && metric?(k==='studio'?'11.06 m²':'8.25 m²'):k==='studio' && market!=='ca'?'119 sq ft':'89 sq ft';
const modelKind = () => kind==='studio' && market==='ca'?'compact':kind;
const layoutUse = () => kind==='sauna'?'sauna':purpose==='studio'?'office':purpose;
const activeUse = () => kind==='studio'?purpose:'sauna';
const track = (event, fields={}) => {
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({event:'wavyroom_'+event,market,model:kind,purpose:activeUse(),...fields});
};
const header=$('.header'),menu=$('.menu'),tour=$('#tour'),quote=$('#quote'),cinema=$('#cinema'),form=$('#lead-form');
const field=name=>form.elements.namedItem(name);
const asset = path => window.wavyroomPreview?.asset(path) || path;
const img = n=>asset('images/'+n+'.jpg');
const motion = el=>{if(!reduce.matches)el.animate?.([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'ease-out'})};
function navOpen(open){
  header.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);
}
function toggleHot(show){
  $('#feature').hidden=!show;$('.hotspot').setAttribute('aria-expanded',show);
}
on('.menu',()=>navOpen(!header.classList.contains('open')));
on('#nav a,.brand',()=>navOpen(false));
on('.hotspot',()=>toggleHot($('#feature').hidden));
document.addEventListener('click',e=>{
  if(!e.target.closest('.hotspot,#feature'))toggleHot(false);
  if(!e.target.closest('.header'))navOpen(false);
});
on('#feature a',()=>{toggleHot(false);setView('built')});
const sections=all('#nav a').map(a=>[a,$(a.getAttribute('href'))]);
let scheduled=false;
function scrollState(){
  scheduled=false;
  header.classList.toggle('opaque',scrollY>Math.min(100,$('.hero').clientHeight*.18));
  for(let [a,s] of sections){
    const r=s.getBoundingClientRect();
    if(r.top<=165 && r.bottom>165)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scrollState)}},{passive:true});
scrollState();
function updateSpecs(){
  const large=modelKind()==='studio';
  bind('area',area(kind));
  if(kind==='studio')model?.setPurpose?.(layoutUse());
  bind('dimensions', metric ? large?'2,513 × 4,403 mm':'2,500 × 3,300 mm': large?'8′3″ × 14′5″':'8′2″ × 10′10″');
  bind('height',metric?'3,000 mm':'9′10″');
  $('#units').innerHTML=metric?'<span>ft</span> / mm':'ft / <span>mm</span>';
  $('#units').setAttribute('aria-label',metric?'Show dimensions in feet and inches':'Show dimensions in millimeters');
  if(view==='plan')$('#plan').innerHTML=window.roomPlan(modelKind(),layoutUse(),metric);
}
function galleryGrid(){
  const root=$('#gallery');
  root.innerHTML=gallery[kind].map(([key,title,file,alt],i)=>
    '<button class="tile" data-card="'+i+'" aria-haspopup="dialog"><img width="800" height="1100" loading="lazy" src="'+img(file)+'" alt="'+alt+'"><span class="tile-label">'+title+'<span class="circle">'+icons('plus')+'</span></span></button>').join('');
  if(!reduce.matches)all('.tile',root).forEach((el,i)=>el.animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:435,delay:i*50,fill:'backwards',easing:'ease-out'}));
}
function updateUI(changeGallery=true){
  const k=kits[kind],ca=market==='ca',au=market==='au';
  document.documentElement.dataset.kind=kind;document.documentElement.dataset.market=market;
  document.documentElement.lang=au?'en-AU':ca?'en-CA':'en-US';
  all('[data-au-text]').forEach(el=>{
    if(el.dataset.naText===undefined)el.dataset.naText=el.textContent;
    el.textContent=au?el.dataset.auText:el.dataset.naText;
  });
  all('[data-country]').forEach(el=>el.value=market);
  all('[data-model]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.model===kind));
  all('.scene').forEach(el=>el.classList.toggle('active',el.classList.contains(kind)));
  $('#idx').textContent=kind==='studio'?'01':'02';
  bind('nextSpace',kind==='studio'?'The Sauna':'The Studio');
  $('.hotspot').setAttribute('aria-label','Explore '+k.name+' materials');
  $('.stage').setAttribute('aria-label',kind==='studio'?'Studio rendering. A dark timber room with a glass wall and a family on the entry deck.':'Wavyroom Sauna in Korea at dusk, with a robe hanging by the entrance.');
  $('#feature-model').setAttribute('aria-label','Explore '+k.name+(au?' for Australia':' from '+price(kind)));
  $('#details-link').href=au?'#technology':k.path+(location.protocol==='file:'&&!window.wavyroomPreview?'index.html':'');
  $('#details-link').textContent=k.name.slice(4)+(au?' dimensions and 3D':' specifications');
  bind('country',market.toUpperCase());bind('port',au?'':ca?'Port Coquitlam':'Los Angeles');
  bind('model',k.name);bind('short',k.name.slice(4));bind('price',price(kind));bind('finish',k.finish);
  bind('hotTitle',k.hot[0]);bind('hotCopy',k.hot[1]);bind('galleryText',k.intro);bind('disclosure',au&&kind==='sauna'?'Photographed in Korea. We’ll confirm Australian specifications and heater options for your site.':k.note);
  for(let m of Object.keys(kits)){
    bind(m+'Price',price(m));bind(m+'Size',(au?'':area(m)+' · ')+(m==='sauna'?'4 seats':'4 layouts'));
  }
  if(changeGallery)galleryGrid();
  $('#arrangement').value=purpose==='studio'?'office':purpose;
  $('#layout').hidden=kind==='sauna';
  model?.setType(modelKind());updateSpecs();updateModelNote();updateSummary();
}
function choose(next){
  if(next===kind)return;
  kind=next;
  toggleHot(false);updateUI();motion($('.caption'));track('model_selected');
}
function changeMarket(m){
  if(!markets.includes(m))return;
  market=m;metric=m!=='us';
  try{localStorage.setItem('wr-market',m)}catch{}
  const url=new URL(location.href);
  if(!isOffline&&(m==='au'||url.searchParams.has('m'))){url.searchParams.set('m',m);history.replaceState(null,'',url)}
  field('address').setCustomValidity('');field('phone').setCustomValidity('');issue.hidden=true;
  updateUI(false);track('market_selected');
}
all('[data-country]').forEach(s=>s.addEventListener('change',e=>changeMarket(e.target.value)));
on('[data-model]',e=>choose(e.currentTarget.dataset.model));
on('.pager button',()=>choose(kind==='sauna'?'studio':'sauna'));
function scrollToSection(id){
  if(!isOffline&&location.hash!==id)history.pushState(null,'',id);
  $(id).scrollIntoView({block:'start'});
}
on('#feature-model,[data-explore]',e=>{e.preventDefault();choose(e.currentTarget.dataset.explore||kind);scrollToSection('#spaces')});
function swipe(el,cb){
 let start=null;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;
 const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;
 if(Math.abs(x)>55&&Math.abs(x)>1.6*Math.abs(y))cb(x>0?-1:1);start=null},{passive:true});
}
swipe($('.hero'),()=>choose(kind==='sauna'?'studio':'sauna'));
function showDialog(d){
  if(d.open)return;
  all('dialog[open]').forEach(el=>el.close());
  navOpen(false);toggleHot(false);d.showModal();d.scrollTop=0;
}
all('dialog').forEach(d=>{
  $('.close',d).addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
});
function showTour(i){
  const cards=gallery[kind];tourIndex=(cards.length+i)%cards.length;
  const [key,title,file,alt,line,story]=cards[tourIndex];
  if(kind==='studio')purpose=key;
  if(kind==='studio')$('#arrangement').value=layoutUse();
  updateSpecs();
  $('#view-photo').src=img(file);$('#view-photo').alt=alt;$('#tour-title').textContent=title;
  $('#tour-intro').textContent=line;$('#tour-story').textContent=market==='au'&&kind==='sauna'&&tourIndex===3?
    'The heater shown is in a Korean installation. Ask us about heater options and the electrical supply for your site in Australia.':story;
  showDialog(tour);motion($('.tour-text'));motion($('#view-photo'));track('gallery_view',{view:title});
}
$('#gallery').addEventListener('click',e=>{const b=e.target.closest('[data-card]');if(b)showTour(+b.dataset.card)});
on('#tour .prev',()=>showTour(tourIndex-1));on('#tour .next',()=>showTour(tourIndex+1));
swipe($('.tour-photo'),d=>showTour(tourIndex+d));
on('#see-plan',()=>{tour.close();setView('plan');scrollToSection('#technology')});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){navOpen(false);toggleHot(false)}
  if(!(e.target instanceof Element)||!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
  const sign=e.key==='ArrowRight'?1:-1;
  if(tour.open){e.preventDefault();showTour(tourIndex+sign)}
  else if(e.target===$('#model')){e.preventDefault();model?.rotateBy(sign*Math.PI/8)}
  else if(e.target.closest('.hero')){e.preventDefault();choose(kind==='studio'?'sauna':'studio')}
});
const films={
 assembly:['assembly-timelapse','assembly-poster','A backyard build','Time-lapse of our crew assembling an earlier model. Its exterior differs from the current Studio.'],
 dusk:['sauna-dusk','sauna-dusk-poster','After sunset','Guests gather outdoors at a Wavyroom sauna event in Korea.'],
 stove:['sauna-stove','sauna-stove-poster','Step inside','Cedar lining and bench lighting in a Korean unit. Fittings may vary by market.']
};
const film=$('video',cinema);
on('[data-film]',e=>{
 const f=e.currentTarget.dataset.film,[file,still,title,desc]=films[f];
 cinema.classList.toggle('vertical',f!=='assembly');$('#film-title').textContent=title;$('#film-caption').textContent=desc;
 film.setAttribute('aria-label',desc);film.poster=img(still);film.src=asset('images/'+file+'.mp4');showDialog(cinema);film.play().catch(()=>{});track('film_open',{film:f})
});
cinema.addEventListener('close',()=>{film.pause();film.removeAttribute('src');film.load()});
function mountModel(){
 if(model||view==='plan')return;
 try {
  model=window.createRoomModel($('#model'));model.setType(modelKind());if(kind==='studio')model.setPurpose?.(layoutUse());if(view==='parts')model.setExploded(true);
 } catch {
  all('[data-view]:not([data-view=plan])').forEach(el=>el.hidden=true);
  setView('plan');
 }
}
function updateModelNote(){
 const note=market==='au'&&view==='plan'?'This plan is an example. We’ll confirm the final dimensions and fittings for your site.':
 market==='au'&&view==='built'&&kind==='sauna'?'Explore the cedar benches and glazing. Ask us about local heater options.':
 view==='plan'?(kind==='studio'?'Example furniture layout. Final dimensions are confirmed in your shop drawings.':'Two tiers of cedar seating face the entry. Interior floor area is approximately 52 sq ft.'):
 view==='parts'?'Separated panels show the floor, wood frame, wall insulation, glazing and roof.':
 kind==='studio'?'Try a different layout or open Layers to see how the panels fit together.':'Explore the Sauna shell. The heater, controls and stones are purchased separately.';
 $('#model-note').textContent=note;
}
function setView(next){
 viewerUsed=true;view=next;const plan=view==='plan';
 all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
 $('#model').hidden=plan;$('#plan').hidden=!plan;$('#rotate').hidden=plan;
 $('#layout').hidden=kind==='sauna';
 if(!plan){if(!model)mountModel();else model.setExploded(view==='parts')}
 updateSpecs();updateModelNote();track('drawing_view',{view});
}
on('[data-view]',e=>setView(e.currentTarget.dataset.view));
on('#units',()=>{metric=!metric;updateSpecs()});
on('#turn',()=>model?.rotateBy(Math.PI/4));on('#reset',()=>model?.reset());
$('#arrangement').addEventListener('change',e=>{purpose=e.target.value;updateSpecs();track('layout_selected')});

const issue=$('#issue'),send=$('.send'),done=$('#received');
function updateSummary(){
 const selection=field('purpose').value,k=selection==='sauna'?'sauna':'studio',both=selection==='both';
 const card=gallery.studio.find(c=>c[0]===selection);
 $('#quote-img').src=img(card?card[2]:kits[k].image);
 const au=market==='au';
 field('phone').placeholder=au?'0491 570 159':'(555) 123-4567';
 if(au){
   $('#quote-price').textContent=(both?'Studio and Sauna':kits[k].name)+' · AUD quote';
   $('#quote-extra').textContent='We’ll confirm specifications, freight and assembly options for your location.';
   $('#zip-label').textContent='Suburb and postcode';
   field('address').placeholder='Surry Hills NSW 2010';
   return;
 }
 $('#quote-price').textContent=both?'Studio '+price('studio')+' / Sauna '+price('sauna'):'Kit from '+price(k)+' · '+area(k);
 $('#quote-extra').textContent='Local delivery, assembly, electrical, site costs and tax are extra.'+(k==='sauna'||both?' Heater package sold separately.':'');
 $('#zip-label').textContent=market==='ca'?'City and postal code':'City and ZIP code';
 field('address').placeholder=market==='ca'?'Vancouver, BC V6B 1A1':'Pasadena, CA 91103';
}
function openQuote(pick){
 if(!send.disabled){
   issue.hidden=true;
   const selected=pick==='studio'?purpose:pick||activeUse();
   if(!done.hidden){form.reset();form.hidden=false;done.hidden=true;field('market').value=market}
   field('purpose').value=selected;updateSummary();
 }
 showDialog(quote);track('quote_open',{selection:field('purpose').value});
}
on('[data-quote]',e=>{e.preventDefault();openQuote(e.currentTarget.dataset.quote)});
on('.close-done',()=>quote.close());
field('purpose').addEventListener('change',()=>{
 const p=field('purpose').value;
 if(p!=='both'){
  if(p!=='sauna'){purpose=p;$('#arrangement').value=layoutUse()}
  choose(p==='sauna'?'sauna':'studio');
  $('#arrangement').value=layoutUse();updateSpecs();
 }
 updateSummary();
});
form.addEventListener('input',e=>{e.target.setCustomValidity('');issue.hidden=true});
function clean(value){return String(value).trim().replace(/[\u0000-\u001f]/g,' ').replace(/^[=+\-@]/,m=>"'"+m)}
function readLead(){
 const f=new FormData(form);
 return {name:f.get('name').trim(),email:f.get('email').trim(),phone:f.get('phone').trim(),address:f.get('address').trim(),purpose:field('purpose').selectedOptions[0].textContent,market:market.toUpperCase()};
}
$('#email-backup').addEventListener('click',e=>{
 if(send.disabled){e.preventDefault();return}
 const f=readLead();const message=['Hello Wavyroom,','','Please send me a quote for '+f.purpose+' ('+f.market+').','Location: '+f.address,'Name: '+f.name,'Email: '+f.email,'Phone: '+f.phone].join('\n');
 e.currentTarget.href='mailto:hello@spacewavy.com?subject='+encodeURIComponent('Backyard quote — '+f.purpose)+'&body='+encodeURIComponent(message);
});
function payloadFor(f){
 const source=(params.get('s')||params.get('utm_source')||'website').slice(0,100);
 const payload=new URLSearchParams();
 for(const [key,val] of Object.entries(f))payload.set(key,clean(val));
 payload.set('source',clean(source+' | '+f.purpose));
 const page=new URL(isOffline?'https://www.wavyroom.com/en/':location.pathname, location.href);
 for(const k of ['s','utm_source','utm_medium','utm_campaign','utm_content','utm_term'])if(params.has(k))page.searchParams.set(k,params.get(k).slice(0,120));
 if(market==='au')page.searchParams.set('m','au');
 payload.set('page',page.href);payload.set('submitted_at',new Date().toISOString());
 return payload;
}
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(send.disabled)return;
 const f=readLead();
 const au=market==='au';
 const locality=au?f.address.replace(/\b(NSW|VIC|ACT|SA|WA|TAS|NT|QLD)\b/ig,''):f.address.replace(/[a-z]\d[a-z]\s?\d[a-z]\d/ig,'');
 const hasCity=/[a-zA-Z\u00c0-\u024f]{2}/.test(locality);
 const digits=f.phone.replace(/\D/g,'');
 const phoneOK=au?/^(?:0|61)[23478]\d{8}$/.test(digits.replace(/^610/,'61')):/^1?\d{10}$/.test(digits);
 const zip=au?/\b\d{4}\b/:market==='ca'?/\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d\b/i:/\b\d{5}(-\d{4})?\b/;
 const rules=[
  ['address',hasCity&&zip.test(f.address),au?'Enter your suburb and four-digit Australian postcode.':market==='ca'?'Enter your city and Canadian postal code.':'Enter your city and a five-digit ZIP code.'],
  ['name',f.name.length>=2,'Enter your full name.'],
  ['email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email),'Check the email address.'],
  ['phone',phoneOK&&/^\+?[\d(). -]+$/.test(f.phone),au?'Enter an Australian mobile or landline number, starting with 0 or +61.':'Enter a US or Canadian phone number with area code.']
 ];
 for(const [name,valid,msg] of rules){if(!valid){field(name).setCustomValidity(msg);field(name).reportValidity();return}}
 if(isOffline){
   issue.textContent='Preview only. Your entries passed validation. No request was sent.';
   issue.hidden=false;
   issue.scrollIntoView({block:'nearest'});
   return;
 }
 const payload=payloadFor(f);
 issue.hidden=true;send.disabled=true;send.textContent='Sending…';
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),18000);
 const locked=all('input,select',form);
 locked.forEach(el=>el.disabled=true);
 try{
  const response=await fetch(endpoint,{method:'POST',credentials:'omit',body:payload,signal:control.signal,referrerPolicy:'no-referrer'});
  if(!response.ok|| (await response.json()).ok!==true)throw Error('No receipt');
  form.hidden=true;done.hidden=false;quote.scrollTop=0;$('.close-done').focus();track('quote_received',{selection:f.purpose});
 }catch{
  issue.textContent='We couldn’t confirm receipt. Your details are still here. Please use the email link below to contact us directly.';
  issue.hidden=false;issue.scrollIntoView({block:'nearest'});track('quote_unconfirmed');
 }finally{
  clearTimeout(timer);locked.forEach(el=>el.disabled=false);send.disabled=false;send.textContent='Request my quote';
 }
});
function onHash(){
 const h=location.hash;
 if(h==='#the-sauna'||h==='#the-room'){choose(h==='#the-sauna'?'sauna':'studio');$('#spaces').scrollIntoView()}
 if(h==='#claim'||h==='#midcta')openQuote();
 if(h==='#specs'||h==='#the-studio')$('#technology').scrollIntoView();
 if(h==='#company'||h==='#proof')$('#how').scrollIntoView();
}
quote.addEventListener('close',()=>{if(!isOffline&&['#claim','#midcta'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)});
window.addEventListener('hashchange',onHash);
if(isOffline){send.textContent='Check request';const notice=document.createElement('p');notice.className='fine';notice.textContent='Preview mode. Your details stay on this device unless you choose email.';send.before(notice)}
updateUI();
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){mountModel();io.disconnect()}
 },{rootMargin:'480px'});
 io.observe($('.art'));
 if(!reduce.matches){
  const markUsed=()=>{viewerUsed=true};
  $('.viewer').addEventListener('pointerdown',markUsed,{once:true,passive:true});
  $('.viewer').addEventListener('keydown',markUsed,{once:true});
  const firstLook=new IntersectionObserver(entries=>{
    if(!entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.25))return;
    firstLook.disconnect();
    if(viewerUsed||view!=='built'||reduce.matches)return;
    mountModel();
    model?.assemble?.();
  },{threshold:.25});
  firstLook.observe($('.art'));
  const reveal=new IntersectionObserver(entries=>{
   for(const en of entries)if(en.isIntersecting){
    en.target.animate?.([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.18,.76,.18,1)'});
    reveal.unobserve(en.target);
   }
  },{threshold:.05});
  all('.sect-head,.story-grid,.timeline,.tech-text h2,.price-row,.faq h2,.closer .wrap').forEach(el=>reveal.observe(el));
 }
}else{mountModel()}
onHash();
if(location.hash==='#spaces'&&purpose!=='studio'&&kind==='studio')showTour(gallery.studio.findIndex(c=>c[0]===purpose));
})();
