const $=s=>document.querySelector(s), icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const families=['Floral','Woody','Fresh','Amber','Gourmand','Spicy'];
const brands=[...new Set(perfumes.map(p=>p.brand))].sort();
const find=id=>perfumes.find(p=>p.id===Number(id));
const currency=n=>'AED '+n.toFixed(2), src=p=>'products/'+p.id+'.webp';
let choiceMode='';
try{choiceMode=document.cookie.match(/(?:^|; )hp_choice=(remember|essential)(?:;|$)/)?.[1]||''}catch{}
$('#consent').hidden=!!choiceMode;
const read=key=>{if(choiceMode!=='remember')return [];try{return JSON.parse(localStorage.getItem('hp-'+key)||'[]').filter(id=>find(id))}catch{return []}};
let wishlist=read('wishlist'),bag=read('bag'),limit=8,slide=0,timer;
const audience=$('#audience'),brand=$('#brand'),family=$('#family'),sort=$('#sort'),modal=$('dialog'),body=$('#body');
const changes=[audience,brand,family,sort];
for(const name of brands)brand.add(new Option(name,name));
for(const name of families)family.add(new Option(name,name));
$('#scents').innerHTML=families.map(f=>`<button class="tile" data-shop="${f}"><img src="assets/${f.toLowerCase()}.webp" alt=""><span>${f}</span></button>`).join('');
function counts(){
 $('#wcount').textContent=wishlist.length||'';$('#bcount').textContent=bag.length||'';
 document.querySelectorAll('[data-save]').forEach(el=>el.setAttribute('aria-pressed',wishlist.includes(+el.dataset.save)));
 if(choiceMode!=='remember')return;
 try{localStorage.setItem('hp-wishlist',JSON.stringify(wishlist));localStorage.setItem('hp-bag',JSON.stringify(bag))}catch{}
}
function saveBtn(p){return `<button class="save" data-save="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${wishlist.includes(p.id)}">${icon('heart')}</button>`}
function render(){
 let list=perfumes.filter(p=>(!audience.value||p.gender===audience.value)&&(!brand.value||p.brand===brand.value)&&(!family.value||p.family.includes(family.value)));
 if(sort.value)list.sort((a,b)=>sort.value==='name'?a.name.localeCompare(b.name):(a.price-b.price)*(sort.value==='high'?-1:1));
 $('#summary').innerHTML=list.length+' perfume'+(list.length===1?'':'s')+(changes.some(el=>el.value)?'<button class="line" data-shop="">Reset filters</button>':'');
 $('#products').innerHTML=list.slice(0,limit).map(p=>`<article class="product"><button data-product="${p.id}"><span class="photo"><img src="${src(p)}" loading="lazy" alt=""></span><span class="brand">${p.brand}</span><h3>${p.name}</h3><span class="meta">${p.type} · ${p.ml} ml</span><span class="price">${currency(p.price)}</span></button>${saveBtn(p)}</article>`).join('')||'<p>No matches for these filters. Try another brand or scent family.</p>';
 $('#more').hidden=list.length<=limit;
}
function shop(filter){
 modal.close();changes.forEach(el=>el.value='');
 if(families.includes(filter))family.value=filter;else if(brands.includes(filter))brand.value=filter;else audience.value=filter;
 limit=8;render();$('#catalogue').scrollIntoView();
}
changes.forEach(el=>el.onchange=()=>{limit=8;render()});
$('#more').onclick=()=>{limit+=8;render()};
render();counts();
const hero=$('.hero'), frames=[...hero.querySelectorAll('.frame')], dots=[...hero.querySelectorAll('[data-slide]')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const wrap=i=>(i%frames.length+frames.length)%frames.length;
let autoTimer,drag=null,busy=false,queued=null;
function place(frame,x){
 frame.style.transform='translate3d('+x+'%,0,0)';
}
function positionSlides(offset=0){
 frames.forEach((frame,i)=>{
  const pos=i===slide?0:i===wrap(slide-1)?-1:i===wrap(slide+1)?1:null;
  frame.style.visibility=pos===null?'hidden':'visible';
  if(pos!==null)place(frame,pos*100+offset);
  frame.inert=pos!==0;
  frame.setAttribute('aria-hidden',String(pos!==0));
 });
 dots.forEach((el,i)=>el.setAttribute('aria-current',String(i===slide)));
}
function schedule(){
 clearTimeout(autoTimer);
 hero.classList.remove('progressing');
 if(reduced.matches||busy||drag||document.hidden||modal.open||hero.querySelector(':focus-visible'))return;
 void hero.offsetWidth;
 hero.classList.add('progressing');
 autoTimer=setTimeout(()=>rotate(slide+1),4200);
}
function rotate(i,offset=0){
 if(drag)return;
 if(busy){queued=i;return}
 const next=wrap(i),distance=wrap(next-slide);
 const dir=distance===0?0:distance<=frames.length/2?1:-1;
 busy=true;clearTimeout(autoTimer);hero.classList.remove('progressing');
 const finish=()=>{
  slide=next;
  positionSlides();
  busy=false;
  if(queued!==null){const target=queued;queued=null;rotate(target)}
  else schedule();
 };
 if(reduced.matches||(!offset&&!dir)){finish();return}
 const previous=frames[slide],incoming=frames[next];
 const moved=dir?[previous,incoming]:[previous,frames[wrap(slide-Math.sign(offset))]];
 frames.forEach(frame=>{frame.style.visibility=moved.includes(frame)?'visible':'hidden'});
 const animations=moved.map((frame,k)=>{
  const dest=dir?(k?0:-dir*100):(k?-Math.sign(offset)*100:0);
  const initial=dir?(k?dir*100:0)+offset:dest+offset;
  place(frame,dest);
  return frame.animate([{transform:'translate3d('+initial+'%,0,0)'},{transform:'translate3d('+dest+'%,0,0)'}],{duration:dir?650:250,easing:'cubic-bezier(.22,.7,.21,1)'});
 });
 Promise.allSettled(animations.map(a=>a.finished)).then(finish);
}
hero.addEventListener('pointerdown',e=>{
 if(busy||drag||!e.isPrimary||e.button!==0||e.target.closest('button,a'))return;
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,delta:0};
 hero.setPointerCapture(e.pointerId);hero.classList.add('dragging');schedule();
});
hero.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x;
 if(!drag.delta&&Math.abs(dx)<Math.max(4,Math.abs(e.clientY-drag.y)))return;
 drag.delta=Math.max(-100,Math.min(100,100*dx/hero.clientWidth));
 positionSlides(drag.delta);
});
function release(e){
 if(!drag||drag.id!==e.pointerId)return;
 const delta=drag.delta;
 drag=null;hero.classList.remove('dragging');
 const move=e.type==='pointerup'&&Math.abs(delta)>=Math.min(12,5200/hero.clientWidth);
 rotate(slide-(move?Math.sign(delta):0),delta);
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])hero.addEventListener(event,release);
hero.addEventListener('focusin',schedule);
hero.addEventListener('focusout',()=>setTimeout(schedule,0));
hero.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();
  const direction=e.key==='ArrowLeft'?-1:1;
  hero.querySelector(direction===1?'[data-do=next]':'[data-do=prev]').focus();
  rotate(slide+direction);
 }
});
document.addEventListener('visibilitychange',schedule);
modal.addEventListener('close',schedule);
reduced.addEventListener('change',schedule);
positionSlides();schedule();
const stack=[];
function panel(title,content){
 if(!modal.open){stack.length=0;modal.showModal();schedule()}else stack.push({title:$('#title').textContent,nodes:Array.from(body.childNodes),scroll:modal.scrollTop});
 $('#title').textContent=title;body.innerHTML=content;$('#back').hidden=!stack.length;modal.scrollTop=0;
 $('.head [data-do=close]').focus({preventScroll:true});
}
$('#back').onclick=()=>{
 const prev=stack.pop();if(!prev)return;
 body.replaceChildren(...prev.nodes);$('#title').textContent=prev.title;$('#back').hidden=!stack.length;
 if(prev.title==='Wishlist')saved('wishlist');if(prev.title==='Enquiry bag')saved('bag');
 counts();modal.scrollTop=prev.scroll;
};
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()};
const row=(p,remove='')=>`<div class="row"><button data-product="${p.id}"><img src="${src(p)}" alt=""><span>${p.brand} · ${p.name}<small>${p.ml} ml · ${currency(p.price)}</small></span></button>${remove?`<button class="remove" aria-label="Remove ${p.name}" data-${remove}="${p.id}">${icon('close')}</button>`:''}</div>`;
const choice=(label,attr,value)=>`<button class="choice" data-${attr}="${value}">${label}${icon('chev')}</button>`;
const hint='<p class="note">Prices are indicative. Please confirm availability and pricing with the shop.</p>';
function product(p){
 panel('Perfume details',`<div class="detail"><img src="${src(p)}" alt="${p.brand} ${p.name}"></div>
 <div class="between"><span class="brand">${p.brand}</span>${saveBtn(p)}</div><h3>${p.name}</h3>
 <div class="sub">${p.type} · ${p.ml} ml · ${p.gender}</div>
 <span class="price">${currency(p.price)} <small><a class="line" target="_blank" rel="noopener" href="${p.source}">Reference price</a></small></span>
 <p class="note">Ask Hasoneh for the current price and availability.</p>
 ${fragrance(p)}
 <button class="btn" data-add="${p.id}">${icon('bag')}${bag.includes(p.id)?'View enquiry bag':'Add to enquiry bag'}</button>
 <button class="btn outline" data-inquire="${p.id}">Enquire about this perfume</button>`);
}
function saved(type){
 const isBag=type==='bag',list=isBag?bag:wishlist;
 body.innerHTML=list.length?list.map(id=>row(find(id),isBag?'remove':'save')).join('')+hint+
 (isBag?'<button class="btn" data-do="contact">Prepare enquiry</button>':'<button class="btn" data-do="addall">Add all to enquiry bag</button>'):
 `<h3>${isBag?'Your enquiry bag is empty':'Your wishlist is empty'}</h3><p>${isBag?'Add perfumes to ask the store about several scents at once.':'Tap the heart on any perfume to keep it here.'}</p><button class="btn" data-shop="">Explore perfumes</button>`;
}
function contact(list){
 panel('Enquire with Hasoneh',`<p>Call the Deira store or open a draft in your messaging app. You can edit the message before sending.</p><a class="btn" href="tel:+971553315783">Call +971 55 331 5783</a><br><br>
 <label for="message">Your message</label><textarea id="message"></textarea><a class="btn outline" id="sms">Open SMS draft</a><button class="line" data-do="copy">Copy message</button><p class="note">No order is placed. SMS requires a compatible messaging app.</p>`);
 const msg=$('#message');msg.value='Hello Hasoneh Perfumes, could you please confirm the price and availability of '+(list.length?list.map(p=>p.brand+' '+p.name+' ('+p.ml+' ml)').join(', '):'a perfume I’m looking for')+'?';
 msg.oninput=()=>$('#sms').href='sms:+971553315783'+(/iPhone|iPad/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(msg.value);msg.oninput();
}
function search(){
 panel('Search perfumes','<input type="search" placeholder="Perfume, brand or note" aria-label="Perfume, brand or note"><div id="matches"></div>');
 const input=$('dialog input');input.focus();
 const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 input.oninput=()=>{
 const q=normalize(input.value);
 const list=perfumes.filter(p=>normalize([p.brand,p.name,p.family,p.notes,profiles[p.id].top,profiles[p.id].heart,profiles[p.id].base].join(' ')).includes(q));
 $('#matches').innerHTML=(q?'':'<p>Featured perfumes</p>')+(list.length?list.slice(0,q?list.length:5).map(p=>row(p)).join('')+hint:'<p>No matching perfumes. Try another name or ask the store.</p><button class="btn" data-do="contact">Enquire with Hasoneh</button>');
 };input.oninput();
}
function quiz(answers=[]){
 const questions=[['Who are you shopping for?',['Women','Men','Unisex','Any']],['Which scent appeals most?',families],['What would you like to spend?',['Under AED 150','AED 150 to 400','Over AED 400','Any budget']]];
 const step=answers.length;
 if(step<3){
 const [question,options]=questions[step];
 panel('Scent finder',`<span class="brand">Question ${step+1} of 3</span><h3>${question}</h3>`+options.map(x=>choice(x,'answer',x)).join(''));
 body.querySelectorAll('[data-answer]').forEach(el=>el.onclick=()=>quiz([...answers,el.dataset.answer]));
 }else{
 const [who,scent,budget]=answers;
 const inBudget=p=>budget==='Any budget'||(budget[0]==='U'?p.price<150:budget[0]==='O'?p.price>400:p.price>=150&&p.price<=400);
 let matches=perfumes.filter(p=>(who==='Any'||who===p.gender)&&inBudget(p));
 const exact=matches.filter(p=>p.family.includes(scent));
 if(exact.length)matches=exact;
 panel('Your scent matches',`<p>${answers.join(' · ')}</p>`+(exact.length?'':matches.length?'<p>No exact scent match. These alternatives fit your category and budget.</p>':'<p>No match in this price range. Try a different budget.</p>')+matches.slice(0,4).map(p=>row(p)).join('')+hint+'<button class="line" data-do="restart">Start again</button>');
 }
}
function preferences(){
 panel('Cookie settings',`<p>We use a first-party cookie to remember your selection for 180 days. This site uses no advertising or analytics cookies.</p>
 <p>Accept to keep your wishlist and enquiry bag on this device between visits. Decline to remove saved lists and keep your selections only until you leave or refresh this page.</p>
 <p>Current choice · ${choiceMode==='remember'?'Accept':choiceMode==='essential'?'Decline':'No choice yet'}</p>
 <button class="btn" data-choice="remember">Accept</button>
 <button class="btn outline" data-choice="essential">Decline</button>
 <a class="line" href="#privacy" data-do="privacy">Privacy policy</a>`);
}
function chooseMode(mode){
 choiceMode=mode;
 try{document.cookie='hp_choice='+mode+'; Max-Age=15552000; Path=/; SameSite=Lax; Secure'}catch{}
 if(mode==='essential'){
  try{localStorage.removeItem('hp-wishlist');localStorage.removeItem('hp-bag')}catch{}
 }
 counts();$('#consent').hidden=true;modal.close();
}
function privacy(){
 panel('Privacy policy',`<div class="policy">
 <p class="note">Hasoneh Perfumes · 14 December 2026</p>
 <h3>Browsing the catalogue</h3>
 <p>Searches, filters and scent finder answers run in your browser. We do not send them to an analytics or advertising service. Our hosting provider, <a class="line" href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener">Vercel</a>, may process your IP address and request details to deliver and protect the website.</p>
 <h3>Cookies and device storage</h3>
 <p>The hp_choice cookie records your storage preference for 180 days. If you allow storage, we save perfume IDs in your browser under hp-wishlist and hp-bag until you remove them, clear your browser data or choose Decline. Without permission, your lists last for this page visit.</p>
 <button data-do="cookies" class="line">Manage cookie settings</button>
 <h3>Enquiries</h3>
 <p>Preparing a message creates a draft on your device. If you send it or call, the shop may receive your phone number, the message and any details you share to respond to your enquiry. Your phone or messaging provider handles transmission. This website does not take payments or collect card details.</p>
 <h3>External links</h3>
 <p>Maps, product references and fragrance sources open on other websites. Their own privacy practices apply when you follow those links.</p>
 <h3>Contact us</h3>
 <p>For privacy questions or to request access, correction or deletion of your enquiry details, call <a href="tel:+971553315783" class="line">+971 55 331 5783</a> or visit Hasoneh Perfumes, Sikkat Al Khail Road, Al Buteen, Deira, Dubai.</p></div>`);
}
function guarantee(){
 panel('Our authenticity guarantee',`<p>Hasoneh Perfumes guarantees that every perfume we sell is genuine.</p>
 <p>If you have a question about a bottle, please call us or visit our Deira shop. For a purchase you’ve already made, please have the bottle, packaging and receipt handy.</p>
 <p class="note">Catalogue listings and prices are references. Please confirm availability and the selling price with our store.</p>
 <a class="btn" href="tel:+971553315783">Call the shop</a><a class="btn outline" href="#visit">Visit us</a>`);
}
function fragrance(p){
 const f=profiles[p.id],source=p.brand==='Amazing Creation'?'Amazing Creation':'Fragrantica';
 const extra={4:['Parfumo','https://www.parfumo.com/Perfumes/Armaf/club-de-nuit-urban-man-elixir'],5:['Scentsation','https://scentsation.app/fragrances/asdaaf/ameerat-al-arab'],20:['Viktor&Rolf','https://www.viktor-rolf.com/en-gb/pages/spicebomb-perfume']}[p.id];
 return `<section class="fragrance">
 <h4>${p.family.join(' · ')}</h4><p>${f.copy}</p>
 <div class="trail">Sillage <span>${f.trail}</span></div>
 <small>Sillage is the scent trail you leave behind. These impressions vary with skin and application.</small>
 <h4>Fragrance pyramid</h4>
 <dl>${[['Top',f.top],['Heart',f.heart],['Base',f.base]].map(([label,list])=>`<div><dt>${label}</dt><dd>${list}</dd></div>`).join('')}</dl>
 <small>Profile references · <a class="line" href="${f.url}" target="_blank" rel="noopener">${source}</a>${extra?` · <a class="line" href="${extra[1]}" target="_blank" rel="noopener">${extra[0]}</a>`:''}</small></section>`;
}
const actions={
 cookies:preferences,privacy,authenticity:guarantee,
 close:()=>modal.close(),prev:()=>rotate(slide-1),next:()=>rotate(slide+1),search,
 wishlist:()=>{panel('Wishlist','');saved('wishlist')},bag:()=>{panel('Enquiry bag','');saved('bag')},
 brands:()=>panel('Browse brands',brands.map(b=>choice(b,'shop',b)).join('')),
 menu:()=>panel('Menu',$('nav').innerHTML.replace('class="gold"','')+'<a href="#about">About us</a><a href="#visit">Visit store</a>'),
 quiz:()=>quiz(),restart:()=>{modal.close();quiz()},
 addall:()=>{bag=[...new Set([...bag,...wishlist])];counts();actions.bag()},
 contact:()=>contact(bag.map(find)),
 copy:async()=>{const m=$('#message');try{await navigator.clipboard.writeText(m.value);$('[data-do=copy]').textContent='Message copied'}catch{m.select();$('[data-do=copy]').textContent='Select Copy on your device'}}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if(d.do==='privacy')e.preventDefault();
 else if(b.matches('dialog a[href^="#"]'))modal.close();
 if('choice'in d)chooseMode(d.choice);
 else if('do'in d)actions[d.do]();
 else if('shop'in d)shop(d.shop);
 else if('slide'in d)rotate(+d.slide);
 else if('product'in d)product(find(d.product));
 else if('save'in d){
 const id=+d.save,adding=!wishlist.includes(id);
 wishlist=adding?[...wishlist,id]:wishlist.filter(i=>i!==id);counts();
 if(modal.open&&$('#title').textContent==='Wishlist')saved('wishlist');
 if(!modal.open){clearTimeout(timer);$('#toast').textContent=adding?'Saved to wishlist':'Removed from wishlist';timer=setTimeout(()=>$('#toast').textContent='',1700)}
 }
 else if('add'in d){if(!bag.includes(+d.add))bag.push(+d.add);counts();actions.bag()}
 else if('remove'in d){bag=bag.filter(id=>id!==+d.remove);counts();saved('bag')}
 else if('inquire'in d)contact([find(d.inquire)]);
});
