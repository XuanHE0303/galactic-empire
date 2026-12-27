'use strict';
// The paths are narrative links. Nothing here represents measured galactic coordinates.
const points={
 earth:[273,383],mercury:[175,415],station:[122,334],asteroid:[244,299],hyperbase:[144,247],moon:[320,469],
 solaria:[419,195],aurora:[330,139],baleyworld:[466,103],rhodia:[734,120],lingane:[667,57],horsehead:[874,74],
 florina:[649,214],sark:[802,198],trantor:[573,334],santanni:[738,285],terminus:[1020,416],synnax:[218,585],
 anacreon:[1042,322],askone:[957,553],korell:[852,616],siwenna:[854,366],haven:[763,456],kalgan:[929,239],
 neotrantor:[641,421],rossem:[494,584],tazenda:[556,487],sayshell:[380,363],gaia:[471,291],
 comporellon:[80,502],melpomenia:[186,83],alpha:[370,628],rogue:[708,596],quoriston:[596,122]
};
let mapEra=0, focusWorld='trantor', scale=1, offset=[0,0];
const mapItems=()=>Object.keys(worlds).filter(k=>!mapEra||visible(forEra(mapEra)).some(e=>e.l.includes(k)));
function mapView(){
 const k=page().split('/')[1];
 if(Object.hasOwn(worlds,k)&&k!==focusWorld){focusWorld=k;mapEra=0}
 return `<section class="shell mapPage"><div class="chartHeader"><h1>${nlabel(['银河星图','Galactic atlas'])}</h1>${anchor('#voyage/1',icon('play')+say('十五卷漫游','Book tour'),'tourLink')}
 <select id="eraSelect" aria-label="${text('按时代','By era')}"><option value="0">${text('全部时代','All eras')}</option>${join(eras.slice(1).map((v,i)=>`<option value="${i+1}" ${mapEra===i+1?'selected':''}>${pad(i+1)} ${text(...v.slice(0,2))}</option>`))}</select>
 <select id="worldSelect" aria-label="${text('地点','Location')}">${options()}</select>${spoilerBtn()}</div>
 <div class="chart"><div class="mapArea"><div id="universe"></div><div class="mapZoom">${action('zoom:1.36',icon('plus'),'square',text('放大','Zoom in'))}${action('zoom:0.73529',icon('minus'),'square',text('缩小','Zoom out'))}${action('fit',icon('reset'),'square',text('复位','Reset'))}</div>
 <span class="disclaimer">${say('位置与航线为叙事示意','Schematic locations and routes')}</span></div><aside id="worldPanel"></aside></div>
 <div class="mapFooter">${say('选择星点查看相关事件。拖动画布平移，双击放大。','Select a point to read its stories. Drag to pan or double-click to zoom.')}</div></section>`;
}
function options(){return join(mapItems().map(k=>`<option value="${k}" ${k===focusWorld?'selected':''}>${lang==='en'?worlds[k][1]:worlds[k][0]+' · '+worlds[k][1]}</option>`))}
function connections(k){
 const links=new Set();
 const pool=visible(mapEra?forEra(mapEra):events);
 pool.forEach((e,i)=>{
 if(e.l.includes(k)){
 e.l.forEach(w=>links.add(w));
 for(const j of [i-1,i+1]){const other=pool[j];if(other&&other.book===e.book&&e.p.some(x=>other.p.includes(x)))links.add(other.l[0])}
 }});
 links.delete(k);return [...links];
}
function plot(k,center=false){
 const available=mapItems();
 focusWorld=available.includes(k)?k:available[0];k=focusWorld;
 if(!k){mapEra=0;$('#eraSelect').value=0;plot('earth');return}
 if(!routes()[1]&&routeKey()==='map'&&page()!=='map/'+k){history.replaceState(null,'','#map/'+k); current=page()}
 const world=worlds[k],box=$('#universe'),panel=$('#worldPanel');
 const near=connections(k),[x,y]=points[k],pool=forItem('l',k).filter(e=>!mapEra||mapEra===e.age);
 $('#worldSelect').innerHTML=options();
 box.innerHTML=`<svg class="paths" viewBox="0 0 1140 690" xmlns="http://www.w3.org/2000/svg">${join(near.map((p,i)=>{
 const [u,v]=points[p],bend=Math.hypot(x-u,y-v)*.16;
 return `<path id="course-${i}" d="M${x} ${y} Q${(x+u)/2} ${(y+v)/2-bend} ${u} ${v}"/>${reduced?'':`<circle r="1.65" fill="white"><animateMotion dur="${3+i*.36}s" repeatCount="indefinite"><mpath href="#course-${i}"/></animateMotion></circle>`}`;
 }))}</svg>${join(available.map(id=>{
 const [u,v]=points[id],name=nlabel(worlds[id]);
 return `<button class="planet ${id===k?'target':near.includes(id)?'near':''} ${['earth','terminus','trantor','aurora','gaia','solaria','synnax','kalgan','florina','tazenda','horsehead'].includes(id)?'major':''}" style="left:${u}px;top:${v}px" data-do="planet:${id}" aria-label="${safe(text(worlds[id][0],worlds[id][1]))}"><i></i><span>${name}</span></button>`;
 }))}`;
 panel.innerHTML=`<div class="tiny">${say('地点档案','Location')} / ${pad(Object.keys(points).indexOf(k)+1)}</div><h2>${detail('l',k,nlabel(world)+icon('out'))}</h2>${prose(intro(world))}
 ${near.length?sub(say('故事相连的地点','Story connections'))+'<div class="tags">'+join(near.map(id=>action('planet:'+id,nlabel(worlds[id]),'tag')))+'</div>':''}
 ${sub(say('在此发生','Events here'))}${join(visible(pool).map(e=>detail('e',e.id,`<small>${volume(e.book)} · ${label(e.date)}</small>${label(e.title)} ${icon('out')}`,'miniEvent')))}
 ${visible(pool).length<pool.length?guardNote(pool.length-visible(pool).length):''}`;
 panel.scrollTop=0;
 if(center)offset=[(570-x)*scale,(345-y)*scale];
 positionMap();
}
function positionMap(){
 const box=$('#universe'),frame=box.parentNode;
 const cap=(n,s)=>Math.min(s,Math.max(-s,n));
 offset=[cap(offset[0],Math.max(0,570*scale-frame.clientWidth*.36)),cap(offset[1],Math.max(0,345*scale-frame.clientHeight*.36))];
 box.style.transform=`translate(${offset[0]}px,${offset[1]}px) scale(${scale})`;
 box.style.setProperty('--counter',1/scale);
 frame.style.setProperty('--dx',offset[0]*.82+'px');
 frame.style.setProperty('--dy',offset[1]*.82+'px');
 frame.style.setProperty('--z',scale);
 box.classList.toggle('dense',scale>1.14);
 const viewW=frame.clientWidth, viewH=frame.clientHeight;
 const labels=[];
 const score=el=>el.classList.contains('target')?3:el.classList.contains('near')?2:el.classList.contains('major')?1:0;
 const dots=$$('.planet',box).sort((a,b)=>score(b)-score(a));
 const measured=dots.map(el=>{const label=$('span',el);return [el,label,label.offsetWidth,label.offsetHeight]});
 for(const [el,label,width,height] of measured){
 const cx=viewW/2+offset[0]+(parseFloat(el.style.left)-570)*scale;
 const cy=viewH/2+offset[1]+(parseFloat(el.style.top)-345)*scale;
 const left=Math.min(viewW-width-6,Math.max(6,cx-width/2));
 const top=cy+14+height>viewH-36?cy-height-17:cy+16;
 const offscreen=cx<3||cx>viewW-3||cy<4||cy>viewH-4;
 const overlap=labels.some(([x,y,w,h])=>left<x+w+5&&left+width+5>x&&top<y+h+4&&top+height+4>y);
 const hide=offscreen||overlap||(!score(el)&&scale<=1.14);
 if(!hide)labels.push([left,top,width,height]);
 el.classList.toggle('hiddenLabel',hide);
 label.style.left=(16+left-cx)+'px';
 label.style.top=(16+top-cy)+'px';
 }
}
function zoom(f,dx=0,dy=0){
 const old=scale;scale=Math.max(.48,Math.min(3,old*f));
 offset=[dx+(offset[0]-dx)*scale/old,dy+(offset[1]-dy)*scale/old];
 positionMap();
}
function fitMap(){
 if(routeKey()==='voyage'){setVoyagePosition();return}
 const frame=$('.mapArea');
 scale=Math.max(.48,Math.min(frame.clientWidth/1140,frame.clientHeight/690));
 const [x,y]=points[focusWorld];
 offset=frame.clientWidth<650?[(570-x)*scale,(345-y)*scale]:[0,0];
 positionMap();
}
function initMap(){
 const frame=$('.mapArea'),box=$('#universe');
 plot(focusWorld);fitMap();
 $('#eraSelect').onchange=e=>{mapEra=Number(e.target.value);plot(focusWorld,true)};
 $('#worldSelect').onchange=e=>plot(e.target.value,true);
 const touch=new Map();let dist=0,dragged=false;
 frame.onpointerdown=e=>{
 if(e.target.closest('.mapZoom'))return;
 if(!touch.size)dragged=false;
 touch.set(e.pointerId,[e.clientX,e.clientY]);box.classList.add('drag');
 if(touch.size===2){const [a,b]=touch.values();dist=Math.hypot(a[0]-b[0],a[1]-b[1])}
 };
 frame.onpointermove=e=>{
 const pt=touch.get(e.pointerId);if(!pt)return;
 const dx=e.clientX-pt[0],dy=e.clientY-pt[1];
 if(!dragged&&Math.hypot(dx,dy)<6)return;
 if(!frame.hasPointerCapture(e.pointerId))frame.setPointerCapture(e.pointerId);
 dragged=true;touch.set(e.pointerId,[e.clientX,e.clientY]);
 if(touch.size===2){
 const [a,b]=touch.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);
 if(dist)zoom(d/dist);dist=d;
 }else{offset[0]+=dx;offset[1]+=dy;positionMap()}
 };
 frame.onpointercancel=frame.onpointerup=frame.onlostpointercapture=e=>{touch.delete(e.pointerId);if(!touch.size)box.classList.remove('drag')};
 frame.addEventListener('click',e=>{if(dragged&&!e.target.closest('.mapZoom'))e.stopPropagation()},true);
 frame.ondblclick=e=>{if(!e.target.closest('button')){const rect=frame.getBoundingClientRect();zoom(1.55,e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2)}};
 frame.onwheel=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey){e.preventDefault();zoom(Math.exp(-e.deltaY*.009))}};
}
let stopOrbit=()=>{};
function drawSky(){
 const canvas=$('#orbits');if(!canvas||reduced)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 let w,h,frame,active=true,last=0,px=0,py=0,mx=0,my=0;
 const resize=()=>{const r=Math.min(devicePixelRatio,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*r;canvas.height=h*r;ctx.setTransform(r,0,0,r,0,0)};
 const track=e=>{mx=e.clientX/w-.5;my=e.clientY/h-.5};
 function draw(t){
 if(!active)return;
 frame=requestAnimationFrame(draw);
 if(t-last<32)return;last=t;
 px+=(mx-px)*.045;py+=(my-py)*.045;
 ctx.clearRect(0,0,w,h);
 const factor=w<700?.63:1;
 for(let n=0;n<3;n++){
 ctx.save();
 ctx.translate(w*(w<700?.77:.665)+px*12*n,h*(w<700?.34:.26)+py*6*n);
 ctx.rotate(-.33+n*.12);
 const rx=w*(.16+.084*n),ry=h*(.15+.08*n)*factor;
 ctx.lineWidth=.65;ctx.strokeStyle='rgba(20,20,20,'+(.25-n*.045)+')';
 if(n===1)ctx.setLineDash([1,5]);
 ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.stroke();
 const a=t/(20000+n*8600)+n*2.5+2;
 ctx.translate(rx*Math.cos(a),ry*Math.sin(a));ctx.fillStyle='#292929';ctx.beginPath();ctx.arc(0,0,2+n,0,Math.PI*2);ctx.fill();
 if(n===1){ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);ctx.stroke()}
 ctx.restore();
 }}
 resize();
 const observer=new IntersectionObserver(es=>{active=es[0].isIntersecting;cancelAnimationFrame(frame);if(active)frame=requestAnimationFrame(draw)});
 observer.observe(canvas);window.addEventListener('resize',resize);window.addEventListener('pointermove',track);
 stopOrbit=()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('pointermove',track)};
}

