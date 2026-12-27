'use strict';
// Explanatory figures. Geometry is illustrative. No model parameters are attributed to the novels.
let hazard=48;
const inkLine=(x,y,u,v,style='')=>`<path class="trace ${style}" d="M${x} ${y} L${u} ${v}"/>`;
function dot(x,y,r,cls=''){
 return `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
}
const mapKeys={
 '重建地球':'l/earth','行商内战':'b/2','骡入侵':'p/mule','计划恢复':'term/8','迁都争议':'b/6','采矿站':'l/mercury','速必敌的轨迹':'p/speedy','鲍尔':'p/powell','硒矿池':'l/mercury','地球':'l/earth','索拉利':'l/solaria','奥罗拉':'l/aurora','新家园':'term/4','星云众王国':'b/13','川陀':'l/trantor','银河':'term/7','银河帝国':'term/6','端点星':'l/terminus','录好的影像':'term/11','衰落后的黑暗期':'term/8','三万年':'term/8','一千年':'term/8','基地':'b/1','科瑞尔':'l/korell','安纳克里昂':'l/anacreon','里欧思':'p/riose','骡':'p/mule','计划预期':'term/8','第一基地':'l/terminus','第二基地':'term/13','盖娅':'l/gaia','崔维兹':'p/trevize','月球':'l/moon','预言':'term/8','起源？':'p/pelorat'
};
function caption(x,y,zh,en,a='middle',cls=''){
 const w=lang==='en'?en:zh;
 const href=mapKeys[zh];
 const textElement=`<text x="${x}" y="${y}" text-anchor="${a}" class="${cls}">${w}${lang==='bi'?`<tspan x="${x}" dy="15">${en}</tspan>`:''}</text>`;
 if(!href)return textElement;
 const [kind,id]=href.split('/');
 const info={term:terms,p:bios,l:worlds,b:volumes}[kind][id];
 const wide=Math.max(52,Math.max(zh.length*17,en.length*9)+14);
 return `<a href="${url(kind,id)}" tabindex="0" class="mapTerm" aria-label="${safe(text(info[0],info[1]))}"><title>${safe(text(info[0],info[1]))}</title><rect fill="transparent" x="${x-(a==='middle'?wide/2:a==='end'?wide-6:6)}" y="${y-21}" width="${wide}" height="${lang==='bi'?43:32}"/>${textElement}</a>`;
}
function planetMark(x,y,r,on=true){
 return dot(x,y,r,on?'lightDot':'darkDot')+dot(x,y,r+6,on?'ring':'faint')+dot(x,y,r+11,'faint');
}
function trackShip(path,s=4){
 return `<path class="trace path" d="${path}" marker-end="url(#arr)"/>`+(reduced?'':`<circle r="4" class="lightDot"><animateMotion path="${path}" dur="${s}s" repeatCount="indefinite"/></circle>`);
}
function diagram(id,idx){
 const field=join(Array.from({length:80},(_,i)=>dot(5+i*139%540,3+i*i*7%283,i%7?.75:1.35,'dust')));
 const paper=`<defs>
 <pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(46)"><path stroke="#eee" stroke-width="1.5" d="M0 0V5"/></pattern>
 <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5 0 10Z" fill="#fff"/></marker></defs>`;
 let body='';
 if(id===1){
  const r=62+hazard*.52,human=idx===2;
  body=`<g id="mine">${[36,58,80,102,124].map(r=>dot(333,140,r,'faint')).join('')}
  <circle id="gas" cx="333" cy="140" r="${r-13}" fill="url(#lines)" opacity=".33"/>
  ${dot(333,140,27,'darkDot')}${caption(333,lang==='bi'?136:145,'硒','Se','middle','bigText')}
  ${inkLine(358,128,452,60)}${caption(456,49,'硒矿池','Selenium','middle')}
  <circle id="orbitRing" cx="333" cy="140" r="${r}" class="ring dotted"/>
  ${caption(45,66,'采矿站','Station','start')}
  <path d="M37 155h72m-67-1v-5a29 29 0 0 1 58 0v5zm29-34V93m-17 0h34M60 120v34m22-34v34" class="trace"/>
  ${dot(71,95,3,'lightDot')}
  ${human?trackShip('M333 48 Q218 46 141 136',2.4)+caption(147,185,'鲍尔','Powell')+`<path class="trace" d="M142 137v14m-8-9h16m-8 9-5 9m5-9 5 9"/>${dot(142,132,4,'lightDot')}`:
  `<g class="runner" style="transform-origin:333px 140px"><g id="runnerPos" transform="translate(333 ${140-r})">
   ${dot(0,0,12,'lightDot')}<g fill="black"><rect x="-7" y="-5" width="14" height="10" rx="2"/><path stroke="black" d="M0-4V-8"/></g>${dot(-3,0,1.5,'lightDot')}${dot(3,0,1.5,'lightDot')}</g></g>
  ${caption(136,233,'速必敌的轨迹','Speedy’s path')}
  <path class="trace" id="orbitLeader" d="M156 216L${333-r*.707} ${140+r*.707}"/>`}
  </g>`;
 }else if(id===2){
  const pts=[[102,143],[263,63],[327,189],[451,75]];
  const labels=[['地球','Earth'],['索拉利','Solaria'],['奥罗拉','Aurora'],['新家园','New worlds']];
  const active=[0,0,1,2,3][idx];
  body=dot(102,143,57,'faint')+dot(102,143,72,'faint')+dot(102,143,38,'hatch');
  for(let j=1;j<=3;j++){
   const [u,v]=pts[j],path=`M127 143 Q${u/2} ${v-45} ${u-18} ${v}`;
   body+=j<=active?trackShip(path):`<path class="faint dotted" d="${path}"/>`;
  }
  if(idx===1)body+=trackShip('M128 136 Q310 248 438 87');
  pts.forEach(([x,y],j)=>{body+=planetMark(x,y,j?9:19,j===active)+caption(x,y+(j?42:56),...labels[j])});
 }else if(id===3&&idx===3){
  body=dot(274,128,88,'faint')+planetMark(274,128,32,false)+caption(274,211,'重建地球','Rebuilding Earth');
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3+.22,x=Math.cos(a),y=Math.sin(a);
   body+=planetMark(274+212*x,128+115*y,6)+trackShip(`M${274+197*x} ${128+98*y}L${274+61*x} ${128+56*y}`);
  }
  body+=caption(274,265,'运入洁净土壤','Clean soil arrives');
 }else if(id===3){
  const captions=[['星云众王国','Kingdoms'],['川陀','Trantor'],['银河帝国','Empire']];
  [97,273,449].forEach((x,i)=>{
   const on=i===Math.min(2,idx);
   body+=dot(x,119,72,on?'ring':'faint');
   for(let j=0;j<7;j++){
    const xx=x+51*Math.cos(j*6.283/7),yy=119+51*Math.sin(j*6.283/7);
    if(j<i*3.5)body+=inkLine(x,119,xx,yy,on?'':'faint');
    body+=dot(xx,yy,5,j<i*3.5?'lightDot':'darkDot');
   }
   body+=planetMark(x,119,5+i*4,on)+caption(x,227,...captions[i]);
  });
 }else if(id===4){
  if(idx===2){
   body=caption(274,34,'谢顿计划','Seldon Plan')+trackShip('M274 63 Q175 63 134 115')+trackShip('M274 63 Q373 63 414 115');
   for(let i=0;i<2;i++){
    const x=i?414:134;
    body+=planetMark(x,142,12,!i)+caption(x,204,...(i?['第二基地','Second Foundation']:['第一基地','First Foundation']))+
      caption(x,255,...(i?['察觉并修正偏差','Correct deviations']:['保存科学知识','Preserve science']));
   }
  }else if(idx===3){
   body=caption(34,48,'衰落后的黑暗期','Time in darkness','start')+
    caption(34,110,'三万年','30,000 years','start')+caption(34,205,'一千年','1,000 years','start');
   for(let i=0;i<30;i++)body+=`<rect x="${34+i*16}" y="139" width="13" height="24" class="hatch"/>`;
   body+=`<rect x="34" y="231" width="13" height="24" class="lightDot"/>`;
  }else{
   const labels=idx<2?[['银河','Galaxy'],['川陀','Trantor']]:[['川陀','Trantor'],['端点星','Terminus']];
   for(let i=0;i<190;i++){
    let r=Math.sqrt(i)*6.9;
    body+=dot(133+Math.cos(i*2.4)*r,135+Math.sin(i*2.4)*r*.78,i%6?1.1:2.7,'dust');
   }
   body+=dot(132,135,101,'faint')+planetMark(132,135,12)+caption(132,257,...labels[0]);
   if(idx<2){
    for(let i=0;i<5;i++)body+=`<ellipse cx="404" cy="135" rx="91" ry="${18+i*7}" transform="rotate(${i*35} 404 135)" class="ring"/>`;
    body+=trackShip(idx===0?'M310 135L159 135':'M159 135L310 135');
   }else{
    body+=dot(406,135,80,'faint')+planetMark(406,135,15)+trackShip('M157 135 Q274 40 385 135');
    if(idx===5)body+=caption(266,64,'录好的影像','Recordings');
   }
   body+=caption(405,257,...labels[1]);
  }
 }else if(id===5){
  if(idx===3){
   body=planetMark(105,130,38)+planetMark(436,130,38,false)+caption(105,217,'基地','Foundation')+caption(436,217,'科瑞尔','Korell')+inkLine(162,130,239,130)+inkLine(306,130,380,130)+caption(272,88,'零件断供','Parts cut off')+inkLine(259,113,288,145)+inkLine(259,145,288,113);
  }else{
   const loc=[[270,37],[455,133],[270,228],[85,133]];
   body+=dot(270,133,65,'faint')+caption(270,173,'端点星','Terminus');
   for(let i=0;i<4;i++){
    const [x,y]=loc[i];
    if(idx===1&&i!==1)body+=trackShip(`M${x} ${y} Q${x*1.14-32} 20 412 119`);
    if(idx===2)body+=inkLine(x,y,270,133,'dotted');
    body+=planetMark(x,y,10,i===1||idx===1)+caption(x+(i===0?-32:0),y+(i===0?5:37),...([['王国','Kingdom'],['安纳克里昂','Anacreon'],['王国','Kingdom'],['王国','Kingdom']][i]),i===0?'end':'middle');
   }
   body+=idx===0?trackShip('M428 133 L297 133'):idx===2?caption(365,100,'断电','Power off'):'';
   body+=planetMark(270,133,12);
  }
 }else if(id===6||id===7&&idx===0){
  const alt=idx>1||id===7, corrected=idx===5||id===7;
  const expected=id===7?['迁都争议','Capital debate']:idx===2?['行商内战','Trader revolt']:['计划预期','Prediction'];
  const actual=corrected?['计划恢复','Back on course']:idx===2?['骡入侵','Mule invades']:alt?['实际走向','Observed']:idx?['帝国败退','Empire retreats']:['将军的挑战','The challenge'];
  body=`<path class="faint" d="M44 32V242H509 M44 171H505M44 98H505"/><g class="forecast"><path d="M48 216 C185 202 239 97 484 78" class="ring dotted"/>
  ${caption(483,44,...expected,'end')}</g>
  <g class="observed">${trackShip(!alt?'M48 217 C185 202 239 97 484 78':corrected?'M48 217 Q172 201 216 152 C290 163 358 263 484 79':'M48 217 Q172 201 216 152 C290 163 369 224 484 206')}
  ${caption(483,corrected?237:alt?183:127,...actual,'end')}</g>
  ${planetMark(216,152,5)}
  ${caption(218,116,alt?'骡':'里欧思',alt?'The Mule':'Riose')}`;
 }else{
  if(idx===1){
   [['第一基地','First Foundation'],['第二基地','Second Foundation'],['盖娅','Gaia']].forEach(([z,e],i)=>{
    const x=94+i*180;body+=inkLine(274,68,x,175)+planetMark(x,175,14)+caption(x,222,z,e);
   });body+=caption(274,33,'崔维兹','Trevize')+dot(274,68,5,'lightDot');
  }else{
   for(let i=0;i<50;i++){
    const x=277+Math.cos(i*2.4)*(124+44*Math.sin(i*3.5)),y=131+Math.sin(i*2.4)*(89+24*Math.cos(i*4.2));
    body+=dot(x,y,i%3?2:3,'dust');
    if(idx===3&&i%4===0)body+=inkLine(x,y,277,131,'faint');
   }
   body+=dot(277,131,57,'faint')+dot(277,131,84,'faint')+planetMark(277,131,idx>=4?21:9);
   body+=caption(277,186,idx>=4?'地球':idx===0?'预言':'起源？',idx>=4?'Earth':idx===0?'Prediction':'Origin?');
   if(idx>=4)body+=dot(348,89,7,'lightDot')+caption(354,64,'月球','Moon');
   if(idx===5)body+=trackShip('M139 238Q50 193 19 58');
  }
 }
 return `<svg class="sketch" viewBox="0 0 548 300" role="group" aria-label="${safe(text(...threads[id-1].steps[idx].slice(1,3)))}">${paper}${field}${body}</svg>`;
}
