'use strict';
const notes={...window.rNotes,...window.iNotes,...window.fNotes};
const choices=new Map(), revealedScenes=new Set();
const sceneHref=(n,s=0)=>'#story/'+n+'/'+(s+1);
const whichThread=()=>routeKey()==='story'?+page().split('/')[1]:1;
const whichBeat=()=>routeKey()==='story'?Math.min(threads[whichThread()-1].steps.length,+page().split('/')[2])-1:0;
const sceneAllowed=(n,j)=>j===0||showEvent(byId[threads[n-1].steps[j][0]])||revealedScenes.has(n+'-'+j);
const originBadge=(z,en,cls='')=>`<span class="origin ${cls}">${say(z,en)}</span>`;
const retold=()=>originBadge('情节转述','Plot summary','retold');
const editorial=()=>originBadge('编者解读','Editorial reading','opinion');
const whereFrom=e=>detail('b',e.book,`<span>${volume(e.book)} ${bookTitle(e.book)}</span><span>${label(e.source)}</span>${icon('out')}`,'locator');
function excerpt(e){
 const v=notes[e.id];
 if(!v?.[4])return '';
 const language=lang==='en'?'Site translation of a Chinese excerpt':lang==='bi'?'原著摘句 · 叶李华译 / English by this site':'原著摘句 · 叶李华译';
 return `<figure class="quotation"><figcaption>${icon('book')}${language}</figcaption>
 <blockquote>${say('“'+safe(v[4])+'”','“'+safe(v[5])+'”')}</blockquote></figure>`;
}
function threadLinks(e){
 const links=[];
 threads.forEach((t,i)=>{
 const step=t.steps.findIndex(s=>s[0]===e.id);
 if(step>=0)links.push(anchor(sceneHref(i+1,step),icon('star')+label(t.question)+icon('right'),'storyMatch'));
 });
 return join(links);
}
function threadsForBook(n){
 const links=threads.map((t,i)=>t.steps.some(s=>byId[s[0]].book===n)?anchor(sceneHref(i+1),icon('star')+label(t.question)+icon('right'),'storyMatch'):'');
 return join(links);
}
function firstPass(n,k,t,stop){
 if(k||n===3||n===4)return say(stop[3],stop[4]);
 return say(t.intro[0]+stop[3],t.intro[1]+' '+stop[4]);
}
function storyCast(entry){
 const names=entry.p.slice(0,3);
 return `<div class="who">${join(names.map(id=>detail('p',id,portrait(id)+'<span>'+nlabel(bios[id])+'</span>','movingName')))}</div>`;
}
function questionBox(n){
 const t=threads[n-1],choice=choices.get(n);
 return `<div class="challenge">
 <span class="prompt">${say('试着判断','Make a prediction')}</span>
 <strong>${label(t.ask)}</strong>
 <div class="answers">${join(t.options.map((o,i)=>action('answer:'+i,'<i>'+(i?'B':'A')+'</i><span>'+label(o)+'</span>',choice===i?'pick':'')))}</div>
 ${choice===undefined?'':`<div class="verdict">${editorial()}<strong>${choice===t.answer?say('你抓住了关键。','You found the key.'):say('再看一下另一个选择。','Consider the other possibility.')}</strong>${prose(label(t.feedback))}</div>`}</div>`;
}
function comparison(){
 const pairs=[['all','对照','Compare'],['forecast','计划预期','Prediction'],['observed','实际走向','Outcome']];
 return `<div class="compareLines">${join(pairs.map(([id,z,en])=>`<button data-do="compare:${id}" aria-pressed="${id==='all'}">${say(z,en)}</button>`))}</div>`;
}
function storyboard(){
 const n=whichThread(),t=threads[n-1],s=whichBeat();
 const locked=!sceneAllowed(n,s),k=locked?0:s;
 const stop=t.steps[k],entry=byId[stop[0]],next=k+1,last=next===t.steps.length;
 const tabs=join(threads.map((v,j)=>anchor(sceneHref(j+1),'<i>'+pad(j+1)+'</i><span>'+label(v.name)+'</span>',j===n-1?'selected':'')));
 const controls=t.steps.map((item,j)=>{
 const description=volume(byId[item[0]].book)+' · '+(sceneAllowed(n,j)?text(item[1],item[2]):text('此步涉及剧透','This step contains spoilers'));
 return anchor(sceneHref(n,j),`<span class="jumpTip">${description}</span><b>${pad(j+1)}</b>`,j===k?'here':j<k?'past':'');
 });
 const resume=locked?action('unseal:'+s,icon('eye')+say('显示这一步的剧透','Reveal this step'),'advance'):last?
 anchor(sceneHref(n%threads.length+1),say('下一条故事线','Next thread')+icon('right'),'advance'):
 sceneAllowed(n,next)?anchor(sceneHref(n,next),say('下一步','Next step')+icon('right'),'advance'):
 action('unseal:'+next,say('继续阅读 · 含剧透','Next step · spoilers')+icon('right'),'advance');
 const danger=n===1&&k<2;
 return `<div class="storyLead"><h2>${say('故事线','Storylines')}</h2>
 <div>${detail('about','',icon('book')+'<span>'+say('内容标注说明','Source key')+'</span>','noteKey')}${spoilerBtn()}</div></div>
 <div class="storyMenu">${tabs}</div>
 <div class="storyScene"><div class="storyHead"><span class="storyIndex">${pad(n)} / 07</span><h3>${label(t.question)}</h3></div>
 <div class="storyPanel"><div class="graphic">
 <div class="diagramBox kind${n}"><div class="figureHeader">${originBadge('编者图解','Visual guide','opinion')}<span>${n===1?nlabel(worlds.mercury):label(t.name)}</span></div>
 ${diagram(n,k)}
 ${(n===6&&k>=2||n===7&&k===0)?comparison():danger?`<label class="danger">${say('危险范围','Hazard radius')}<span>−</span><input type="range" min="0" max="100" value="${hazard}" id="hazard" aria-label="${text('危险范围','Hazard radius')}"><span>+</span></label>`:
 `<div class="footDiagram">${say('点图中带下划线的词查看档案','Select an underlined label to explore')}</div>`}</div>
 <div class="jumpNodes">${join(controls)}</div>${storyCast(entry)}</div>
 <article class="readBeat">
 <div class="beatSource">${retold()}${whereFrom(entry)}</div>
 <h4>${say(stop[1],stop[2])}</h4>
 ${prose(firstPass(n,k,t,stop))}
 ${!k&&!locked&&[3,4].includes(n)?`<aside class="beatReading">${originBadge('编者导读','Reading note','opinion')}${prose(label(t.intro))}</aside>`:''}
 ${!k&&!locked?questionBox(n):''}
 ${locked?`<p class="blocked">${icon('blind')}${say('你选中的一步包含后续剧情，当前停在开篇。只在此处展开，不会关闭全站防剧透。','Your selected step contains spoilers. Reveal it here without changing spoiler settings elsewhere.')}</p>`:''}
 ${k&&!locked&&notes[entry.id]?`<aside class="beatReading">${editorial()}${prose(n===1&&k===1?say('两位工程师一直在调节服从与自保的强弱。要让速必敌离开这条轨迹，还能让哪条法则介入？','The engineers keep adjusting obedience and self-preservation. Which other law might break this cycle?'):intro(notes[entry.id]))}</aside>`:''}
 <div class="sceneButtons">${k?anchor(sceneHref(n,k-1),icon('left')+say('上一步','Back'),'backStep'):''}
 ${showEvent(entry)?detail('e',entry.id,say('查看出处与前情','Source & context')+icon('out'),'readMore'):n===1&&k===1?'':action('source:'+entry.id,say('展开事件详情','Reveal entry')+icon('out'),'readMore')}
 ${resume}</div>
 ${!locked&&!(n===1&&k===1)&&notes[entry.id][4]?`<details class="unpack inScene"><summary>${icon('book')}${say('对照中文原著摘句','See the translated excerpt')}</summary>${excerpt(entry)}</details>`:''}
 ${!locked&&!(n===1&&k===1)?Novel.origin(entry):''}
 </article></div>
 </div>`;
}
function stepTo(j,unlock=false){
 const n=whichThread(),t=threads[n-1];if(j<0||j>=t.steps.length)return;
 if(unlock)revealedScenes.add(n+'-'+j);
 if(location.hash===sceneHref(n,j))render(true);else location.hash=sceneHref(n,j);
}
function answer(i){
 const n=whichThread();choices.set(n,i);
 const box=$('.challenge');if(!box)return;
 box.outerHTML=questionBox(n);const feedback=$('.verdict');
 feedback.setAttribute('role','status');
 if(feedback.getBoundingClientRect().bottom>innerHeight-74)feedback.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
 $('.challenge .pick').focus({preventScroll:true});
}
function replot(value){
 hazard=Number(value);
 const r=62+hazard*.52;
 $('#gas').setAttribute('r',r-13);
 $('#orbitRing').setAttribute('r',r);
 $('#runnerPos').setAttribute('transform',`translate(333 ${140-r})`);
 $('#orbitLeader').setAttribute('d',`M156 216L${333-r*.707} ${140+r*.707}`);
}
function skipGap(arr){
 const ids=arr.map(e=>e.id).join(',');
 return `<div class="skip">${icon('blind')}<span>${say('此处略过 '+arr.length+' 个事件',arr.length+' '+(arr.length===1?'event':'events')+' skipped')}</span>${action('peek:'+ids,say('展开剧透','Reveal spoilers'))}</div>`;
}
function withGaps(list,show){
 let html='',gap=[];
 for(const e of list){
  if(!showEvent(e)){gap.push(e);continue}
  if(gap.length){html+=skipGap(gap);gap=[]}
  html+=show(e);
 }
 if(gap.length)html+=skipGap(gap);
 return html;
}
function peek(value,el){
 const ids=value.split(',').filter(id=>Object.hasOwn(byId,id));
 if(!ids.length)return;
 const modal=reader.open;
 const offset=el.closest('.skip')?.getBoundingClientRect().top||0;
 const y=reader.scrollTop;
 ids.forEach(id=>temporary.add(id));
 render(true);
 if(modal){reader.scrollTop=y;return}
 const first=document.getElementById('event-'+ids[0]);
 if(first)window.scrollBy(0,first.getBoundingClientRect().top-offset);
}
function storyNote(e){
 const n=notes[e.id];
 return `<div class="telling"><header>${retold()}${whereFrom(e)}</header>
 <div class="context"><span>${say('前情','Context')}</span>${prose(label(n))}</div>
 <div class="context"><span>${say('经过','Event')}</span>${prose(synopsis(e))}</div></div>
 ${excerpt(e)}${Novel.origin(e)}
 <div class="opine">${editorial()}${prose(intro(n))}</div>`;
}
function footstep(e){
 const next=events[e.index+1];
 if(!next)return '';
 const book=next.book!==e.book,chapter=e.source[0]!==next.source[0];
 if(!showEvent(next))return skipGap([next]);
 const msg=book?say('下一段换书','Next in another volume'):chapter?say('接下来的篇章','Next chapter'):say('接下来','Next event');
 return detail('e',next.id,`<div><small>${msg} · ${bookTitle(next.book)}</small><b>${label(next.title)}</b></div>${icon('right')}`,'continueEvent');
}
function timelineMoment(e){
 return `<article class="moment" data-book="${e.book}" id="event-${e.id}"><div class="pin"></div>
 <div class="meta"><time>${label(e.date)}</time>${detail('b',e.book,volume(e.book)+' · '+bookTitle(e.book))}</div>
 <h3>${detail('e',e.id,label(e.title)+icon('out'))}</h3>
 <div class="originLine">${retold()}<small>${label(e.source)}</small></div>
 ${prose(synopsis(e))}
 <div class="cast">${links('p',e.p.slice(0,3),'by')}${linked('l',e.l[0],'where')}</div>
 <details class="unpack"><summary>${icon('plus')}${notes[e.id][4]?say('前情、摘句与解读','Context, excerpt & reading'):say('看前情与解读','Context & reading')}</summary>
 <div class="expanded">${originBadge('前情转述','Background')}${prose(label(notes[e.id]))}${excerpt(e)}${Novel.origin(e)}${editorial()}${prose(intro(notes[e.id]))}${threadLinks(e)}
 ${detail('e',e.id,say('打开事件档案','Full entry')+icon('out'),'readMore')}</div>
 </details></article>`;
}
function labelsKey(){
 return `<section class="keyList">
 <div>${originBadge('原著摘句','Book excerpt','quoteKey')}${prose(say('只有标注“原著摘句”的中文引文逐字取自叶李华译本。引文旁的英文为本站根据中文转译，并非阿西莫夫的英文原句。','Chinese quotations are verbatim excerpts from Ye Lihua’s translation. English renderings of those excerpts are translations by this site, not Asimov’s original wording.'))}</div>
 <div>${retold()}${prose(say('前情和经过依照书中情节重新叙述。标题、时代划分和故事线的串联由本站编排。每个事件都注明对应卷与篇章。','Context and events retell the books in our words. Titles, eras and story paths are editorial. Each entry cites its volume and chapter.'))}</div>
 <div>${editorial()}${prose(say('人物动机的推测、跨卷对照、问题选项、图中的箭头和滑块都用于辅助理解。图示不表示小说给出了相同的数值、比例或路线。','Interpretations of motive, comparisons, questions, arrows and sliders are reading aids. Their numbers, proportions and paths are schematic.'))}</div>
 </section>`;
}
