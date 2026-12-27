'use strict';
const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const pad=n=>String(n).padStart(2,'0');
const uniq=a=>Array.from(new Set(a));
const join=a=>a.join('');
const split=s=>s.trim().split(/\s+/);
const get=(k,d='')=>{try{return localStorage.getItem('ge.'+k)??d}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem('ge.'+k,v)}catch{}};
let lang=['zh','en','bi'].includes(get('lang'))?get('lang'):'zh';
let fullStory=get('spoilers')==='yes';
let readVolumes=new Set(get('read').split(',').map(Number).filter(n=>volumes[n]));
let saved=new Set(get('saved').split(',').filter(Boolean));
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||get('motion')==='off';
const lib=[window.robots,window.empire,window.foundation];
const merge=k=>Object.assign({},...lib.map(x=>x[k]));
const bios=merge('people'), worlds=merge('places'), hooks=merge('books');
const rows=lib.flatMap(x=>x.events);
const ordered=rows.filter(x=>x[13]!=='after1');
ordered.splice(ordered.findIndex(x=>x[1]===6),0,...rows.filter(x=>x[13]==='after1'));
const numbering={};
const events=ordered.map(([book,age,d,de,ch,che,t,te,s,se,p,l,hidden],index)=>{
 numbering[book]=(numbering[book]||0)+1;
 return {id:pad(book)+'-'+pad(numbering[book]),index,book,age,date:[d,de],source:[ch,che],title:[t,te],desc:[s,se],p:split(p),l:split(l),hidden:!!hidden};
});
const byId=Object.fromEntries(events.map(e=>[e.id,e]));
const peopleOf=e=>e.p.map(k=>bios[k]);
const temporary=new Set();
const showEvent=e=>!e.hidden||fullStory||readVolumes.has(e.book)||temporary.has(e.id);
const visible=arr=>arr.filter(showEvent);
const forBook=n=>events.filter(e=>e.book===+n);
const forEra=n=>events.filter(e=>e.age===+n);
const forItem=(type,id)=>events.filter(e=>e[type].includes(id));
const named=(dic,ids)=>join(ids.map(k=>nlabel(dic[k])));
const portraits=['calvin','baley','daneel','schwartz','seldon','dors','hardin','bayta','trevize'];
const featured=portraits.filter(k=>bios[k]);
const orderPeople=uniq([...featured,...Object.keys(bios).sort((a,b)=>forItem('p',b).length-forItem('p',a).length)]);
const text=(z,e)=>lang==='en'?e:lang==='bi'?z+' / '+e:z;
const say=(z,e,both=false)=>lang==='en'?e:(lang==='bi'||both)?z+'<span lang="en" class="translation">'+e+'</span>':z;
const label=v=>say(v[0],v[1]);
const nlabel=v=>say(v[0],v[1],true);
const intro=v=>say(v[2],v[3]);
const bookTitle=n=>say('《'+volumes[n][0]+'》',volumes[n][1],true);
const volume=n=>text('第 '+pad(n)+' 卷','Vol. '+pad(n));
const countEvents=n=>text(n+' 个事件',n===1?'1 event':n+' events');
const norm=s=>s.toLowerCase().replaceAll('奥立瓦','奥利瓦').replace(/[\s·.,，・《》’'“”\-:：]/g,'');
const safe=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 logo:'<g transform="rotate(-24 24 16)"><circle cx="24" cy="16" r="10.3" fill="currentColor"/><ellipse cx="24" cy="16" rx="23" ry="5.1" stroke-width="1.1"/><path d="M14.5 20.1Q24 22 33.5 20.1" stroke="var(--paper)" stroke-width="1.3"/><circle cx="40" cy="10" r="1.8" fill="currentColor" stroke="none"/></g>',
 search:'<circle cx="10.5" cy="10.5" r="7.1"/><path d="m16 16 5 5"/>',
 lang:'<circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4" ry="9.3"/><path d="M3 12h18"/>',
 menu:'<path d="M2 7h20M2 17h20"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 right:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
 left:'<path d="M22 12H3m7-7-7 7 7 7"/>',
 down:'<path d="M12 2v19m-7-7 7 7 7-7"/>',
 up:'<path d="M12 22V3m-7 7 7-7 7 7"/>',
 more:'<path d="m6 9 6 6 6-6"/>',
 out:'<path d="M5 19 19 5M5 5h14v14"/>',
 plus:'<path d="M4 12h16M12 4v16"/>', minus:'<path d="M4 12h16"/>',
 saved:'<path d="M5 3h14v18l-7-4-7 4z" fill="currentColor"/>',
 save:'<path d="M5 3h14v18l-7-4-7 4z"/>',
 share:'<path d="M8 10v11H3V6h8M14 3h7v7M21 3 10 14M8 21h11v-8"/>',
 link:'<path d="m9 15 6-6m-7 2-3 3a4 4 0 0 0 5.7 5.7l3-3M16 13l3-3A4 4 0 0 0 13.3 4.3l-3 3"/>',
 book:'<path d="M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 5v15"/>',
 eye:'<path d="M1 12Q12 -3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="3.5"/>',
 blind:'<path d="M3 3 21 21M6 6Q3 8 1 12q7 10 16 6M10 5q8-1 13 7l-3 4M9 9a4 4 0 0 0 6 6"/>',
 reset:'<circle cx="12" cy="12" r="7.4"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',
 star:'<path fill="currentColor" stroke="none" d="M12 0c1 10 2 11 12 12-10 1-11 2-12 12C11 14 10 13 0 12 10 11 11 10 12 0"/>',
 pause:'<path d="M8 4v16m8-16v16" stroke-width="3"/>',play:'<path fill="currentColor" d="m7 4 12 8-12 8Z"/>'
};
function icon(k){return `<svg class="ico i-${k}" viewBox="${k==='logo'?'0 0 48 32':'0 0 24 24'}" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true">${icons[k]}</svg>`}
const pages={story:['故事线','Stories'],era:['编年史','Timeline'],people:['人物','People'],map:['星图','Atlas'],books:['书库','Books'],lex:['百科','Glossary']};
const routes=()=>location.hash.slice(1).split('?');
function page(){
 const path=routes()[0]||'home';
 return /^(home|story\/[1-7]\/[1-6]|people|books|lex|map(?:\/[a-z]+)?|era\/[1-8](?:\/at\/\d\d-\d\d)?|voyage\/(?:[1-9]|1[0-5]))$/.test(path)?path:'home';
}
const routeKey=()=>page().split('/')[0];
const ageNumber=()=>routeKey()==='era'&&eras[+page().split('/')[1]]?+page().split('/')[1]:1;
const url=(kind,id='')=>'#'+page()+'?'+kind+(id!==''?'/'+id:'');
const anchor=(href,body,cls='')=>`<a href="${href}" class="${cls}">${body}</a>`;
const detail=(kind,id,body,cls='')=>anchor(url(kind,id),body,cls);
const action=(what,body,cls='',alt='')=>`<button data-do="${what}" class="${cls}"${alt?' aria-label="'+safe(alt)+'" title="'+safe(alt)+'"':''}>${body}</button>`;
const art=(b,cls='',lazy=true)=>`<img class="scene ${cls}" src="art/b${b}.webp" width="1024" height="500" alt="" ${lazy?'loading="lazy"':''}>`;
const linked=(k,id,cls='tag')=>detail(k,id,nlabel((k==='p'?bios:worlds)[id]),cls);
const links=(k,ids,cls='tag')=>join(ids.map(id=>linked(k,id,cls)));
const strip=(a,b)=>`<div class="strip"><span>${a}</span>${b||''}</div>`;
const spoilerTitle=()=>fullStory?text('完整剧情','Full story'):temporary.size?text('部分展开','Some spoilers'):readVolumes.size?text('按进度','By volume'):text('防剧透','Spoiler guard');
const spoilerBtn=()=>detail('mode','',icon(fullStory?'eye':'blind')+spoilerTitle()+' '+icon('more'),'mode');
const entryLink=e=>detail('e',e.id,`<time>${label(e.date)}</time><strong>${label(e.title)}</strong><small>${bookTitle(e.book)}</small>${icon('right')}`,'entry');
function eventList(list){
 return `<div class="entries">${withGaps(list,entryLink)}</div>`;
}
function guardNote(n){
 return detail('mode','',icon('blind')+say('已隐藏 '+n+' 个含剧透的事件，调整阅读范围','Change reading settings to see '+n+' more '+(n===1?'event':'events'))+icon('right'),'notice');
}
function artName(title,meta,body=''){
 return `<div class="sectionTitle"><div><p class="tiny">${meta}</p><h1>${title}</h1></div>${body}</div>`;
}
function findTerm(i){return terms[i]&&(!terms[i][5]||fullStory||terms[i][4].every(n=>readVolumes.has(n)))}
function bookTags(ids){return '<div class="tags">'+join(ids.map(n=>detail('b',n,bookTitle(n),'tag')))+'</div>'}
function cleanBio(k){return bios[k]&&forItem('p',k).length}

// The book changes narrators partway through. Give the second era its own non-revealing introduction.
const hardinOpening=forEra(6)[0];
hardinOpening.hidden=false;
function synopsis(e){
 if(e===hardinOpening&&!fullStory&&!readVolumes.has(1))return say('端点星上没有可用的金属矿。邻国的使节来了，理事会相信皇帝的特许状能保住学者们的家园，市长哈定却把注意力放在来客的一句反问上。','Terminus has no metal deposits. When a neighboring kingdom sends an envoy, the Board trusts the imperial charter to protect the scholars. Mayor Hardin pays more attention to a question the envoy asks.');
 return label(e.desc);
}
function bookFor(id){return volumes[id]&&Number(id)}
function nameList(items){return join(items.map((a,i)=>'<span>'+nlabel(a)+'</span>'))}

