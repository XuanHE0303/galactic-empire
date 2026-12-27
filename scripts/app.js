'use strict';
const reader=$('#reader'),finder=$('#finder');
let current='',pendingClose=0,lastFocus=null,lastDetail='',noticeTimer,observer;
history.scrollRestoration='manual';
function toast(z,e){
 clearTimeout(noticeTimer);
 (reader.open?reader:document.body).append($('#toast'));$('#toast').textContent=text(z,e);$('#toast').classList.add('visible');
 noticeTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2400);
}
function showDetail(){
 const detailPath=routes()[1];
 if(!detailPath){if(reader.open)reader.close();pendingClose=0;lastFocus?.isConnected&&lastFocus.focus({preventScroll:true});lastFocus=null;lastDetail='';return}
 const [kind,id]=detailPath.split('/');
 let markup='',e=byId[id];
 if(kind==='e'&&Object.hasOwn(byId,id))markup=eventView(e);
 if(kind==='b'&&Number.isInteger(+id)&&volumes[+id])markup=bookView(+id);
 if(kind==='p'&&Object.hasOwn(bios,id)||kind==='l'&&Object.hasOwn(worlds,id))markup=entityView(kind,id);
 if(kind==='guide')markup=guide();
 if(kind==='mode')markup=guard();
 if(kind==='about')markup=about();
 if(kind==='saved')markup=favorites();
 if(kind==='term'&&Number.isInteger(+id)&&findTerm(+id)){const v=terms[+id];markup=title(nlabel(v))+originBadge('本站整理','Editorial summary')+prose(intro(v))+bookTags(v[4])}
 if(!markup)markup=title(say('这个条目暂不可见','This entry is unavailable'))+spoilerBtn();
 if(reader.contains($('#toast')))document.body.append($('#toast'));
 const restore=lastDetail===detailPath?reader.scrollTop:0;
 lastDetail=detailPath;
 if(finder.open)finder.close();
 if(!reader.open){lastFocus=document.activeElement;reader.showModal()}
 reader.innerHTML=`<div class="modalTop">${pendingClose>1?action('back',icon('left')+say('返回','Back'),'back'):icon('logo')}<div>
 ${kind==='e'&&Object.hasOwn(byId,id)&&showEvent(e)?saveIcon(e.id):''}
 ${action('cycle',lang==='en'?'EN':lang==='bi'?'中 / EN':'中文','cycle',text('切换语言','Change language'))}${action('share',icon('link'),'square',text('复制链接','Copy link'))}
 ${action('close',icon('close'),'square',text('关闭','Close'))}</div></div>
 <div class="sheet">${markup}</div>`;
 reader.scrollTop=restore;
 $('[data-do="close"]',reader).focus({preventScroll:true});
}
const saveIcon=id=>action('save:'+id,icon(saved.has(id)?'saved':'save'),'square',saved.has(id)?text('取消收藏','Remove bookmark'):text('收藏事件','Bookmark event'));
function closeReader(){
 if(pendingClose&&history.length>pendingClose){history.go(-pendingClose);return}
 history.replaceState(null,'','#'+page());render();
}
function watchTimeline(){
 const active=$('.chosen');
 if(!active)return;
 const rail=$('.eraRail');
 rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.clientWidth)/2;
 observer=new IntersectionObserver(items=>{for(const item of items){item.target.classList.toggle('inFocus',item.isIntersecting);if(item.isIntersecting)item.target.classList.add('seen')}},{rootMargin:'0px 0px -10% 0px'});
 $$('.moment').forEach(el=>observer.observe(el));
}
function render(force=false){
 if(Novel.intercept())return;
 stopTour();
 const prev=current, next=page(),same=prev===next;
 const marker=same&&force?$$('.moment').find(m=>m.getBoundingClientRect().bottom>90):null;
 const markerY=marker?.getBoundingClientRect().top;
 const key=routeKey();
 if(!same||force){
 if(finder.open)finder.close();
 stopOrbit();observer?.disconnect();
 if(!same){pendingClose=0;lastDetail='';lastFocus=null}
 current=next;
 document.documentElement.lang=lang==='en'?'en':'zh-CN';
 document.documentElement.dataset.lang=lang;
 document.documentElement.classList.toggle('still',reduced);
 document.title=lang==='en'?'Galactic Empire · A chronology':lang==='bi'?'银河帝国编年史 · Galactic Empire Chronology':'银河帝国编年史';
 const homeRoute=['home','story','era'].includes(key);
 document.body.className=homeRoute?'withHero':'inside';
 $('#header').innerHTML=header();$('#footer').innerHTML=footer();
 const build=({people:roster,books:shelf,map:mapView,lex:glossary,voyage:tour})[key];
 if(!force&&homeRoute&&$('#timeline')){
 $('#timeline').innerHTML=timeline();
 $('#stories').innerHTML=storyboard();
 $$('.hero a[href*="?"]').forEach(a=>a.href='#'+page()+'?'+a.hash.split('?')[1]);
 }
 else $('#main').innerHTML=typeof build==='function'?build():home();
 if(homeRoute){const item=$('.storyMenu .selected');if(item)item.parentNode.scrollLeft=item.offsetLeft-(item.parentNode.clientWidth-item.clientWidth)/2}
 if(key==='map')initMap();
 if(key==='voyage')startTour();
 drawSky();watchTimeline();
 if(marker&&markerY<innerHeight*.65){
 const match=document.getElementById(marker.id);
 if(match)window.scrollBy(0,match.getBoundingClientRect().top-markerY);
 else if($('#timeline'))toTimeline(true);
 }
 if(!same){
 if(key==='era')toTimeline(prev!=='home');
 else if(key==='story')toStory(prev!=='home');
 else window.scrollTo({top:0,behavior:'instant'});
 }
 syncScroll();
 }
 if(!prev&&routes()[1]){
 const original=location.hash;
 history.replaceState(null,'','#'+page());
 history.pushState({level:1},'',original);
 }
 if(!force&&routes()[1]&&routes()[1]!==lastDetail&&prev&&same&&history.state?.level==null){
 pendingClose++;
 history.replaceState({level:pendingClose},'');
 }else if(routes()[1])pendingClose=history.state?.level||0;
 showDetail();
}
function toStory(instant=false){
 const y=$('#stories').getBoundingClientRect().top+window.scrollY-$('#header').offsetHeight;
 window.scrollTo({top:y,behavior:reduced||instant?'instant':'smooth'});
}
function toTimeline(instant=false){
 const target=document.getElementById('event-'+page().split('/')[3]);
 const y=(target||$('#timeline')).getBoundingClientRect().top+window.scrollY-$('#header').offsetHeight-(target?30:0);
 window.scrollTo({top:y,behavior:reduced||instant?'instant':'smooth'});
}
function syncScroll(){
 const y=window.scrollY;
 $('#header').classList.toggle('scrolled',y>14);
 const bar=$('.historyLine');
 if(bar){
 const spot=$$('.moment').filter(m=>m.getBoundingClientRect().top<=innerHeight*.5).at(-1)||$('.moment');
 const frame=$('.eraArt');
 if(spot&&frame&&frame.dataset.active!==spot.dataset.book){
 frame.dataset.active=spot.dataset.book;
 if(!frame.querySelector('[href$="b/'+spot.dataset.book+'"]')){
 frame.innerHTML=plate(+spot.dataset.book);
 if(!reduced)frame.animate([{opacity:.2},{opacity:1}],{duration:600});
 }
 }
 const rect=bar.getBoundingClientRect();
 const p=Math.max(0,Math.min(1,(innerHeight*.55-rect.top)/rect.height));
 bar.style.setProperty('--progress',p);
 }
}
function openSearch(){
 closeMenus();
 finder.innerHTML=`<div class="findRow">${icon('search')}<input type="search" autocomplete="off" id="query" placeholder="${text('查事件、人物、星球或书名','Search events, characters, places or books')}" aria-label="${text('搜索','Search')}">${action('cancel',icon('close'),'square',text('关闭','Close'))}</div><div class="results"></div>`;
 finder.showModal();$('#query').focus();results();
}
function results(){
 const q=norm($('#query').value),el=$('.results');
 if(!q){
 el.innerHTML=sub(say('从这里出发','Try these first'))+`<div class="tags">${links('p',['seldon','daneel','calvin'])}${links('l',['trantor','terminus'])}${detail('term',7,nlabel(terms[7]),'tag')}</div>`+sub(say('阅读','Read'))+detail('guide','',say('从哪本读起？','Where to start?')+icon('right'),'result')+detail('saved','',say('已收藏事件','Saved events')+icon('right'),'result');return;
 }
 const list=[];
 function match(k,i,field,shown,where,more=''){
 const core=norm(field.join(' '));const rank=core.startsWith(q)?3:core.includes(q)?2:norm(more).includes(q)?1:0;
 if(rank)list.push([rank,detail(k,i,`<span>${shown}</span><small>${where}</small>${icon('out')}`,'result')]);
 }
 volumes.forEach((v,n)=>{if(n)match('b',n,v,nlabel(v),volume(n),'第'+n+'卷 '+volume(n)+' '+hooks[n].join(' '))});
 for(const [k,db,group] of [['p',bios,say('人物','Person')],['l',worlds,say('地点','Place')]])Object.entries(db).forEach(([id,v])=>match(k,id,v.slice(0,2),nlabel(v),group,v.slice(2).join(' ')));
 terms.forEach((v,i)=>{if(findTerm(i))match('term',i,v.slice(0,2),nlabel(v),say('百科','Glossary'),v.slice(2,4).join(' '))});
 visible(events).forEach(e=>match('e',e.id,e.title,label(e.title),volume(e.book),[...e.date,...e.source,...(e===hardinOpening&&!fullStory&&!readVolumes.has(1)?[]:e.desc),...notes[e.id],...peopleOf(e).flatMap(x=>x.slice(0,2)),...e.l.flatMap(k=>worlds[k].slice(0,2))].join(' ')));
 el.innerHTML=(join(list.sort((a,b)=>b[0]-a[0]).map(x=>x[1]))||nothing())+(!fullStory?spoilerBtn():'');
}
function closeMenus(){
 $('.dropdown').hidden=true;$('#nav').classList.remove('open');
}
function mode(val){
 temporary.clear();revealedScenes.clear();choices.clear();fullStory=val;set('read',[...readVolumes].join(','));set('spoilers',fullStory?'yes':'no');
 render(true);if(pendingClose>1)history.back();else closeReader();
}
async function share(){
 if(location.protocol==='file:'){
 toast('当前为本地预览，网站发布后即可分享链接。','Local preview. Share links will work once published.');return;
 }
 try{await navigator.clipboard.writeText(location.href);toast('链接已复制','Link copied')}
 catch{window.prompt(text('复制此链接','Copy this link'),location.href)}
}
function doAction(button){
 const [key,val]=button.dataset.do.split(':');
 switch(key){
 case 'cancel':finder.close();break;
 case 'language':$('.dropdown').hidden=!$('.dropdown').hidden;$('#nav').classList.remove('open');break;
 case 'cycle':lang={en:'bi',bi:'zh',zh:'en'}[lang];set('lang',lang);render(true);break;
 case 'lang':lang=val;set('lang',lang);render(true);break;
 case 'nav':$('#nav').classList.toggle('open');$('.dropdown').hidden=true;break;
 case 'search':openSearch();break;
 case 'close':closeReader();break;
 case 'back':history.back();break;
 case 'share':share();break;
 case 'save':if(saved.has(val))saved.delete(val);else saved.add(val);
 set('saved',[...saved].join(','));button.outerHTML=saveIcon(val);
 toast(saved.has(val)?'已收藏':'已移除',saved.has(val)?'Bookmark saved':'Bookmark removed');break;
 case 'sort':readerSort=val;$('#main').innerHTML=shelf();break;
 case 'motion':reduced=!reduced;set('motion',reduced?'off':'on');render(true);break;
 case 'top':window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});break;
 case 'guard':readVolumes.clear();mode(val==='on');break;
 case 'apply':readVolumes=new Set($$('.checks :checked').map(x=>+x.value));mode(readVolumes.size===15);break;
 case 'answer':answer(+val);break;
 case 'compare':
  $('.diagramBox').dataset.line=val;
  $$('.compareLines button').forEach(el=>el.setAttribute('aria-pressed',el===button));
  for(const layer of ['forecast','observed'])$('.sketch .'+layer).toggleAttribute('inert',val!=='all'&&val!==layer);
  break;
 case 'unseal':stepTo(+val,true);break;
 case 'source':
  if(Object.hasOwn(byId,val)){
   temporary.add(val);
   render(true);
   location.hash=url('e',val);
  }
  break;
 case 'peek':peek(val,button);break;
 case 'planet':plot(val,true);break;
 case 'chart':location.hash=url('l',val);break;
 case 'zoom':zoom(+val);break;
 case 'fit':fitMap();break;
 case 'tour':toggleTour();break;
 }
}
window.addEventListener('hashchange',()=>render());
window.addEventListener('scroll',syncScroll,{passive:true});
window.addEventListener('resize',()=>{if($('.mapArea'))fitMap();syncScroll()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]'),a=e.target.closest('a');
 if(!e.target.closest('.tools'))closeMenus();
 if(b)doAction(b);
 if(a){
 if(finder.open)finder.close();
 if(a.hash===location.hash){
 if(a.hash.startsWith('#story/')&&!routes()[1]){toStory();return}
 if(a.hash.startsWith('#era/')&&!routes()[1])toTimeline();
 if(!routes()[1]&&!a.hash.startsWith('#era/'))window.scrollTo(0,0);
 }
 }
 if(e.target===reader||e.target===finder){
 const r=e.target.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
 if(e.target===reader)closeReader();else finder.close()
 }
 }
});
reader.addEventListener('cancel',e=>{e.preventDefault();closeReader()});
document.addEventListener('keydown',e=>{
 const inText=e.target.matches('input,select,textarea');
 if(e.key==='Escape')closeMenus();
 if(!inText&&!reader.open&&!finder.open&&(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key==='k'))){e.preventDefault();openSearch()}
 if(e.key==='Enter'&&e.target.id==='query')$('.results a')?.click();
 if(!inText&&!finder.open&&['ArrowLeft','ArrowRight'].includes(e.key)){
 const d=e.key==='ArrowLeft'?-1:1;
 if(reader.open&&lastDetail.startsWith('e/')){
 const all=visible(events),id=lastDetail.split('/')[1],i=all.indexOf(byId[id]);
 if(i>=0&&all[i+d])location.hash=url('e',all[i+d].id);
 }else if(!reader.open&&routeKey()==='story'&&$('#timeline').getBoundingClientRect().top>innerHeight*.55){stepTo(whichBeat()+d)}else if(!reader.open&&routeKey()==='voyage'){stepTour(d)}else if(!reader.open&&$('#timeline')&&eras[ageNumber()+d])location.hash='era/'+(ageNumber()+d);
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='hazard')replot(e.target.value);
 if(e.target.id==='query')results();
 if(e.target.id==='personQuery'){actorQuery=e.target.value;$('#actorList').innerHTML=actorList()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='bookSelect'){personBook=+e.target.value;$('#actorList').innerHTML=actorList()}
});
Novel.init();
render();
