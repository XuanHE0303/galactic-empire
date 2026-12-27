'use strict';
// Edition-specific, plain-text only. No HTML, executable content or links are retained.
const Edition=(()=>{
 const ranges=[0,65,104,144,189,206,234,262,278,303,327,354,367,396,423,452];
 const starts=[null,5,69,108,148,193,210,238,266,282,307,331,358,371,400,427];
 const ends=[null,62,101,141,186,203,231,259,275,300,324,351,364,393,420,449];
 function validate(parts){
  if(!Array.isArray(parts)||parts.length!==geEdition.sizes.length)throw Error('edition');
  for(let i=0;i<parts.length;i++){
   const a=parts[i],[rows,units]=geEdition.sizes[i];
   if(!Array.isArray(a)||a.length!==rows||a.some(v=>!Array.isArray(v)||!['p','q','s','h'].includes(v[0])||typeof v[1]!=='string')||a.reduce((n,v)=>n+v[1].length,0)!==units)throw Error('part '+i);
  }
 }
 const tidy=s=>s.trim().replace(/\s+/g,' ').replace(/([一二三四五六七八九十]+[篇章])\s*/,'$1　');
 function index(parts){
  validate(parts);
  const result=[null];
  for(let n=1;n<=15;n++){
   const rows=[],toc=[],offset={},first=starts[n],last=ends[n];
   let chars=0;
   function add(title,group=0){
    toc.push({title:tidy(title),start:rows.length,group,subs:[]});
   }
   for(let p=ranges[n-1];p<ranges[n];p++){
    const data=parts[p];if(!data.length)continue;
    offset[p]=rows.length;
    if(p<first||p>last){
     let t=p===0?'全套目录':data[0][1].includes('图书在版编目')?'出版信息':data[0][1].includes('目录')?'原书目录':p===ranges[n]-1?'系列书目':'出版附页';
     add(t,p<first?-1:1);
    }else{
     const a=data[0][1], isHead=data[0][0]==='h'||p===407;
     const sub=(n===1||n===4||n===5)&&/^\d/.test(a);
     const linked=(n===2||n===3)&&[71,84,110,122].includes(p);
     if(p===331||p===358)add(n===11?'机器人学三大法则与献词':'献词与机器人学三大法则');
     else if(isHead&&!sub&&!linked){
      const both=(n===7||n===12)&&/^第.+篇/.test(a)&&data[1]?.[0]==='h';
      add(both?a+' · '+data[1][1]:a);
     }
    }
    data.forEach(([type,raw],k)=>{
     const pos=rows.length;
     const head=type==='h'||(p===407&&k===0);
     if(n===12&&k>1&&head&&/^第.+章/.test(raw))add(raw);
     const ch=toc.at(-1);
     if(pos>ch.start&&head&&!ch.group&&!(k===1&&[7,12].includes(n)&&pos===ch.start+1&&/^第.+章/.test(raw)))ch.subs.push([pos,tidy(raw)]);
     rows.push({type:head?'h':type,raw,p,k,c:toc.length-1,chars});
     if(!ch.group)chars+=raw.length;
    });
   }
   toc.forEach((v,i)=>{v.end=toc[i+1]?.start??rows.length});
   const start=toc.find(t=>t.group===0).start;
   const end=toc.findLast(t=>t.group===0).end;
   result.push({n,rows,toc,start,end,offset,chars});
  }
  return result;
 }
 // Parse only the fixed XHTML spine of this edition. Bound both archive size and inflation.
 function xmlText(s){
  if(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(s))throw Error('xml');
  const doc=new DOMParser().parseFromString(s,'application/xml');
  const body=doc.getElementsByTagNameNS('*','body')[0];
  if(!body||doc.querySelector('parsererror'))throw Error('xml');
  const list=[];
  function walk(el,depth){
   if(depth>24)throw Error('nesting');
   let str='';
   function flush(){
    const out=str.trim();str='';if(!out)return;
    const cl=el.getAttribute('class')||'';
    list.push([/^h[234]$/.test(el.localName)?'h':cl==='kaiti1'?'s':cl.startsWith('kaiti')?'q':'p',out]);
   }
   for(const child of el.childNodes){
    if(child.nodeType===1&&['div','p','h2','h3','h4'].includes(child.localName)){flush();walk(child,depth+1)}
    else if([1,3,4].includes(child.nodeType))str+=child.textContent;
   }
   flush();
  }
  walk(body,0);return list;
 }
 async function extract(file,report){
  if(!file||file.size>32*1024*1024||file.size<22)throw Error('size');
  const bytes=await file.arrayBuffer(), view=new DataView(bytes), utf=new TextDecoder('utf-8',{fatal:true});
  const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true);
  let end=bytes.byteLength-22;
  while(end>=Math.max(0,bytes.byteLength-65557)&&u32(end)!==0x06054b50)end--;
  if(end<0||u32(end)!==0x06054b50||u16(end+10)>1600)throw Error('zip');
  const entries=new Map();
  let cursor=u32(end+16),sum=0;
  for(let j=0;j<u16(end+10);j++){
   if(u32(cursor)!==0x02014b50)throw Error('zip');
   const name=utf.decode(bytes.slice(cursor+46,cursor+46+u16(cursor+28)));
   if(/^text\/part\d{4}\.html$/.test(name)){
    const local=u32(cursor+42),mode=u16(cursor+10),length=u32(cursor+20),size=u32(cursor+24);
    if(u32(local)!==0x04034b50||(u16(cursor+8)&1)||![0,8].includes(mode)||size>450000||(sum+=size)>16000000)throw Error('entry');
    const start=local+30+u16(local+26)+u16(local+28);
    entries.set(name,{start,length,size,mode});
   }
   cursor+=46+u16(cursor+28)+u16(cursor+30)+u16(cursor+32);
  }
  if(entries.size!==452)throw Error('edition');
  const parts=[];
  for(let i=0;i<452;i++){
   const {start,length,size,mode}=entries.get('text/part'+String(i).padStart(4,'0')+'.html');
   let raw=new Uint8Array(bytes,start,length);
   if(mode===8){
    const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    const target=new Uint8Array(size);let used=0;
    for(;;){
     const {done,value}=await stream.read();if(done)break;
     if(used+value.length>size){await stream.cancel();throw Error('overflow')}
     target.set(value,used);used+=value.length;
    }
    if(used!==size)throw Error('size');raw=target;
   }
   if(raw.length!==size)throw Error('size');
   parts.push(xmlText(utf.decode(raw)));
   if(i%24===0){report?.(Math.round(i/452*100));await new Promise(resolve=>setTimeout(resolve,0))}
  }
  validate(parts);
  return parts;
 }
 function store(task,parts=null){
  return new Promise((resolve,reject)=>{
   const request=indexedDB.open('galactic-library-'+location.pathname.replace(/index\.html$/,''),1);
   request.onupgradeneeded=()=>request.result.createObjectStore('texts');
   request.onerror=()=>reject(request.error);
   request.onblocked=()=>reject(Error('blocked'));
   request.onsuccess=()=>{
    const db=request.result,tx=db.transaction('texts',task==='get'?'readonly':'readwrite'),box=tx.objectStore('texts');
    const op=task==='put'?box.put(parts,'cn-v1'):task==='delete'?box.delete('cn-v1'):box.get('cn-v1');
    tx.oncomplete=()=>{db.close();resolve(op.result)};
    tx.onabort=()=>{db.close();reject(tx.error)};
   };
  });
 }
 async function load(){
  try{
   const parts=await store('get');
   if(parts)return {books:index(parts),type:'import'};
  }catch{}
  return null;
 }
 return {index,extract,store,load};
})();
