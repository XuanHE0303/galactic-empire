'use strict';
const Novel=(()=>{
 let library=null,state='loading',dialog,body,drawer,book,unit,spot=0;
 let inspect='',tab='',query='',scope='volume',frame,notice,aligned=null;
 const attr=s=>safe(String(s)), has=(o,k)=>Object.hasOwn(o,k);
 const t=(z,e)=>text(z,e), l=(z,e)=>'<span>'+say(z,e)+'</span>';
 const own=(key,base)=>{try{return JSON.parse(get('novel.'+key))??base}catch{return base}};
 const put=(key,v)=>set('novel.'+key,JSON.stringify(v));
 const pref=Object.assign({size:20,space:2,theme:'paper',font:'song',width:700},own('style',{}));
 const marks=own('marks',{}),resume=own('resume',{});
 const available=()=>!!library;
 const currentBook=n=>library?.[n];
 const first=n=>currentBook(n)?.start||0;
 const known=n=>currentBook(n)&&Number.isInteger(resume[n])&&!!currentBook(n).rows[resume[n]];
 const position=n=>known(n)?resume[n]:first(n);
 const progress=(b,i)=>i>=b.end-1?100:Math.min(99,Math.floor(100*b.rows[i].chars/b.chars));
 const chName=(b,i)=>b.toc[b.rows[i].c].title;
 const nav=(n,cmd,html,cls='')=>anchor('#read/'+n+(cmd?'/'+cmd:''),html,'novelLink '+cls);
 const btn=(cmd,content,cls='',name='')=>`<button type="button" class="${cls}" data-n="${attr(cmd)}"${name?' aria-label="'+attr(name)+'" title="'+attr(name)+'"':''}>${content}</button>`;
 const tool=(cmd,ico,z,en)=>btn(cmd,icon(ico),'nbIcon',t(z,en));
 function enter(n,large=false){
  const started=known(n), loaded=available();
  return `<div class="bookActions" data-read-group="${n}" data-large="${+large}">${nav(n,'',icon('book')+l(started?'继续阅读':'阅读原文',started?'Continue':'Read in Chinese')+(started?' <small>'+progress(currentBook(n),resume[n])+'%</small>':''),'readBtn')}
   ${nav(n,'toc',l('目录','Contents')+icon('more'),'readContents')}
   ${large?'<p>'+say('中文原书 · 叶李华译'+(loaded?' · 仅在本机阅读':''),'Chinese edition · Translated by Ye Lihua'+(loaded?' · Local to this device':''))+'</p>':''}</div>`;
 }
 function origin(e){
  if(!geEdition.links[e.id])return '';
  return nav(e.book,e.id,icon('book')+l('读这段原文','Read passage in Chinese')+icon('right'),'readPassage')+(!fullStory&&!readVolumes.has(e.book)?'<small class="wholeNotice">'+say('原书会显示完整章节，可能含剧透。','Full chapters may contain spoilers.')+'</small>':'');
 }
 function shelfInfo(){
  const n=+resume.last, last=known(n), local=state==='desktop';
  let display=state==='loading'?say('正在检查本机藏书…','Checking your local library…'):
    available()?say('十五卷中文全文','All 15 volumes in Chinese'):say('导入你的十五卷合集','Import the 15-volume edition');
  const title=last?nav(n,'',icon('book')+'<span>'+say('上次读到','Last read')+'　'+bookTitle(n)+' · '+attr(chName(currentBook(n),resume[n]))+'</span>'+icon('right'),'resumeBook'):'';
  const info=available()?(state==='session'?say('当前窗口有效','This window only'):say('仅在本机阅读','Stored on this device')):say('书籍仅在浏览器内读取','Books stay in this browser');
  return `<div class="shelfStatus"><div><div class="shelfHint">${icon('book')}<span>${display}</span><i></i><span>${info}</span></div>${title}</div>
  <div class="localTools">${available()?nav(last?n:1,'search',icon('search')+l('全文检索','Search all books'),'allSearch'):''}
  ${local||state==='loading'?'':nav(last?n:1,'manage',l(available()?'管理藏书':'选择 EPUB',available()?'Manage':'Choose EPUB'),'manageEdition')}</div></div>`;
 }
 function refresh(){
  const bar=$('.shelfStatus');if(bar)bar.outerHTML=shelfInfo();
  for(const el of $$('[data-read-group]'))el.outerHTML=enter(+el.dataset.readGroup,!!+el.dataset.large);
 }
 function inform(z,en){
  const line=$('.nbNotice',dialog);if(!line)return;
  clearTimeout(notice);line.textContent=t(z,en);line.hidden=false;
  notice=setTimeout(()=>line.hidden=true,2200);
 }
 function style(){
  dialog.dataset.theme=pref.theme;dialog.dataset.font=pref.font;
  dialog.style.setProperty('--nSize',pref.size+'px');
  dialog.style.setProperty('--nSpace',pref.space);
  dialog.style.setProperty('--nMeasure',pref.width+'px');
 }
 function status(msg,error=false){
  const line=$('#nbStatus');if(line){line.textContent=msg;line.classList.toggle('problem',error)}
 }
 function manage(msg=''){
  book=null;unit=null;tab='';
  dialog.innerHTML=`<div class="nbSetup">
   <div class="setupArt">${art(1,'',false)}</div>
   <div class="setupIn"><div>${btn('leave',icon('left')+l('返回','Back'),'nbBack')}${icon('logo')}</div>
   <h2>${say(available()?'管理本机藏书':'在这里读完十五卷',available()?'Manage local books':'Read the fifteen volumes here')}</h2>
   <p>${say('请选择与本网站对应的叶李华译《银河帝国》1–15 卷中文合集 EPUB。电子书仅在本机解析，保存在这个浏览器中，不会上传。','Choose the matching 15-volume Chinese EPUB translated by Ye Lihua. It is processed and stored in this browser, with no upload.')}</p>
   <p>${say('阅读界面跟随网站语言，正文保留书中中文。清除浏览器数据后需重新导入。','Reader controls follow the site language. The source text stays in Chinese. Clearing browser data removes the imported copy.')}</p>
   <div class="nbSetupRow"><input id="nbFile" type="file" hidden accept=".epub,application/epub+zip">
   ${available()?btn('open',l('返回阅读','Read now'),'nbPrimary'):btn('choose',icon('book')+l('选择 EPUB','Choose EPUB'),'nbPrimary')}
   ${available()&&state!=='desktop'?btn('forget',l('移除本机副本','Remove local copy'),'nbText'):''}</div>
   <p id="nbStatus" role="status">${attr(msg)}</p></div></div>`;
 }
 async function importing(file){
  if(!file)return;
  const choose=$('[data-n="choose"]');if(choose)choose.disabled=true;
  try{
   const parts=await Edition.extract(file,p=>status(t('正在整理章节','Indexing chapters')+' · '+p+'%'));
   const next=Edition.index(parts);
   try{await Edition.store('put',parts);state='import'}catch{state='session'}
   library=next;refresh();
   if(dialog.open){
    if(route()?.[2]==='manage')history.replaceState(history.state,'','#read/'+route()[1]);
    openHash();if(state==='session')inform('当前浏览器无法保存藏书，关闭网页后需重新导入。','Session only. Import again when you reopen the site.')}
  }catch(err){
   if(choose)choose.disabled=false;
   status(t('导入未完成。请使用本套 15 卷合集的 EPUB 和支持解压的新版浏览器。','Import failed. Use the matching 15-volume EPUB in a modern browser with decompression support.'),true);
  }
 }
 function record(){
  if(!book||inspect||!book.rows[spot])return;
  resume[book.n]=spot;resume.last=book.n;put('resume',resume);
 }
 function where(){
  const rows=body?.querySelectorAll('[data-line]');if(!rows?.length)return spot;
  if(aligned&&Math.abs(aligned.y-body.scrollTop)<1)return aligned.i;
  aligned=null;
  if(body.scrollTop<2)return unit.start;
  if(body.scrollHeight-body.clientHeight-body.scrollTop<3)return unit.end-1;
  const y=body.getBoundingClientRect().top+24;let lo=0,hi=rows.length-1;
  while(lo<hi){
   const m=(lo+hi)>>1;
   if(rows[m].getBoundingClientRect().bottom<y)lo=m+1;else hi=m;
  }
  return +rows[lo].dataset.line;
 }
 const bookmarked=()=>marks[book.n]?.includes(spot);
 function sync(){
  const p=progress(book,spot),v=$('#nbSlider');
  if(!v)return;
  v.value=spot>=book.end-1?book.chars:book.rows[spot].chars;v.style.setProperty('--read',100*v.value/book.chars+'%');$('#nbPercent').textContent=p+'%';
  const b=$('[data-n="mark"]',dialog),yes=!!bookmarked();
  if(b.getAttribute('aria-pressed')!==String(yes)){
   b.setAttribute('aria-pressed',yes);
   b.innerHTML=icon(yes?'saved':'save');
   b.title=t(yes?'移除本段书签':'标记当前段落',yes?'Remove bookmark':'Bookmark current paragraph');
   b.setAttribute('aria-label',b.title);
  }
 }
 function seek(chars){
  if(chars<=0)return book.start;
  if(chars>=book.chars)return book.end-1;
  let lo=book.start,hi=book.end-1;
  while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(book.rows[mid].chars>chars)hi=mid-1;else lo=mid}
  return lo;
 }
 function scrolled(){
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   if(!dialog.open||!book||!body?.isConnected)return;
   const i=where();
   if(spot!==i){spot=i;record();sync()}
  });
 }
 function layout(){
  const n=book.n;
  dialog.innerHTML=`<div class="nbPage">
   <header class="nbHeader"><div>${btn('leave',icon('left')+l('返回','Back'),'nbBack')}<i></i>
    ${btn('toc',icon('menu')+l('目录','Contents'),'nbToc',t('目录','Contents'))}</div>
    <button class="nbTitle" data-n="toc"><span>${volume(n)}　${attr(volumes[n][lang==='en'?1:0])}</span><small id="nbChapter" lang="zh-CN"></small></button>
    <div>${tool('search','search','搜索原文','Search text')}${tool('mark','save','书签','Bookmark')}${btn('style','Aa','nbIcon nbAa',t('阅读设置','Typography'))}</div>
   </header>
   <div class="nbScroll" tabindex="0"><article id="nbArticle" lang="zh-CN"></article></div>
   <footer class="nbFooter">
    ${btn('prev',icon('left')+l('上一章','Previous'),'nbStep')}
    <div class="nbMeter"><input type="range" min="0" id="nbSlider" aria-label="${attr(t('全卷阅读进度','Reading progress'))}">
    <button id="nbPercent" data-n="toc"></button><output id="nbPreview" hidden></output></div>
    ${btn('next',l('下一章','Next')+icon('right'),'nbStep')}
   </footer>
   <div class="nbShade" data-n="dismiss" hidden></div><aside id="nbDrawer" hidden></aside>
   <div class="nbNotice" role="status" hidden></div>
   </div>`;
  body=$('.nbScroll',dialog);drawer=$('#nbDrawer');
  body.addEventListener('scroll',scrolled,{passive:true});
  $('#nbSlider').max=book.chars;
 }
 function align(i,context=false){
  const el=$('[data-line="'+i+'"]',body);if(!el)return;
  body.scrollTop=i===unit.start&&!context?0:Math.max(0,el.getBoundingClientRect().top-body.getBoundingClientRect().top+body.scrollTop-(context?Math.min(140,body.clientHeight*.19):12));
  aligned={i,y:body.scrollTop};
 }
 function chapter(i,highlight=false){
  dismiss();
  if(!book.rows[i])i=book.start;
  spot=i;const n=book.n,c=book.rows[i].c;
  unit=book.toc[c];
  $('#nbChapter').textContent=unit.title;
  const prev=$('[data-n="prev"]',dialog), next=$('[data-n="next"]',dialog);
  prev.disabled=!c;next.disabled=c===book.toc.length-1;
  prev.title=book.toc[c-1]?.title||'';next.title=book.toc[c+1]?.title||'';
  const rows=book.rows.slice(unit.start,unit.end);
  const start=unit.start===book.start, h=rows[0].type==='h';
  const lines=join(rows.map((r,j)=>{
   const id=unit.start+j,heading=r.type==='h';
   const tag=heading?(j?'h3':'h2'):'p';
   const cls=(heading?(j?'sectionMark':'chapterMark'):r.type)+(i===id&&highlight?' nbFocus':'')+(marks[n]?.includes(id)?' nbMarked':'');
   return `<${tag} data-line="${id}" class="${cls}">${attr(r.raw)}</${tag}>`;
  }));
  const lead=start?`<div class="nbFront">${art(n,'',false)}<small class="nbArtCredit">${t('本站插图','Site illustration')}</small><div><span>${volume(n)}</span><h1>${attr(volumes[n][0])}</h1><small>${attr(volumes[n][1])}</small></div></div>`:'';
  const heading=!h?' <h2 class="chapterMark">'+attr(unit.title)+'</h2>':'';
  const after=book.toc[c+1];
  $('#nbArticle').innerHTML=`${lead}<div class="nbEyebrow">${icon('book')}${l('中文原书　·　叶李华译','Chinese text · Translated by Ye Lihua')}</div>${heading}
   <div class="nbText">${lines}</div>
   <div class="nbEnd">${icon('star')}${after?btn('next',l(after.group?'卷末资料':'下一章',after.group?'End matter':'Next chapter')+'<strong>'+attr(after.title)+'</strong>'+icon('right'),'nbNext'):btn('library',l('回到书库','Back to library')+icon('right'),'nbNext')}</div>`;
  const existing=$('.nbInspect',dialog);if(existing)existing.remove();
  if(inspect){
   const tag=document.createElement('div');tag.className='nbInspect';
   tag.innerHTML=`<span>${say('查阅原文 · 保留原进度','Passage preview · Progress paused')}</span>${btn('adopt',l('从这里续读','Resume here')+icon('right'))}`;
   body.before(tag);
  }
  align(i,highlight);
  sync();record();
  body.focus({preventScroll:true});
 }
 function pick(n,i,highlight=false){
  if(!library[n])return;
  if(book!==library[n]){book=library[n];layout()}
  chapter(i??position(n),highlight);
  history.replaceState(history.state,'','#read/'+n+(inspect?'/'+inspect:''));
 }
 function route(){
  return /^#read\/(1[0-5]|[1-9])(?:\/(toc|manage|search|\d\d-\d\d))?$/.exec(location.hash);
 }
 function openHash(){
  const info=route();if(!info)return;
  const n=+info[1],cmd=info[2];
  if(!dialog.open){dialog.showModal();style()}
  document.documentElement.lang=lang==='en'?'en':'zh-CN';document.documentElement.dataset.lang=lang;
  if(state==='loading'){dialog.innerHTML=`<p class="nbWaiting">${say('正在打开藏书…','Opening books…')}</p>`;return}
  if(!library||cmd==='manage'&&state!=='desktop'){manage();return}
  inspect='';scope='volume';query='';
  book=library[n];layout();
  let i=position(n);
  if(cmd&&has(geEdition.links,cmd)&&byId[cmd].book===n){
   const [p,k]=geEdition.links[cmd],j=book.offset[p]+k;
   if(book.rows[j]){inspect=cmd;i=j}
  }
  chapter(i,!!inspect);
  if(cmd==='toc')panel('toc');
  if(cmd==='search'){scope='all';panel('search')}
 }
 function leave(){
  if(history.state?.geNovel&&history.length>1)history.back();
  else location.replace('#books');
 }
 function close(){
  if(!dialog.open)return;
  record();dialog.close();dialog.innerHTML='';
  book=null;body=null;drawer=null;unit=null;tab='';inspect='';
  refresh();
 }
 function dismiss(){
  if(!drawer?.isConnected)return;
  drawer.hidden=true;$('.nbShade',dialog).hidden=true;tab='';
  body.inert=false;body.focus({preventScroll:true});
 }
 function contents(){
  const options=join(volumes.slice(1).map((v,i)=>`<option value="${i+1}" ${book.n===i+1?'selected':''}>${pad(i+1)}　${attr(lang==='en'?v[1]:lang==='bi'?v[0]+' · '+v[1]:v[0])}</option>`));
  const display=(ch,j)=>`<div class="nbCh ${ch===unit?'isCurrent':''}">${btn('jump:'+ch.start,'<span>'+attr(ch.title)+'</span>'+icon('right'),'nbJump')}
   ${ch.subs.length?`<details ${ch===unit?'open':''}><summary>${say(ch.subs.length+' 个小节',ch.subs.length+' sections')}</summary><div>${join(ch.subs.map(([i,s])=>btn('jump:'+i,attr(s),'nbSec')))}</div></details>`:''}</div>`;
  function group(g,z,en){
   const a=book.toc.filter(ch=>ch.group===g);
   return `<details class="nbExtra" ${unit.group===g?'open':''}><summary>${say(z,en)}</summary>${join(a.map(display))}</details>`;
  }
  return `<select id="nbSelect" aria-label="${attr(t('切换卷册','Volume'))}">${options}</select>
  ${group(-1,'卷首资料','Front matter')}${join(book.toc.filter(ch=>!ch.group).map(display))}${group(1,'卷末资料','End matter')}`;
 }
 function hit(n,i,q=''){
  const b=library[n],r=b.rows[i];let s=r.raw.trim(),p=Math.max(0,s.indexOf(q)-24);
  const excerpt=(p?'…':'')+s.slice(p,p+87)+(s.length>p+87?'…':'');
  const detail=(q?attr(excerpt).split(attr(q)).join('<mark>'+attr(q)+'</mark>'):attr(excerpt));
  return btn('go:'+n+':'+i,`<small>${pad(n)} · ${attr(volumes[n][lang==='en'?1:0])}　${attr(chName(b,i))}</small><span lang="zh-CN">${detail}</span>`,'nbHit');
 }
 function results(limit=45){
  const q=query.trim(),el=$('#nbResults');if(!el)return;
  if(!q){el.innerHTML='<p>'+say('在原书中查找中文词句，搜索结果可能包含剧透。','Search the Chinese text. Results may include spoilers.')+'</p>';return}
  let total=0,html='';
  for(const b of (scope==='all'?library.slice(1):[book])){
   for(let i=0;i<b.rows.length;i++){
    if(!b.rows[i].raw.includes(q))continue;
    if(++total<=limit)html+=hit(b.n,i,q);
   }
  }
  el.innerHTML=`<p>${say('匹配 '+total+' 段',total+' matching paragraphs')}</p>${html}${total>limit?btn('more:'+(limit+45),l('更多结果','More results'),'nbText'):''}`;
 }
 function controls(){
  const variants=(key,title,entries)=>`<div class="nbStyle"><label>${title}</label><div>${join(entries.map(([v,z,en])=>btn('set:'+key+':'+v,l(z,en),String(pref[key])===String(v)?'active':'')))}</div></div>`;
  return variants('theme',say('纸张','Theme'),[['paper','暖纸','Paper'],['night','夜读','Night'],['mist','雾灰','Mist']])+
  variants('font',say('字体','Typeface'),[['song','宋体','Serif'],['hei','黑体','Sans']])+
  `<div class="nbStyle"><label>${say('字号','Text size')}</label><div>${btn('font:-1','A−','',t('缩小字号','Smaller'))}<output>${pref.size} px</output>${btn('font:1','A+','',t('放大字号','Larger'))}</div></div>`+
  variants('space',say('行距','Line spacing'),[[1.65,'紧凑','Tight'],[2,'标准','Regular'],[2.35,'宽松','Loose']])+
  variants('width',say('版心宽度','Column width'),[[560,'窄','Narrow'],[700,'中','Medium'],[850,'宽','Wide']])+
  btn('reset',l('恢复默认','Reset defaults'),'nbText');
 }
 function panel(key){
  const tabs=[['toc','目录','Contents'],['marks','书签','Bookmarks'],['search','搜索','Search'],['style','排版','Display']];
  tab=key;drawer.hidden=false;$('.nbShade',dialog).hidden=false;body.inert=true;
  let content='';
  if(key==='toc')content=contents();
  if(key==='search')content=`<input id="nbQuery" type="search" maxlength="120" placeholder="${attr(t('搜索中文原文','Search Chinese text'))}" value="${attr(query)}" aria-label="${attr(t('搜索原文','Search book'))}">
   <div class="nbScope">${btn('scope:volume',l('本卷','This volume'),scope==='volume'?'active':'')}${btn('scope:all',l('全十五卷','All volumes'),scope==='all'?'active':'')}</div><div id="nbResults"></div>`;
  if(key==='style')content=controls();
  if(key==='marks'){
   content=btn('pin',icon(bookmarked()?'saved':'save')+l(bookmarked()?'移除本段书签':'标记当前段落',bookmarked()?'Unmark this paragraph':'Bookmark current paragraph'),'nbPrimary');
   const all=join(library.slice(1).map(b=>join((marks[b.n]||[]).filter(i=>b.rows[i]).map(i=>'<div class="nbSaved">'+hit(b.n,i)+tool('unmark:'+b.n+':'+i,'close','移除书签','Remove bookmark')+'</div>'))));
   content+=all||'<p>'+say('各卷的书签会保存在这里。','Your bookmarks from every volume appear here.')+'</p>';
  }
  drawer.innerHTML=`<div class="nbTabs">${join(tabs.map(([id,z,en])=>btn(id,l(z,en),key===id?'active':'')))}${tool('dismiss','close','关闭面板','Close panel')}</div><div class="nbPanel">${content}</div>`;
  if(key==='search'){results();$('#nbQuery').focus()}
  else if(key==='toc'){$('#nbSelect').focus({preventScroll:true});$('.isCurrent',drawer)?.scrollIntoView({block:'nearest'})}
  else $('[data-n="'+key+'"]',drawer).focus({preventScroll:true});
 }

 function mark(n,i){
  const a=new Set(marks[n]||[]);
  if(a.has(i))a.delete(i);else a.add(i);
  marks[n]=[...a].sort((x,y)=>x-y);put('marks',marks);sync();
  if(book.n===n)$('[data-line="'+i+'"]',body)?.classList.toggle('nbMarked',a.has(i));
  inform(a.has(i)?'已添加段落书签':'书签已移除',a.has(i)?'Paragraph bookmarked':'Bookmark removed');
 }
 function change(d){
  const other=book.toc[book.rows[spot].c+d];
  if(other)pick(book.n,other.start);
 }
 function run(el){
  const [cmd,val,arg]=el.dataset.n.split(':');
  switch(cmd){
   case 'leave':leave();return;
   case 'library':location.hash='books';return;
   case 'choose':$('#nbFile').click();return;
   case 'open':history.replaceState(history.state,'','#read/'+route()[1]);openHash();return;
   case 'forget':
    el.dataset.n='confirm';el.innerHTML=l('确认移除','Confirm removal');
    status(t('只会移除浏览器里的书籍副本。原文件、进度和书签会保留。','Only this browser’s copy is removed. The original file, progress and bookmarks are kept.'));return;
   case 'confirm':
    Edition.store('delete').then(()=>{library=null;state='absent';refresh();if(dialog.open)manage(t('已移除本机副本','Local copy removed'))}).catch(()=>status(t('无法移除，请检查浏览器存储权限。','Unable to remove the local copy.'),true));return;
   case 'adopt':inspect='';$('.nbInspect',dialog)?.remove();history.replaceState(history.state,'','#read/'+book.n);record();inform('已接续当前阅读位置','Reading progress updated');return;
   case 'dismiss':dismiss();return;
   case 'toc':case 'style':case 'search':case 'marks':panel(cmd);return;
   case 'scope':scope=val;panel('search');return;
   case 'more':results(+val);return;
   case 'go':inspect='';pick(+val,+arg,true);return;
   case 'jump':pick(book.n,+val);return;
   case 'prev':change(-1);return;
   case 'next':change(1);return;
   case 'pin':case 'mark':mark(book.n,spot);if(tab==='marks')panel(tab);return;
   case 'unmark':mark(+val,+arg);panel('marks');return;
   case 'font':pref.size=Math.min(34,Math.max(15,pref.size+ +val));break;
   case 'set':pref[val]=['space','width'].includes(val)?+arg:arg;break;
   case 'reset':Object.assign(pref,{size:20,space:2,theme:'paper',font:'song',width:700});break;
   default:return;
  }
  put('style',pref);style();align(spot);panel('style');
  $$('[data-n]',drawer).find(a=>a.dataset.n===el.dataset.n)?.focus({preventScroll:true});
 }
 function init(){
  dialog=$('#novel');style();
  dialog.addEventListener('cancel',e=>{e.preventDefault();if(tab)dismiss();else leave()});
  dialog.addEventListener('click',e=>{e.stopPropagation();const el=e.target.closest('[data-n]');if(el)run(el)});
  dialog.addEventListener('keydown',e=>{
   e.stopPropagation();
   if(e.key==='Escape'){e.preventDefault();if(tab)dismiss();else leave();return}
   if(!book||e.target.matches('input,select,textarea'))return;
   if(e.key==='/'){e.preventDefault();panel('search');return}
   if(tab)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
   if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();body.scrollBy(0,(e.key==='PageDown'?1:-1)*body.clientHeight*.88)}
  });
  dialog.addEventListener('input',e=>{
   if(e.target.id==='nbQuery'){query=e.target.value;results()}
   if(e.target.id==='nbSlider'){
    const i=seek(+e.target.value),s=$('#nbPreview');s.hidden=false;s.textContent=chName(book,i)+'  ·  '+progress(book,i)+'%';
   }
  });
  dialog.addEventListener('change',e=>{
   if(e.target.id==='nbSlider'){$('#nbPreview').hidden=true;pick(book.n,seek(+e.target.value))}
   if(e.target.id==='nbSelect'){inspect='';pick(+e.target.value);panel('toc')}
   if(e.target.id==='nbFile')importing(e.target.files?.[0]);
  });
  dialog.addEventListener('pointerup',e=>{if(e.target.id==='nbSlider')$('#nbPreview').hidden=true});
  window.addEventListener('pagehide',record);
  document.addEventListener('click',e=>{
   const a=e.target.closest('a.novelLink');
   if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
   e.preventDefault();history.pushState({geNovel:true},'',a.hash);openHash();
  });
  Edition.load().then(res=>{library=res?.books;state=res?.type||'absent'}).catch(()=>state='absent').finally(()=>{
   refresh();if(route())openHash();
  });
 }
 function intercept(){
  if(route()){openHash();return true}
  if(dialog?.open)close();
  return false;
 }
 return {init,intercept,enter,shelfInfo,origin,available};
})();