// A fifteen-stop introduction. The selected locations are a reading path, not a ship's route.
const stops=['mercury','earth','solaria','aurora','baleyworld','rhodia','florina','earth','trantor','trantor','terminus','siwenna','kalgan','terminus','gaia'];
let playing=false,tick=0,journeyIndex=0;
function tour(){
 journeyIndex=Math.max(0,Math.min(14,(parseInt(page().split('/')[1],10)||1)-1));
 return `<section class="shell journey page">
 <div class="chartHeader"><h1>${nlabel(['十五卷漫游','Book tour'])}</h1>${anchor('#map/'+stops[journeyIndex],icon('reset')+say('自由探索星图','Open atlas'),'mode atlasLink')}</div>
 <div class="journeyBar">
 ${action('tour',icon('play')+say('自动播放','Play'),'mode player')}
 <div class="stops">${join(chron.map((b,i)=>anchor('#voyage/'+(i+1),'<i>'+pad(i+1)+'</i>',i===journeyIndex?'lit':'')))}</div></div>
 <div class="journeyBody">
 <div class="mapArea"><div id="universe"></div><span class="disclaimer">${say('依故事顺序选取每卷一处地点 · 连线为阅读路线','One place per book · Lines follow the reading order')}</span></div>
 <div class="voyageText"></div></div>
 <div class="flightControls"></div></section>`
}
function setVoyagePosition(){
 const box=$('#universe'),area=box.parentNode,[x,y]=points[stops[journeyIndex]];
 scale=Math.min(1.15,Math.max(.58,area.clientWidth/820));
 offset=[(570-x)*scale,(345-y)*scale];
 positionMap()
}
function tourDraw(){
 const i=journeyIndex,world=stops[i],b=chron[i],box=$('#universe');
 const lines=stops.slice(1,i+1).map((id,k)=>{
 const [x,y]=points[stops[k]],[u,v]=points[id],bend=Math.hypot(u-x,v-y)*.23;
 return `<path d="M${x} ${y} Q${(x+u)/2} ${(y+v)/2-bend} ${u} ${v}" pathLength="1" class="${k===i-1?'newLeg':'oldLeg'}"/>`
 });
 box.innerHTML=`<svg viewBox="0 0 1140 690" class="paths">${join(lines)}</svg>${join(uniq(stops).map(k=>`<button data-do="chart:${k}" class="planet ${k===world?'target':'major'}" style="left:${points[k][0]}px;top:${points[k][1]}px"><i></i><span>${nlabel(worlds[k])}</span></button>`))}`;
 setVoyagePosition();
 $$('.stops a').forEach((a,j)=>{a.className=j===i?'lit':j<i?'visited':''});
 $('.atlasLink').href='#map/'+world;
 const textBox=$('.voyageText');
 textBox.innerHTML=`${detail('b',b,art(b,'',false))}<div class="tiny">${volume(b)} · ${nlabel(worlds[world])}</div><h2>${detail('b',b,nlabel(volumes[b])+icon('out'))}</h2>${prose(label(hooks[b]))}`;
 if(!reduced)textBox.animate([{opacity:.15,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:530});
 $('.flightControls').innerHTML=(i?anchor('#voyage/'+i,icon('left')+say('上一站','Previous')):'<span></span>')+
 `<small>${pad(i+1)} / 15</small>`+(i<14?anchor('#voyage/'+(i+2),say('下一站','Next stop')+icon('right')):anchor('#books',say('浏览书库','Library')+icon('right')));
}
function startTour(){tourDraw()}
function stopTour(){
 clearTimeout(tick);playing=false;
 if($('.player'))$('.player').innerHTML=icon('play')+say('自动播放','Play');
}
function stepTour(d){
 const n=journeyIndex+d;
 if(n<0||n>14)return;
 journeyIndex=n;history.replaceState(null,'','#voyage/'+(n+1));current=page();tourDraw()
}
function toggleTour(){
 if(playing){stopTour();return}
 if(journeyIndex===14)stepTour(-14);
 playing=true;$('.player').innerHTML=icon('pause')+say('暂停','Pause');
 const advance=()=>{
 if(!playing)return;
 if(!document.hidden&&!finder.open&&!reader.open)stepTour(1);
 if(journeyIndex===14){stopTour();return}
 tick=setTimeout(advance,lang==='bi'?16000:10000);
 };
 tick=setTimeout(advance,lang==='bi'?16000:10000);
}

