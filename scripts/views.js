'use strict';
const brand=()=>anchor('#home',icon('logo')+'<span>ASIMOV</span>','brand');
function header(){
 const curr=routeKey()==='home'?'story':routeKey()==='voyage'?'map':routeKey();
 return `<div class="shell bar">${brand()}
 <nav id="nav">${join(Object.entries(pages).map(([k,v])=>anchor(k==='story'?sceneHref(1):k==='era'?'#era/1':'#'+k,label(v),curr===k?'current':'')))}
 ${detail('guide','',say('阅读指南','Reading guide'),'mobileItem')}</nav>
 <div class="tools">
 ${action('search',icon('search'),'square',text('搜索','Search')+'  /')}
 ${detail('saved','',icon('save')+'<span class="sr">'+text('收藏','Saved')+'</span>','square')}
 <i></i>
 ${action('language',icon('lang')+({zh:'中文',en:'EN',bi:'中 / EN'})[lang]+icon('more'),'langBtn',text('语言','Language'))}
 <div class="dropdown" hidden>${join([['zh',lang==='en'?'Simplified Chinese':'简体中文'],['en','English'],['bi',lang==='en'?'Bilingual':'中英双语 · Bilingual']].map(([id,n])=>action('lang:'+id,n+(lang===id?' ✓':''))))}</div>
 ${action('nav',icon('menu'),'hamb',text('菜单','Menu'))}</div></div>`;
}
function footer(){
 return `<div class="shell"><div class="footTop">${brand()}<div>
 ${detail('guide','',say('从哪本读起','Reading guide'))}${detail('about','',say('关于编年史','About'))}
 ${action('motion',icon(reduced?'play':'pause')+say(reduced?'开启动效':'暂停动效',reduced?'Enable motion':'Pause motion'))}${action('top',icon('up'),'square',text('回到顶部','Back to top'))}</div></div>
 <div class="footEnd">${say('献给每一位仰望星空的读者。','For every reader who looks up at the stars.')}<span>${say('非官方读者项目 · 原著 艾萨克·阿西莫夫','An independent reader project · Novels by Isaac Asimov')}</span></div></div>`;
}
function home(){
 return `<section class="hero">
 <div class="vista"><img src="art/horizon.webp" alt="" fetchpriority="high" width="1923" height="818"></div>
 <canvas id="orbits" aria-hidden="true"></canvas>
 <div class="shell letter">
 ${lang==='en'?'<h1 class="western">Galactic Empire</h1><div class="subtitle">A CHRONOLOGY</div>':
 '<h1>银河帝国</h1><div class="subtitle"><b>编年史</b><i></i><span>GALACTIC EMPIRE'+(lang==='bi'?' · CHRONOLOGY':'')+'</span></div>'}
 <p>${say('从一个女孩和她的机器人，到整个银河的命运。','From a girl and her robot to the fate of a galaxy.')}</p>
 <div class="heroLinks">${anchor(sceneHref(1),say('跟着故事读','Follow a story')+icon('down'),'ink')}
 ${detail('guide','',icon('book')+say('从哪本读起？','Where to start?'),'under')}</div></div>
 ${detail('e','01-01','<span class="dot"></span>'+nlabel(worlds.trantor)+icon('out'),'placeNote')}
 </section><section id="stories" class="shell">${storyboard()}</section><section id="timeline" class="shell">${timeline()}</section>`;
}
const plate=a=>detail('b',a,art(a,'',false)+`<span>${icon('book')} ${bookTitle(a)} ${icon('out')}</span>`);
function timeline(){
 const n=ageNumber(), era=eras[n], all=forEra(n), list=visible(all), next=n<8?n+1:1;
 const a=era[4];
 return `<div class="chronoTop"><div><h2>${say('文明时间线','Timeline')}</h2><small>${text('8 个时代','8 eras')} <i>·</i> ${text('15 卷','15 volumes')} <i>·</i> ${countEvents(events.length)}</small></div><div class="readingTools">${anchor('#voyage/1',icon('play')+say('十五卷漫游','Book tour'),'tourLink')}${spoilerBtn()}</div></div>
 <div class="eraRail"><div class="eraTrack" style="--selected:${n-1}">${join(eras.slice(1).map((v,i)=>anchor('#era/'+(i+1),`<em>${pad(i+1)}</em><b></b><span>${label(v)}</span>`,i===n-1?'chosen':'')))}</div></div>
 <div class="eraBody">
 <aside class="eraInfo">
 <div class="eraArt">${plate(a)}</div>
 <h2><em>${pad(n)}.</em> ${nlabel(era)}</h2>${originBadge('编者导读','Editor’s guide','opinion')}<p class="prose">${intro(era)}</p>
 <div class="tags">${join(uniq(all.map(e=>e.book)).map(b=>detail('b',b,volume(b)+' '+bookTitle(b),'tag')))}</div>
 </aside>
 <div class="history"><div class="historyLine"></div>
 ${withGaps(all,timelineMoment)}
 ${anchor(n===8?'#books':'#era/'+next,`<div><span class="tiny">${say(n===8?'继续阅读':'下一个时代',n===8?'Read on':'Next era')}</span>${n===8?say('探索十五卷','Browse the books'):label(eras[next])}</div>${icon('right')}`,'nextEra')}
 </div></div>`;
}
let readerSort='chron',personBook=0,actorQuery='';
function shelf(){
 const sort=readerSort==='chron'?chron:chron.slice().sort((a,b)=>readerSort==='number'?a-b:volumes[a][2]-volumes[b][2]);
 return `<section class="shell page">${artName(nlabel(['十五卷书库','The library']),text('阿西莫夫 · 银河帝国系列','Isaac Asimov · Galactic Empire'),detail('guide','',icon('book')+say('从哪本读起？','Where to start?'),'mode'))}
 ${Novel.shelfInfo()}
 <div class="filters">${join([['chron','故事顺序','Story order'],['number','套装卷号','Volume number'],['year','出版年份','Year published']].map(([k,z,e])=>action('sort:'+k,say(z,e),readerSort===k?'active':'')))}</div>
 <div class="shelves">${join(sort.map(n=>'<article class="bookEntry">'+detail('b',n,`<div class="cover">${art(n)}<small>${volume(n)}</small></div><div class="bookName"><h2>${nlabel(volumes[n])}</h2>${icon('out')}</div><div class="meta">${volumes[n][2]}<span>${countEvents(forBook(n).length)}</span></div>${originBadge('编者导读','Editor’s guide','opinion')}<p class="prose">${label(hooks[n])}</p>`,'volume')+Novel.enter(n)+'</article>'))}</div></section>`;
}
function portrait(k){
 const i=portraits.indexOf(k);
 return i<0?'':`<span class="portrait" style="background-position:${(i%3)*50}% ${Math.floor(i/3)*50}%"></span>`;
}
function roster(){
 return `<section class="shell page">${artName(nlabel(['人物档案','People']),text(Object.keys(bios).length+' 位人物',Object.keys(bios).length+' characters'),spoilerBtn())}
 <div class="faces">${join(featured.map(k=>detail('p',k,portrait(k)+'<strong>'+nlabel(bios[k])+'</strong>','face')))}</div>
 <div class="filterRow"><label class="lineSearch">${icon('search')}<input id="personQuery" value="${safe(actorQuery)}" placeholder="${text('查找人物','Find a character')}" aria-label="${text('查找人物','Find a character')}"></label>
 <select id="bookSelect" aria-label="${text('按卷筛选','Filter by volume')}"><option value="0">${text('全部书籍','All books')}</option>${join(volumes.slice(1).map(([z,e],i)=>`<option value="${i+1}" ${personBook===i+1?'selected':''}>${pad(i+1)} · ${lang==='en'?e:z+' · '+e}</option>`))}</select></div>
 <div class="directory" id="actorList">${actorList()}</div></section>`;
}
function actorList(){
 return join(orderPeople.filter(k=>cleanBio(k)&&norm(bios[k].join(' ')).includes(norm(actorQuery))&&(!personBook||forItem('p',k).some(e=>e.book===personBook&&showEvent(e)))).map(k=>{
 const list=visible(forItem('p',k));
 return detail('p',k,`<strong>${nlabel(bios[k])}</strong><span>${intro(bios[k])}</span><small>${list.length?uniq(list.map(e=>pad(e.book))).join(' · '):icon('blind')}</small>${icon('out')}`,'directoryLine')
 }))||nothing();
}
function glossary(){
 return `<section class="shell page">${artName(nlabel(['银河百科','Glossary']),text('概念与纪年','Concepts and calendars'),spoilerBtn())}
 ${detail('about','',originBadge('本站整理','Editorial summary')+say('词条为释义，点击查看标注说明','These definitions are paraphrases. View our source key.'),'glossKey')}<div class="dictionary">${join(terms.map((v,i)=>!findTerm(i)?'':`<article><h2>${nlabel(v)}</h2><p class="prose">${intro(v)}</p>${bookTags(v[4])}</article>`))}</div>
 ${terms.some((v,i)=>!findTerm(i))?detail('mode','',icon('blind')+say('部分词条涉及剧情，调整阅读范围','Some definitions contain spoilers. Adjust reading settings.'),'notice'):''}</section>`;
}
const nothing=()=>'<p class="empty">'+say('没有找到匹配内容，试试其他关键词。','No matches. Try a different keyword.')+'</p>';
const title=(t,meta='')=>`<div class="tiny">${meta}</div><h2 id="detailTitle">${t}</h2>`;
const sub=s=>'<h3 class="sub">'+s+'</h3>';
const prose=t=>'<p class="prose">'+t+'</p>';
function eventView(e){
 const list=visible(events),pos=list.indexOf(e),prev=list[pos-1],next=list[pos+1];
 const b=e.book;
 if(!showEvent(e))return title(say('这一页含有剧透','This entry contains spoilers'),volume(b))+skipGap([e])+spoilerBtn()+bookTags([b]);
 return `<div class="leadScene">${e.id==='01-01'?'<img src="art/horizon.webp" alt="" class="scene">':art(b,'',false)}
 <small>${say('本卷想象插图','Book illustration')}</small></div>
 ${title(label(e.title),label(e.date))}${storyNote(e)}
 ${threadLinks(e)}
 ${sub(say('主要人物','Key characters'))}<div class="tags">${links('p',e.p)}</div>
 ${sub(say('地点','Places'))}<div class="tags">${links('l',e.l)}${anchor('#map/'+e.l[0],icon('reset')+say('在星图定位','See on map'),'tag mapShortcut')}</div>
 ${anchor('#era/'+e.age+'/at/'+e.id,icon('star')+label(eras[e.age])+icon('right'),'textLink')}
 ${footstep(e)}
 <div class="turnPage">${prev?detail('e',prev.id,icon('left')+say('上一事件','Previous')):'<span></span>'}
 ${next?detail('e',next.id,say(next.index===e.index+1?'下一事件':'跳到下一可见事件',next.index===e.index+1?'Next':'Skip to next visible')+icon('right')):anchor('#books',say('书库','Library')+icon('right'))}</div>`;
}
function bookView(n){
 const list=forBook(n), index=chron.indexOf(n);
 const ids=uniq(visible(list).flatMap(e=>e.p));
 const next=chron[index+1];
 return art(n,'',false)+title(nlabel(volumes[n]),volume(n)+' · '+volumes[n][2]+' · '+countEvents(list.length))+
 Novel.enter(n,true)+retold()+prose(intro(hooks[n]))+originBadge('编者导读','Editor’s guide','opinion')+prose(label(hooks[n]))+threadsForBook(n)+
 sub(say('出场人物','Characters'))+'<div class="tags">'+links('p',ids)+'</div>'+
 strip(say('本卷时间线','Book timeline'),spoilerBtn())+eventList(list)+
 (next?detail('b',next,say('按故事顺序读下一卷','Next in story order')+bookTitle(next)+icon('right'),'nextEra'):anchor('#books',say('十五卷书库','Library')+icon('right'),'nextEra'));
}
function entityView(k,id){
 const v=(k==='p'?bios:worlds)[id],list=forItem(k,id),open=visible(list);
 const related=uniq(open.flatMap(e=>e.p)).filter(x=>x!==id).map(x=>[x,open.filter(e=>e.p.includes(x)).length]).sort((a,b)=>b[1]-a[1]).slice(0,6);
 const graph=related.length?sub(say('共同经历 · 点击查看交集','Shared events · Select to trace'))+
 '<div class="relations">'+join(related.map(([x,n])=>{
 const shared=open.filter(e=>e.p.includes(x));
 return `<details class="connection"><summary><i style="width:${n/related[0][1]*100}%"></i><b>${nlabel(bios[x])}</b><small>${countEvents(n)}</small>${icon('more')}</summary>
 <div>${detail('p',x,say('查看人物','Open profile')+icon('out'),'readMore')}${join(shared.map(entryLink))}</div></details>`
 }))+'</div>':'';
 return `<div class="identity">${k==='p'?portrait(id):''}<div>${title(nlabel(v),say(k==='p'?'人物档案':'星域档案',k==='p'?'Character':'Location'))}</div></div>${originBadge('资料转述','Profile summary')}${prose(intro(v))}
 ${k==='l'?anchor('#map/'+id,icon('reset')+say('在星图定位','Locate on map'),'textLink'):''}
 ${open.length?sub(say('相关原著','Books'))+bookTags(uniq(open.map(e=>e.book))):''}
 ${graph}${strip(say('事件轨迹','Timeline'),spoilerBtn())}${eventList(list)}`;
}
function guard(){
 return title(say('阅读范围','Reading settings'))+prose(say('初读可先看故事开端。勾选读完的卷，逐卷解锁后续事件。人物简介和地名仍可能透露故事背景。','New readers can preview opening scenes. Check books you have finished to reveal their later events. Names and locations may still hint at the story.'))+
 '<div class="filters">'+action('guard:off',say('仅看导读','Previews'),!fullStory&&!readVolumes.size?'active':'')+
 action('guard:on',say('完整剧情','All spoilers'),fullStory?'active':'')+'</div>'+
 sub(say('已读的卷','Books finished'))+'<div class="checks">'+join(volumes.slice(1).map((v,i)=>`<label><input type="checkbox" value="${i+1}" ${fullStory||readVolumes.has(i+1)?'checked':''}><span>${pad(i+1)} · ${nlabel(v)}</span></label>`))+'</div>'+action('apply',say('按勾选显示','Apply selection')+icon('right'),'paperBtn');
}
function guide(){
 return title(say('从哪本读起？','Where to start?'),say('给第一次来银河的你','A first visit to the Galaxy'))+
 prose(say('这十五本书有三个很好的入口。选一个你最想知道答案的问题，先读那本。','There are three natural doors into these fifteen books. Follow the question you most want answered.'))+
 join([[1,'一个人能算出帝国的命运吗？','Can one man predict the fate of an empire?','想看政治、文明兴衰和出人意料的解法，从《基地》原三部曲开始，再读续篇与前传。','For politics, the rise and fall of civilizations and unexpected solutions, read the original trilogy first, then the sequels and prequels.',[1,2,3,6,7,4,5]],
 [8,'一个机器人能爱你吗？','Can a robot love you?','从九个短篇读起。第一篇里，一个小女孩失去了她最好的朋友。每一篇都像一道可以自己动手解的谜题。','Try nine short stories. A little girl loses her best friend in the first one. Each story offers a puzzle you can try to solve.',[8,9,10,11,12]],
 [9,'谁在钢铁城市里杀了人？','Who killed a man in a city of steel?','喜欢推理的话，先跟着贝莱和丹尼尔查案。读完三起案件，再回头看机器人的来路。','For a detective story, team up with Baley and Daneel on three cases, then go back to the robots’ beginnings.',[9,10,11,8]]].map(([b,z,e,zh,en,route])=>`<article class="guide">${detail('b',b,art(b)+sub(say(z,e))+icon('out'))}${prose(say(zh,en))}${bookTags(route)}</article>`))+
 anchor('#books',say('查看全部十五卷','Explore all fifteen books')+icon('right'),'nextEra');
}
function about(){
 return title(say('内容标注说明','Source key'))+labelsKey()+sub(say('关于编年史','About this chronology'))+prose(say('这是读者自制的阿西莫夫小说导览。书名、人名、章节参照叶李华译《银河帝国》十五卷本。插画、时代导读、图解与问题选项为本站创作。','An independent guide to Isaac Asimov’s novels, keyed to the fifteen-volume Chinese edition translated by Ye Lihua. The English entries are companion summaries. The books themselves hold the full experience.'))+
 sub(say('怎样读这条时间线','Reading the chronology'))+prose(say('时代划分是本站的阅读索引。以故事发生的先后排序，回忆放回对应年代。跨时空的《苍穹一粟》按主要故事所在年代排列。《迈向基地》尾声与《基地》开篇交错。缺少明确纪年的事件保留相对时间。','Eras are editorial guides. Flashbacks are placed in story time. Pebble in the Sky is indexed by its main setting. The end of Forward the Foundation overlaps the opening of Foundation. When no exact date is given, we use relative time.'))+
 prose(intro(terms.at(-1)))+sub(say('图像与资料','Artwork and data'))+
 prose(say('插画和肖像为依据情节生成的艺术想象。星图只示意地点和叙事联系，航线不代表实际坐标。收藏、语言和阅读选择保存在当前浏览器。书名与原作权利归相应权利人。','AI-generated illustrations and portraits interpret the stories. The map depicts narrative connections, not measured coordinates. Language, bookmarks and reading preferences stay in this browser. Rights in the novels belong to their respective owners.'))+
 action('motion',icon(reduced?'play':'pause')+say(reduced?'开启动效':'暂停动效',reduced?'Enable motion':'Pause motion'),'mode');
}
function favorites(){
 const list=events.filter(e=>saved.has(e.id));
 return title(say('我的收藏','My bookmarks'))+(list.length?eventList(list):prose(say('打开任意事件，点击书签，就能把它留在这里。','Open an event and select its bookmark to keep it here.')));
}
