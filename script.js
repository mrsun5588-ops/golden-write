const $=s=>document.querySelector(s);
const editor=$('#editor'),paper=$('#paper'),tray=$('#tray');
const defaults=[
 ['حماس','s1','#ff6b35','#f7418f'],
 ['فضول','s2','#7b2ff7','#2b86ff'],
 ['تشويق','s3','#0f9b8e','#2de2a6'],
 ['مفاجأة','s4','#e63946','#ff9a3c'],
 ['إثارة','s5','#3a0ca3','#b5179e'],
 ['وااو','s6','#00a8e8','#6a4cff']
];
const palette=[['#ff6b35','#f7418f'],['#7b2ff7','#2b86ff'],['#0f9b8e','#2de2a6'],['#e63946','#ff9a3c'],['#3a0ca3','#b5179e'],['#00a8e8','#6a4cff']];

const SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
const IC={
 pin:SV+'<path d="M9 3h6l-1 6 3 3v1.5H7V12l3-3z"/><path d="M12 13.5V21"/></svg>',
 pen:SV+'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
 trash:SV+'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
 flame:SV+'<path d="M12 3s5.5 4.2 5.5 9.5a5.5 5.5 0 0 1-11 0C6.5 10 8 8.7 8.8 7.5c.6 1.6 1.6 2.4 2.7 2.7C11.4 7.6 11.3 5.3 12 3z"/></svg>',
 ask:SV+'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8M12 17h.01"/></svg>',
 clap:SV+'<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M3 10l3-6h4l-3 6M10 10l3-6h4l-3 6M17 10l3-6"/></svg>',
 gift:SV+'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2.500 0-4.500-1-4.500-2.800S10 3 12 8c2-5 4.500-3.800 4.500-2.300S14.500 8 12 8z"/></svg>',
 bolt:SV+'<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/></svg>',
 spark:SV+'<path d="M12 3l1.8 5.2L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/><path d="M19 15l.7 1.800 1.800.7-1.800.7L19 20l-.7-1.800-1.800-.7 1.800-.7z"/></svg>',
 heart:SV+'<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/></svg>',
 smile:SV+'<circle cx="12" cy="12" r="9"/><path d="M8.500 14c1 1.500 2.200 2 3.500 2s2.500-.5 3.500-2M9 9.500h.01M15 9.500h.01"/></svg>',
 drop:SV+'<path d="M12 3.500s6 6 6 10.500a6 6 0 0 1-12 0C6 9.500 12 3.500 12 3.500z"/></svg>',
 star:SV+'<path d="M12 3.500l2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/></svg>',
 eye:SV+'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/></svg>',
 tag:SV+'<path d="M3.500 12.500V4.500h8l9 9-8 8z"/><circle cx="8" cy="9" r="1"/></svg>'
};
const ICMAP=[[/حماس|نار|حار|قوة|طاقة/,'flame'],[/فضول|سؤال|ليش|كيف|؟|\?|غريب/,'ask'],[/تشويق|فيلم|ترقب|مشهد|سينما|حلقة/,'clap'],[/مفاجأ|هدية|جائزة|عيد/,'gift'],[/إثارة|اثارة|صدمة|سرعة|برق|فجأة/,'bolt'],[/وااو|واو|رائع|جميل|ممتاز|سحر/,'spark'],[/حب|قلب|عشق|شوق/,'heart'],[/ضحك|فرح|مرح|سعاد|ابتسام|نكتة/,'smile'],[/حزن|بكاء|دمع|وجع|ألم|الم/,'drop'],[/مهم|نجم|تميز|خاص/,'star'],[/انتبه|شوف|نظر|لاحظ|عين/,'eye']];
function setIcon(el){
  const lb=el.querySelector('.lb');if(!lb)return;
  let ic=el.querySelector('.ic');if(!ic){ic=document.createElement('span');ic.className='ic';el.insertBefore(ic,el.firstChild)}
  const t=lb.textContent,m=ICMAP.find(r=>r[0].test(t));
  ic.innerHTML=IC[m?m[1]:'tag'];
}
function makeChip(label,shape,c1,c2){
  const el=document.createElement('span');
  el.className='chip '+shape;el.dataset.shape=shape;el.dataset.c1=c1;el.dataset.c2=c2;
  el.style.setProperty('--c1',c1);el.style.setProperty('--c2',c2);
  el.contentEditable='false';
  el.innerHTML='<span class="ic"></span><span class="lb"></span><i class="ed">✎</i><i class="x">×</i>';
  el.querySelector('.lb').textContent=String(label).replace(/[\s\u200d\ufe0f]*\p{Extended_Pictographic}[\p{Extended_Pictographic}\s\u200d\ufe0f]*$/u,'')||'زر';
  setIcon(el);
  return el;
}
function cloneChip(el){return makeChip(el.querySelector('.lb').textContent,el.dataset.shape,el.dataset.c1,el.dataset.c2)}

function editLabel(chip){
  const lb=chip.querySelector('.lb');
  lb.contentEditable='true';lb.focus();
  const r=document.createRange();r.selectNodeContents(lb);
  const s=getSelection();s.removeAllRanges();s.addRange(r);
  const done=()=>{lb.contentEditable='false';if(!lb.textContent.trim())lb.textContent='زر';lb.removeEventListener('blur',done)};
  lb.addEventListener('blur',done);
  lb.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lb.blur()}};
}

// tray
defaults.forEach(d=>tray.appendChild(makeChip(...d)));
const add=document.createElement('span');add.className='chip add';add.textContent='＋ زر جديد';
tray.appendChild(add);
add.onclick=()=>{
  const i=tray.querySelectorAll('.chip:not(.add)').length;
  const c=palette[i%6],sh='s'+((i%6)+1);
  const ch=makeChip('زر جديد 🌟',sh,c[0],c[1]);
  tray.insertBefore(ch,add);editLabel(ch);
};

// drag
let drag=null;
function caretAt(x,y){
  if(document.caretRangeFromPoint)return document.caretRangeFromPoint(x,y);
  if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(!p)return null;const r=document.createRange();r.setStart(p.offsetNode,p.offset);return r}
  return null;
}
// أقرب موضع نص: دايمًا بعد الكلمة اللي تحت الإصبع (أو بعد زر/عنصر)، ما يوقف وسط كلمة
function snapRange(x,y){
  const rect=editor.getBoundingClientRect();
  const sp=c=>/[\s\u200B\u00A0]/.test(c);
  const endR=()=>{const q=document.createRange();q.selectNodeContents(editor);q.collapse(false);return q};
  if(!(x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom))return endR();
  let r=caretAt(x,y);
  if(!r||!editor.contains(r.startContainer))return endR();
  const el0=r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentElement;
  const blk=el0&&el0.closest&&el0.closest('.chip,.tk,.dr,.gw');
  if(blk&&editor.contains(blk)){r.setStartAfter(blk);r.collapse(true);return r}
  if(r.startContainer.nodeType===3){
    const t=r.startContainer,len=t.data.length;let o=r.startOffset;
    while(o>0&&sp(t.data[o-1]))o--;
    if(o===0)while(o<len&&sp(t.data[o]))o++;
    while(o<len&&!sp(t.data[o]))o++;
    // أول كلمة في الورقة: إذا الإصبع في نصفها الأول، ضع الزر قبلها
    {
      let ws=o;while(ws>0&&!sp(t.data[ws-1]))ws--;
      if(o>ws){
        const pre=document.createRange();pre.setStart(editor,0);pre.setEnd(t,ws);
        const fr=pre.cloneContents();
        if(!fr.textContent.replace(/[\s​ ]/g,'')&&!fr.querySelector('.chip,.tk,.dr,.gw')){
          const wr=document.createRange();wr.setStart(t,ws);wr.setEnd(t,o);
          const b=wr.getBoundingClientRect();
          const rtl=getComputedStyle(editor).direction==='rtl';
          if(y>=b.top-6&&y<=b.bottom+6&&(rtl?x>b.left+b.width/2:x<b.left+b.width/2))o=ws;
        }
      }
    }
    r.setStart(t,o);r.collapse(true);
  }
  return r;
}
function caretRect(r){
  const rtl=getComputedStyle(editor).direction==='rtl';
  const c=r.startContainer,o=r.startOffset;let b=null;
  const ch=(n,i)=>{const q=document.createRange();q.setStart(n,i);q.setEnd(n,i+1);return q.getBoundingClientRect()};
  if(c.nodeType===3&&o>0)b=ch(c,o-1);
  else if(c.nodeType===1){
    const n=c.childNodes[o-1];
    if(n&&n.nodeType===1)b=n.getBoundingClientRect();
    else if(n&&n.nodeType===3&&n.data.length)b=ch(n,n.data.length-1);
  }
  if(!b||(!b.width&&!b.height)){const q=r.getClientRects()[0];return q?{x:q.left,top:q.top,h:q.height}:null}
  return{x:rtl?b.left:b.right,top:b.top,h:b.height};
}
const dropInd=document.createElement('div');
dropInd.style.cssText='position:fixed;z-index:998;width:5px;border-radius:2px;pointer-events:none;display:none;background:linear-gradient(180deg,#fff4cf,#d3bc8e);box-shadow:0 0 10px 2px rgba(255,214,120,.95)';
document.body.appendChild(dropInd);
function showInd(r){
  const c=r&&caretRect(r);
  if(!c){dropInd.style.display='none';return}
  dropInd.style.display='block';dropInd.style.left=(c.x-1.5)+'px';dropInd.style.top=(c.top-2)+'px';dropInd.style.height=(c.h+4)+'px';
}
// مكان مؤقت حيّ: النص ينفتح له فراغ بحجم الزر في المكان اللي بينزل فيه
let ph=null;
function rmPh(){if(ph){ph.remove();ph=null;editor.normalize()}}
function placePh(x,y,w){
  rmPh();
  const rect=editor.getBoundingClientRect();
  dropInd.style.display='none';
  if(!(x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom))return;
  const r=snapRange(x,y);
  ph=document.createElement('span');ph.className='dph';ph.contentEditable='false';
  ph.style.width=(w||70)+'px';
  r.insertNode(ph);
}
// الزر يتحرك بحرية بأي مكان بالورقة، وعند الترك يلتصق بأقرب موضع نص
function overPaper(x,y){const p=paper.getBoundingClientRect();return x>=p.left&&x<=p.right&&y>=p.top&&y<=p.bottom}
function clampXY(x,y){const r=editor.getBoundingClientRect();return[Math.max(r.left+6,Math.min(r.right-6,x)),Math.max(r.top+6,Math.min(r.bottom-6,y))]}
function insertAt(chip,x,y,pre){
  const r=pre||snapRange(x,y);
  const sp=document.createTextNode('\u200B ');
  r.insertNode(sp);r.insertNode(chip);
}
document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('.chip'))e.preventDefault()});
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.chip'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{
  const chip=e.target.closest('.chip');
  if(!chip||chip.classList.contains('add'))return;
  if(e.target.closest('.ed')||e.target.closest('.x'))return;
  const lb=chip.querySelector('.lb');
  if(lb.contentEditable==='true')return;
  drag={chip,inEditor:editor.contains(chip),sx:e.clientX,sy:e.clientY,ghost:null};
  try{chip.setPointerCapture(e.pointerId)}catch(_){}
});
document.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<2)return;
    const g=cloneChip(drag.chip);g.classList.add('fgh');document.body.appendChild(g);drag.ghost=g;drag.w=Math.max(60,g.offsetWidth);
    drag.chip.style.opacity='.35';
    getSelection().removeAllRanges();
  }
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
  {
    const er=editor.getBoundingClientRect();
    if(e.clientX>=er.left&&e.clientX<=er.right){
      if(e.clientY<er.top+36&&e.clientY>=er.top-10)editor.scrollTop-=10;
      else if(e.clientY>er.bottom-36&&e.clientY<=er.bottom+10)editor.scrollTop+=10;
    }
    if(overPaper(e.clientX,e.clientY)){const c=clampXY(e.clientX,e.clientY);showInd(snapRange(c[0],c[1]))}else dropInd.style.display='none';
  }
  e.preventDefault();
},{passive:false});
document.addEventListener('pointerup',e=>{
  if(!drag)return;
  const d=drag;drag=null;
  d.chip.style.opacity='';
  if(!d.ghost)return;
  d.ghost.remove();dropInd.style.display='none';rmPh();
  const nc=cloneChip(d.chip);
  const over=overPaper(e.clientX,e.clientY);
  const cp=clampXY(e.clientX,e.clientY);
  if(d.inEditor){
    d.chip.style.opacity='';
    if(over){const pre=snapRange(cp[0],cp[1]);d.chip.remove();insertAt(nc,0,0,pre)}
    else if(!tray.contains(document.elementFromPoint(e.clientX,e.clientY)))d.chip.remove();
  }else if(over){insertAt(nc,cp[0],cp[1])}
});
document.addEventListener('pointercancel',()=>{dropInd.style.display='none';rmPh();if(drag){drag.ghost&&drag.ghost.remove();drag.chip.style.opacity='';drag=null}});

// edit / delete
document.addEventListener('dblclick',e=>{const c=e.target.closest('.chip');if(c&&!c.classList.contains('add')){editLabel(c)}});
document.addEventListener('click',e=>{
  const ed=e.target.closest('.ed');if(ed)return editLabel(ed.closest('.chip'));
  const x=e.target.closest('.x');if(x&&editor.contains(x))x.closest('.chip').remove();
});
// show pencil/x
const st=document.createElement('style');
st.textContent='#tray .chip .ed{display:inline-flex}#editor .chip .x{display:inline-flex}';
document.head.appendChild(st);

// كلمات خاصة: مهمة ← دائرة ماسية، مسودة ← أيقونة تفتح ورقة صغيرة
/* ===== غيّر أسماء الأوامر من هنا: 'اسمك الجديد':'الاسم الأصلي' (بدون ة، اكتب ه) =====
   الأصلية: مهمه مسوده تنبيه تاريخ تحفيز عنوان خطه ترتيب خلفيه */
const ALIAS={'هدف':'مهمه'};
const spNorm=w=>w.replace(/[ةه]/g,'ه').replace(/[أإآ]/g,'ا');
function special(w){const x=spNorm(ALIAS[spNorm(w)]||w);return x==='مهمه'||x==='task'?'task':(x==='مسوده'||x==='draft'?'draft':null)}
function makeSpecial(kind){
  const el=document.createElement('span');el.contentEditable='false';
  if(kind==='task'){el.className='tk';el.setAttribute('role','checkbox');el.setAttribute('aria-checked','false');el.setAttribute('aria-label','مهمة')}
  else{el.className='dr';el.setAttribute('role','button');el.setAttribute('aria-label','مسودة')}
  return el;
}
// auto-convert typed word to button
const norm=s=>s.replace(/[\u200B\u00A0]/g,'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
editor.addEventListener('input',e=>{
  if(e.inputType!=='insertText'||!e.data||!/^\s$/.test(e.data))return;
  const sel=getSelection();if(!sel.rangeCount)return;
  const node=sel.anchorNode,off=sel.anchorOffset;
  if(!node||node.nodeType!==3||!editor.contains(node))return;
  const m=node.data.slice(0,off).match(/(\S+)\s$/);if(!m)return;
  const w=norm(m[1]);if(!w)return;
  const kind=special(w);
  const src=kind?null:[...tray.querySelectorAll('.chip:not(.add)')].find(c=>norm(c.querySelector('.lb').textContent)===w);
  if(!kind&&!src)return;
  const start=off-m[0].length,end=start+m[1].length;
  const r=document.createRange();r.setStart(node,start);r.setEnd(node,end);r.deleteContents();
  const chip=kind?makeSpecial(kind):cloneChip(src);r.insertNode(chip);
  const nx=chip.nextSibling,c=document.createRange();
  if(nx&&nx.nodeType===3){c.setStart(nx,Math.min(1,nx.length))}else{c.setStartAfter(chip)}
  c.collapse(true);sel.removeAllRanges();sel.addRange(c);
});

// tray controls
const ts=$('#ts');
function trayMax(){return Math.max(0,tray.scrollWidth-tray.clientWidth)}
tray.addEventListener('scroll',()=>{const m=trayMax();ts.value=m?Math.abs(tray.scrollLeft)/m*1000:0});
ts.addEventListener('input',()=>{const m=trayMax();const rtl=getComputedStyle(tray).direction==='rtl';tray.scrollLeft=(rtl?-1:1)*ts.value/1000*m});
$('#tl').onclick=()=>tray.scrollBy({left:-180,behavior:'smooth'});
$('#tr').onclick=()=>tray.scrollBy({left:180,behavior:'smooth'});

// notes
const notes=[];
let zTop=20;
function openNote(anchor){
  const n=document.createElement('div');n.className='note';
  n.innerHTML='<div class="nh"><span>'+IC.pin+' ملاحظة</span><button class="nc" title="إغلاق">✕</button></div><div class="nt" contenteditable="true" spellcheck="false"></div><button class="mb" title="فتح الملاحظة">'+IC.pin+'</button>';
  const off=notes.length*18;
  n.style.top=(30+off)+'px';n.style.left=(20+off)+'px';n.style.zIndex=++zTop;
  paper.appendChild(n);notes.push(n);
  n.querySelector('.nc').onclick=()=>n.classList.add('mini');
  const mb=n.querySelector('.mb');
  mb.onclick=()=>{if(Date.now()-(n._mvt||0)<350)return;n.classList.remove('mini');n.style.zIndex=++zTop;n.querySelector('.nt').focus()};
  let md=null;
  mb.addEventListener('pointerdown',e=>{md={x:e.clientX,y:e.clientY,l:n.offsetLeft,t:n.offsetTop,m:0};mb.setPointerCapture(e.pointerId);n.style.zIndex=++zTop});
  mb.addEventListener('pointermove',e=>{if(!md)return;const dx=e.clientX-md.x,dy=e.clientY-md.y;if(!md.m&&Math.hypot(dx,dy)<6)return;md.m=1;
    n.style.left=Math.max(0,Math.min(paper.clientWidth-n.offsetWidth,md.l+dx))+'px';n.style.top=Math.max(0,Math.min(paper.clientHeight-n.offsetHeight,md.t+dy))+'px'});
  mb.addEventListener('pointerup',()=>{if(md&&md.m)n._mvt=Date.now();md=null});
  const h=n.querySelector('.nh');let o=null;
  h.addEventListener('pointerdown',e=>{if(e.target.closest('.nc,.nd'))return;h.setPointerCapture(e.pointerId);n.style.zIndex=++zTop;o={x:e.clientX-n.offsetLeft,y:e.clientY-n.offsetTop}});
  h.addEventListener('pointermove',e=>{if(!o)return;
    const x=Math.max(0,Math.min(paper.clientWidth-n.offsetWidth,e.clientX-o.x));
    const y=Math.max(0,Math.min(paper.clientHeight-n.offsetHeight,e.clientY-o.y));
    n.style.left=x+'px';n.style.top=y+'px'});
  h.addEventListener('pointerup',()=>{o=null});
  if(!anchor){
    const nd=document.createElement('button');nd.className='nd';nd.innerHTML=IC.trash;nd.title='حذف الملاحظة';
    h.insertBefore(nd,h.querySelector('.nc'));let tm;
    nd.onclick=()=>{
      if(nd.dataset.s){clearTimeout(tm);n.remove();const i=notes.indexOf(n);if(i>-1)notes.splice(i,1);updateBadge();return}
      nd.dataset.s=1;nd.textContent='تأكيد الحذف';nd.classList.add('sure');
      tm=setTimeout(()=>{nd.dataset.s='';nd.innerHTML=IC.trash;nd.classList.remove('sure')},2500)};
  }
  n.querySelector('.nt').focus();
  updateBadge();
  if(anchor){
    n.querySelector('.nh span').innerHTML=IC.pen+' مسودة';
    n.querySelector('.nc').onclick=()=>{n.style.display='none'};
    const del=document.createElement('button');del.className='nc';del.innerHTML=IC.trash;del.title='حذف المسودة';
    del.style.cssText='margin-inline-start:auto;margin-inline-end:6px;font-size:12px';
    n.querySelector('.nh').insertBefore(del,n.querySelector('.nc'));
    del.onclick=()=>{const ic=editor.querySelector('.dr[data-nid="'+anchor.dataset.nid+'"]');if(ic)ic.remove();removeOrphans()};
    const pr=paper.getBoundingClientRect(),ar=anchor.getBoundingClientRect();
    n.style.left=Math.max(0,Math.min(paper.clientWidth-n.offsetWidth,ar.left-pr.left+ar.width/2-n.offsetWidth/2))+'px';
    n.style.top=Math.max(0,Math.min(paper.clientHeight-n.offsetHeight,ar.bottom-pr.top+8))+'px';
  }
  return n;
}
function updateBadge(){
  const c=0;
  const b=$('#badge');b.textContent=c;b.style.display=c?'flex':'none';
}
$('#noteBtn').onclick=()=>openNote();
const draftNotes={};let nidc=0;
function openDraft(icon){
  let id=icon.dataset.nid;if(!id){id=icon.dataset.nid='d'+(++nidc)}
  const n=draftNotes[id];
  if(n&&n.isConnected){
    if(n.style.display==='none'){n.style.display='';n.style.zIndex=++zTop;n.querySelector('.nt').focus()}
    else n.style.display='none';
    return;
  }
  draftNotes[id]=openNote(icon);
}
editor.addEventListener('beforeinput',e=>{
  if(e.inputType!=='deleteContentBackward'||devOn)return;
  const sel=getSelection();if(!sel.rangeCount||!sel.isCollapsed)return;
  const n=sel.anchorNode,o=sel.anchorOffset,zw=/^\u200B*$/;
  let prev=null;
  if(n.nodeType===3){if(zw.test(n.data.slice(0,o)))prev=n.previousSibling}
  else prev=n.childNodes[o-1]||null;
  while(prev&&prev.nodeType===3&&zw.test(prev.data))prev=prev.previousSibling;
  if(prev&&prev.nodeType===1&&prev.matches('.tk,.dr,.chip')){e.preventDefault();prev.remove()}
});
function removeOrphans(){
  for(const id in draftNotes){
    if(!editor.querySelector('.dr[data-nid="'+id+'"]')){const n=draftNotes[id];if(n){n.remove();const i=notes.indexOf(n);if(i>-1)notes.splice(i,1)}delete draftNotes[id]}
  }
}
new MutationObserver(removeOrphans).observe(editor,{childList:true,subtree:true});
editor.addEventListener('click',e=>{
  const t=e.target.closest('.tk');
  if(t){const d=t.classList.toggle('done');t.setAttribute('aria-checked',d?'true':'false');return}
  const d=e.target.closest('.dr');
  if(d)openDraft(d);
});

// تطوير: كتابة بنص ذهبي في أي مكان
const gl=document.createElement('div');gl.id='gl';paper.appendChild(gl);
editor.addEventListener('scroll',()=>{gl.style.transform='translateY('+(-editor.scrollTop)+'px)'});
const devBtn=$('#devBtn'),cancelBtn=$('#cancelBtn'),hintEl=$('#hint'),hint0=hintEl.textContent;
let devOn=false,snap=null,gd=null;
function setDev(on){
  devOn=on;document.body.classList.toggle('dev',on);if(!on)deselectW();
  editor.contentEditable=on?'false':'true';
  devBtn.textContent=on?'✅ تم تطوير':'🪄 تطوير';
  cancelBtn.style.display=on?'':'none';
  hintEl.textContent=on?'اضغط في أي مكان واكتب بنص ألماسي 💎 • اضغط ✥ مرة واحدة فيظهر شريط تحريك تحت، حرّك فيه بدون ما يغطي إصبعك النص • ثم اضغط «تم تطوير»':hint0;
  if(on){document.querySelectorAll('.gspark').forEach(x=>x.remove());document.querySelectorAll('.gbox.reveal').forEach(x=>x.classList.remove('reveal'));snap={e:editor.innerHTML,g:gl.innerHTML};getSelection().removeAllRanges()}
}
function newBox(x,y){
  const pr=paper.getBoundingClientRect(),X=Math.max(x,pr.left+130);
  const w=document.createElement('div');w.className='gw';w.contentEditable='false';
  w.style.right=(pr.right-X)+'px';w.style.top=(y-pr.top+editor.scrollTop-18)+'px';w.style.maxWidth=(X-pr.left-8)+'px';
  w.innerHTML='<span class="gh" contenteditable="false">✥</span><div class="gbox draft" contenteditable="true" spellcheck="false"></div>';
  gl.appendChild(w);w.querySelector('.gbox').focus();
}
function overlapsText(rc,w){
  const hit=r=>r.width>1&&r.height>1&&r.left<rc.right-4&&r.right>rc.left+4&&r.top<rc.bottom-4&&r.bottom>rc.top+4;
  const wk=document.createTreeWalker(editor,NodeFilter.SHOW_TEXT);let n;
  while((n=wk.nextNode())){
    if(!n.data.replace(/[\u200B\s]/g,'')||(w&&w.contains(n)))continue;
    const r=document.createRange();r.selectNodeContents(n);
    for(const q of r.getClientRects())if(hit(q))return true;
  }
  for(const c of editor.querySelectorAll('.chip,.gw,.tk,.dr'))if(c!==w&&!(w&&w.contains(c))&&hit(c.getBoundingClientRect()))return true;
  return false;
}
function inlineize(w,rc){
  const er0=editor.getBoundingClientRect();
  const cx=Math.max(er0.left+4,Math.min(er0.right-4,rc.right-8));
  const cy=Math.max(er0.top+4,Math.min(er0.bottom-4,rc.top+rc.height/2));
  const fallback=()=>{const q=document.createRange();q.selectNodeContents(editor);q.collapse(false);return q};
  const fix=q=>{
    const el=q.startContainer.nodeType===1?q.startContainer:q.startContainer.parentElement;
    const blk=el&&el.closest&&el.closest('.chip,.gw,.tk,.dr');
    if(blk&&blk!==w){q.setStartAfter(blk);q.collapse(true)}
    return q;
  };
  const put=q=>{
    w.classList.add('in');w.style.right='';w.style.top='';w.style.maxWidth='';
    const sp=document.createTextNode('\u200B ');
    q.insertNode(sp);q.insertNode(w);
    w._sp=sp;
  };
  // هل المؤشر بعد آخر كلمة (تحت النص أو بعد نهاية آخر سطر)؟ إذا نعم: ضعه في النهاية
  let atEnd=false;
  {
    const all=document.createRange();all.selectNodeContents(editor);
    const rs=[...all.getClientRects()].filter(q=>q.width>0&&q.height>1);
    const lr=rs[rs.length-1];
    if(lr){
      const rtl=getComputedStyle(editor).direction==='rtl';
      if(cy>lr.bottom+7||(cy>=lr.top-7&&(rtl?cx<lr.left:cx>lr.right)))atEnd=true;
    }
  }
  if(atEnd){put(fix(fallback()));return}
  w.style.pointerEvents='none';
  let r=caretAt(cx,cy);
  w.style.pointerEvents='';
  if(!r||!editor.contains(r.startContainer))r=fallback();
  // إذا وقع المؤشر وسط كلمة، ارجع لبداية الكلمة عشان الكلمة كلها تروح بعد النص المتطور
  // (وإذا كان عند نهاية الكلمة، خله هناك: يعني بعدها)
  if(r.startContainer.nodeType===3){
    const t=r.startContainer;let o=r.startOffset;
    const sp=c=>/[\s\u200B\u00A0]/.test(c);
    if(o>0&&o<t.data.length&&!sp(t.data[o-1])&&!sp(t.data[o])){
      while(o>0&&!sp(t.data[o-1]))o--;
      r.setStart(t,o);r.collapse(true);
    }
  }
  const lineOf=q=>{const c=q.getClientRects()[0];return c&&c.height>1?c.top+c.height/2:cy};
  r=fix(r);
  const ly=lineOf(r);
  put(r);
  const rr=w.getBoundingClientRect();
  // إذا ما كفى المكان في آخر السطر فنزل للسطر اللي بعده: رجّعه لبداية نفس السطر
  if(Math.abs(rr.top+rr.height/2-ly)>22){
    w.remove();if(w._sp)w._sp.remove();editor.normalize();
    let q=caretAt(er0.right-21,ly);
    if(!q||!editor.contains(q.startContainer))q=fallback();
    put(fix(q));
  }
}
function settle(w){
  if(!w.isConnected||w.classList.contains('in'))return;
  const rc=w.getBoundingClientRect();
  if(overlapsText(rc,w))inlineize(w,rc);
}
editor.addEventListener('click',e=>{
  if(!devOn||e.target.closest('.chip,.gw,.tk,.dr'))return;
  deselectW();newBox(e.clientX,e.clientY);
});
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('.gbox');
  if(!devOn||!b||!b.classList.contains('done'))return;
  b.classList.remove('done');b.classList.add('draft');b.contentEditable='true';b.focus();
  const r=document.createRange();r.selectNodeContents(b);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);
});
document.addEventListener('focusout',e=>{
  const b=e.target.closest&&e.target.closest('.gbox');
  if(devOn&&b&&!b.textContent.trim()&&!gd)b.closest('.gw').remove();
});
document.addEventListener('paste',e=>{
  if(e.target.closest&&e.target.closest('.gbox')){e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text'))}
});
document.addEventListener('pointerdown',e=>{
  const h=e.target.closest&&e.target.closest('.gh');if(!devOn||!h)return;
  const w=h.closest('.gw'),rc=w.getBoundingClientRect();
  gd={w,offX:rc.right-e.clientX,offY:rc.top-e.clientY,h:rc.height,sx:e.clientX,sy:e.clientY,moved:false};
  e.preventDefault();
});
document.addEventListener('pointermove',e=>{
  if(!gd)return;
  const w=gd.w;
  if(!gd.moved){
    if(Math.hypot(e.clientX-gd.sx,e.clientY-gd.sy)<5)return;
    gd.moved=true;
  }
  // الحركة محصورة بمواضع النص فقط: يطلع من مكانه ويدخل أقرب موضع بين الكلمات
  if(w._sp){w._sp.remove();w._sp=null}
  w.remove();w.classList.remove('in');editor.normalize();
  inlineize(w,{right:e.clientX+gd.offX,top:e.clientY+gd.offY,height:gd.h});
  e.preventDefault();
},{passive:false});
document.addEventListener('pointerup',()=>{if(!gd)return;const g=gd;gd=null;if(g.moved){g.w._anim=true;settle(g.w)}selectW(g.w)});
document.addEventListener('pointercancel',()=>{gd=null});
// ضغطة مطوّلة على النص المتطور ← تظهر سلة بالأسفل، وإذا أفلتّه عليها ينحذف
const trashEl=document.createElement('div');trashEl.id='trashZone';trashEl.innerHTML=IC.trash;document.body.appendChild(trashEl);
let hold=null,holdEnd=0;
const trashHit=(x,y)=>{const r=trashEl.getBoundingClientRect();return Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2))<r.width*.9};
function holdCancel(){
  if(!hold)return;
  clearTimeout(hold.t);if(hold.g)hold.g.remove();
  if(hold.w)hold.w.style.opacity='';
  trashEl.classList.remove('on','hot');hold=null;
}
document.addEventListener('pointerdown',e=>{
  if(!devOn||gd)return;
  const w=e.target.closest&&e.target.closest('.gw');
  if(!w||e.target.closest('.gh'))return;
  holdCancel();
  const h=hold={w,pid:e.pointerId,sx:e.clientX,sy:e.clientY,cx:e.clientX,cy:e.clientY,on:false,g:null};
  h.t=setTimeout(()=>{
    if(hold!==h)return;
    h.on=true;
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    getSelection().removeAllRanges();
    const g=w.cloneNode(true);g.classList.add('hg');
    g.querySelectorAll('.gh').forEach(x=>x.remove());
    const b=g.querySelector('.gbox');if(b){b.contentEditable='false';b.classList.remove('draft','reveal')}
    document.body.appendChild(g);h.g=g;
    g.style.left=h.cx+'px';g.style.top=h.cy+'px';
    w.style.opacity='.3';
    trashEl.classList.add('on');trashEl.classList.toggle('hot',trashHit(h.cx,h.cy));
    try{w.setPointerCapture(h.pid)}catch(_){}
    if(navigator.vibrate)navigator.vibrate(30);
  },450);
});
document.addEventListener('pointermove',e=>{
  if(!hold)return;
  hold.cx=e.clientX;hold.cy=e.clientY;
  if(!hold.on){if(Math.hypot(e.clientX-hold.sx,e.clientY-hold.sy)>10)holdCancel();return}
  hold.g.style.left=e.clientX+'px';hold.g.style.top=e.clientY+'px';
  trashEl.classList.toggle('hot',trashHit(e.clientX,e.clientY));
  e.preventDefault();
},{passive:false});
document.addEventListener('pointerup',e=>{
  if(!hold)return;
  const h=hold,w=h.w,del=h.on&&trashHit(e.clientX,e.clientY);
  if(h.on)holdEnd=Date.now();
  holdCancel();
  if(del&&w.isConnected){
    if(w._sp&&w._sp.parentNode)w._sp.remove();
    if(selW===w)deselectW();
    w.remove();editor.normalize();
  }
});
document.addEventListener('pointercancel',holdCancel);
document.addEventListener('contextmenu',e=>{if(hold&&hold.on)e.preventDefault()});
document.addEventListener('click',e=>{if(Date.now()-holdEnd<500){e.stopPropagation();e.preventDefault()}},true);
function devFinish(){
  const anim=[];
  document.querySelectorAll('.gw').forEach(w=>{
    const b=w.querySelector('.gbox');
    if(!b.textContent.trim()){w.remove();return}
    if(b.classList.contains('draft')||w._anim){anim.push(b);w._anim=false}
    b.contentEditable='false';b.classList.remove('draft');b.classList.add('done');
  });
  gl.querySelectorAll('.gw').forEach(settle);
  if(document.activeElement)document.activeElement.blur();
  setDev(false);
  requestAnimationFrame(()=>anim.forEach(burst));
}
function burst(b){
  b.classList.remove('reveal');void b.offsetWidth;b.classList.add('reveal');
  setTimeout(()=>b.classList.remove('reveal'),1200);
  const w=b.closest('.gw');if(!w)return;
  const icons=['✨','✦','✧','💎','⭐'];
  for(let i=0;i<9;i++){
    const sp=document.createElement('span');sp.className='gspark';sp.textContent=icons[i%icons.length];
    const a=Math.random()*Math.PI*2,d=40+Math.random()*50;
    sp.style.setProperty('--dx',Math.cos(a)*d*1.4+'px');sp.style.setProperty('--dy',Math.sin(a)*d+'px');
    sp.style.animationDelay=(Math.random()*0.15)+'s';
    w.appendChild(sp);setTimeout(()=>sp.remove(),1200);
  }
}
function devCancel(){
  if(snap){editor.innerHTML=snap.e;gl.innerHTML=snap.g}
  if(document.activeElement)document.activeElement.blur();
  setDev(false);
}

// شريط تحريك النص المتطور
const mv=$('#mv'),mvs=$('#mvs');let selW=null;
const isSp=c=>/[\s\u200B\u00A0]/.test(c);
function getSlots(){
  const out=[];
  let r=document.createRange();r.setStart(editor,0);r.collapse(true);out.push(r);
  const wk=document.createTreeWalker(editor,NodeFilter.SHOW_TEXT);let n;
  while((n=wk.nextNode())){
    if(n.parentElement.closest('.chip,.gw,.tk,.dr'))continue;
    const d=n.data;if(!d.replace(/[\u200B\s]/g,''))continue;
    for(let o=0;o<d.length;o++){
      if(isSp(d[o]))continue;
      if(o===0||isSp(d[o-1])){const q=document.createRange();q.setStart(n,o);q.collapse(true);out.push(q)}
    }
  }
  const e=document.createRange();e.selectNodeContents(editor);e.collapse(false);out.push(e);
  return out;
}
function detachW(w){
  const m=document.createRange();m.setStartBefore(w);m.collapse(true);
  if(w._sp&&w._sp.parentNode)w._sp.remove();
  w.remove();editor.normalize();return m;
}
function placeInline(w,q){
  w.classList.add('in');w.style.right='';w.style.top='';w.style.maxWidth='';
  const sp=document.createTextNode('\u200B ');
  q.insertNode(sp);q.insertNode(w);w._sp=sp;
}
function deselectW(){
  if(selW)selW.classList.remove('sel');
  selW=null;mv.classList.remove('on');$('#ctl').style.display='';
}
function selectW(w){
  if(!devOn||!w||!w.isConnected)return;
  if(selW&&selW!==w)selW.classList.remove('sel');
  selW=w;w.classList.add('sel');
  let slots,idx=0;
  if(w.classList.contains('in')){
    const m=detachW(w);slots=getSlots();
    idx=slots.filter(q=>m.comparePoint(q.startContainer,q.startOffset)<0).length;
    idx=Math.min(idx,slots.length-1);
    placeInline(w,slots[idx]);
  }else{
    slots=getSlots();
    const rc=w.getBoundingClientRect(),cx=rc.left+rc.width/2,cy=rc.top+rc.height/2;let best=1e9;
    slots.forEach((q,i)=>{
      const b=q.getClientRects()[0]||q.startContainer.parentElement.getBoundingClientRect();
      const d=Math.hypot(b.left-cx,b.top+b.height/2-cy);if(d<best){best=d;idx=i}
    });
  }
  mvs.max=slots.length-1;mvs.value=idx;
  mv.classList.add('on');$('#ctl').style.display='none';
}
function mvSet(i){
  const w=selW;if(!w||!w.isConnected)return;
  if(w.classList.contains('in'))detachW(w);
  const s=getSlots();i=Math.max(0,Math.min(s.length-1,i));
  placeInline(w,s[i]);
  mvs.max=s.length-1;mvs.value=i;w._anim=true;
  w.scrollIntoView({block:'nearest',inline:'nearest'});
}
mvs.addEventListener('input',()=>mvSet(+mvs.value));
$('#mvp').onclick=()=>mvSet(+mvs.value-1);
$('#mvn').onclick=()=>mvSet(+mvs.value+1);
$('#mvx').onclick=deselectW;
const trBtn=$('#trBtn');
trBtn.onclick=()=>{
  const on=document.body.classList.toggle('tr-on');
  trBtn.classList.toggle('on',on);
  trBtn.textContent=on?'🎛️ إخفاء':'🎛️ الأزرار';
  if(on)tray.dispatchEvent(new Event('scroll'));
};
devBtn.onclick=()=>devOn?devFinish():setDev(true);
cancelBtn.onclick=devCancel;
const menuBtn=$('#menuBtn'),menuPop=$('#menuPop');
const setMenu=o=>{menuPop.hidden=!o;menuBtn.setAttribute('aria-expanded',o)};
menuBtn.onclick=e=>{e.stopPropagation();setMenu(menuPop.hidden)};
menuPop.addEventListener('click',e=>{if(e.target.closest('button'))setMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#menuPop'))setMenu(false)});

// الكتاب والأوراق
const book=$('#book'),pgA=$('#pgA'),pgB=$('#pgB'),spreadEl=$('#spread'),PER=4;
const papers=[{title:'الورقة الأولى',html:'',gl:'',notes:[],drafts:{}}];let cur=0,sp=0;
const ar=n=>n.toLocaleString('ar-EG');
function stash(){const p=papers[cur];p.html=editor.innerHTML;p.gl=gl.innerHTML;p.notes=notes.splice(0);p.drafts={};for(const k in draftNotes){p.drafts[k]=draftNotes[k];delete draftNotes[k]}p.notes.forEach(n=>n.remove())}
function load(i){cur=i;const p=papers[i];editor.innerHTML=p.html;gl.innerHTML=p.gl;p.notes.forEach(n=>{paper.appendChild(n);notes.push(n)});Object.assign(draftNotes,p.drafts);editor.scrollTop=0;gl.style.transform=''}
function go(i){if(i!==cur){stash();load(i)}book.classList.remove('on')}
function addPaper(t){papers.push({title:t,html:'',gl:'',notes:[],drafts:{}});go(papers.length-1)}
function delPaper(i){
  if(papers.length<2)return;
  if(i===cur){notes.splice(0).forEach(n=>n.remove());for(const k in draftNotes)delete draftNotes[k];papers.splice(i,1);load(Math.max(0,i-1))}
  else{papers.splice(i,1);if(i<cur)cur--}
  renderBook();
}
const bkEdit=$('#bkEdit'),bkIn=bkEdit.querySelector('input');let editCb=null;
function openEdit(v,cb){bkIn.value=v;editCb=cb;bkEdit.hidden=false;bkIn.focus();bkIn.select()}
function closeEdit(){bkEdit.hidden=true;editCb=null}
$('#bkOk').onclick=()=>{const t=bkIn.value.trim(),f=editCb;closeEdit();if(t&&f)f(t)};
$('#bkNo').onclick=closeEdit;
bkIn.onkeydown=e=>{if(e.key==='Enter')$('#bkOk').onclick();if(e.key==='Escape')closeEdit()};
function editRib(b,it){openEdit(it.p.title,t=>{it.p.title=t;renderBook()})}
function ribbon(it){
  const b=document.createElement('div');
  if(it.add){
    b.className='rb add';b.textContent='＋ ورقة جديدة';
    b.onclick=()=>openEdit('',addPaper);
    return b;
  }
  const c=palette[it.i%6];
  b.className='rb'+(it.i===cur?' cur':'');b.style.setProperty('--c1',c[0]);b.style.setProperty('--c2',c[1]);
  b.innerHTML='<span class="rt"></span><i class="re" title="تعديل الاسم">✎</i><i class="rx">×</i>';b.firstChild.textContent=it.p.title;
  b.onclick=()=>{if(Date.now()-(spreadEl._sw||0)<350)return;go(it.i)};
  b.querySelector('.re').onclick=e=>{e.stopPropagation();editRib(b,it)};
  const x=b.lastChild;if(papers.length<2)x.style.display='none';
  x.onclick=e=>{e.stopPropagation();if(x.dataset.s)return delPaper(it.i);x.dataset.s=1;x.textContent='حذف؟';x.classList.add('sure');setTimeout(()=>{x.dataset.s='';x.textContent='×';x.classList.remove('sure')},2500)};
  return b;
}
function renderBook(){
  const items=papers.map((p,i)=>({p,i}));items.push({add:1});
  const per=PER*2,n=Math.ceil(items.length/per);sp=Math.max(0,Math.min(sp,n-1));
  pgA.textContent='';pgB.textContent='';
  items.slice(sp*per,sp*per+per).forEach((it,k)=>(k<PER?pgA:pgB).appendChild(ribbon(it)));
  pgA.dataset.n=ar(sp*2+1);pgB.dataset.n=ar(sp*2+2);
  $('#bkPrev').disabled=sp<=0;$('#bkNext').disabled=sp>=n-1;
  $('#bkInfo').textContent=ar(sp+1)+' / '+ar(n);
}
function flip(d){
  const n=Math.ceil((papers.length+1)/(PER*2));
  if(spreadEl._f||sp+d<0||sp+d>=n)return;spreadEl._f=1;
  const out=d>0?pgB:pgA,inn=d>0?pgA:pgB,a=d>0?90:-90;
  out.style.transformOrigin=d>0?'right center':'left center';
  inn.style.transformOrigin=d>0?'left center':'right center';
  out.style.zIndex=2;
  out.animate([{transform:'rotateY(0)'},{transform:'rotateY('+a+'deg)'}],{duration:230,easing:'ease-in'}).onfinish=()=>{
    sp+=d;renderBook();out.style.zIndex='';
    inn.animate([{transform:'rotateY('+(-a)+'deg)'},{transform:'rotateY(0)'}],{duration:260,easing:'ease-out'}).onfinish=()=>{spreadEl._f=0};
  };
}
let swX=null;const bkw=$('#bkwrap');
bkw.addEventListener('pointerdown',e=>{swX=e.clientX});
bkw.addEventListener('pointerup',e=>{
  if(swX===null)return;const dx=e.clientX-swX;swX=null;
  if(Math.abs(dx)>60){spreadEl._sw=Date.now();flip(dx>0?1:-1)}
});
bkw.addEventListener('pointercancel',()=>{swX=null});
$('#backBtn').onclick=()=>{if(devOn)devFinish();sp=Math.floor(cur/(PER*2));renderBook();closeEdit();book.classList.add('on')};
$('#bkClose').onclick=()=>{closeEdit();book.classList.remove('on')};
$('#bkNext').onclick=()=>flip(1);$('#bkPrev').onclick=()=>flip(-1);

// ===== الحفظ التلقائي =====
const SKEY='goldenPaper.v1';let saveOff=false,lastSave='';
const noteData=n=>({x:n.style.left,y:n.style.top,h:n.querySelector('.nt').innerHTML,m:n.classList.contains('mini'),d:n.style.display==='none'});
const clean=h=>h.replace(/<span class="dph"[^>]*><\/span>/g,'').replace(/<span class="gspark"[^>]*>[^<]*<\/span>/g,'').replace(/(class="[^"]*?)\s+reveal(?=[\s"])/g,'$1');
function packP(title,html,gl,list,drafts){
  const dv=Object.values(drafts),dd={};
  for(const k in drafts)dd[k]=noteData(drafts[k]);
  return{title,html:clean(html),gl:clean(gl),notes:list.filter(n=>!dv.includes(n)).map(noteData),drafts:dd};
}
function snapshot(){
  return{v:1,cur,nid:nidc,
    tray:[...tray.querySelectorAll('.chip:not(.add)')].map(c=>[c.querySelector('.lb').textContent,c.dataset.shape,c.dataset.c1,c.dataset.c2]),
    ps:papers.map((p,i)=>i===cur?packP(p.title,editor.innerHTML,gl.innerHTML,notes,draftNotes):packP(p.title,p.html,p.gl,p.notes,p.drafts))};
}
function mkNote(nd,anchor){
  const n=openNote(anchor);
  n.style.left=nd.x;n.style.top=nd.y;n.querySelector('.nt').innerHTML=nd.h;
  n.classList.toggle('mini',!!nd.m);n.style.display=nd.d?'none':'';
  if(document.activeElement)document.activeElement.blur();
  return n;
}
function loadSaved(){
  const raw=localStorage.getItem(SKEY);if(!raw)return;
  const d=JSON.parse(raw);if(!d||!Array.isArray(d.ps)||!d.ps.length)return;
  localStorage.setItem(SKEY+'.bak',raw);
  if(Array.isArray(d.tray)&&d.tray.length){tray.querySelectorAll('.chip:not(.add)').forEach(c=>c.remove());d.tray.forEach(t=>tray.insertBefore(makeChip(...t),add))}
  nidc=d.nid||0;
  const c=Math.max(0,Math.min(d.cur|0,d.ps.length-1));
  papers.length=0;
  d.ps.forEach((s,i)=>{
    const p={title:s.title||'ورقة',html:s.html||'',gl:s.gl||'',notes:[],drafts:{}};
    const mk=(nd,a)=>{const n=mkNote(nd,a);if(i!==c){n.remove();notes.splice(notes.indexOf(n),1)}return n};
    (s.notes||[]).forEach(nd=>p.notes.push(mk(nd)));
    for(const k in (s.drafts||{})){
      const a={dataset:{nid:k},getBoundingClientRect:()=>({left:0,right:0,top:0,bottom:0,width:0,height:0})};
      const n=mk(s.drafts[k],a);p.drafts[k]=n;p.notes.push(n);
    }
    papers.push(p);
  });
  cur=c;const p=papers[c];
  editor.innerHTML=p.html;gl.innerHTML=p.gl;
  Object.assign(draftNotes,p.drafts);p.notes=[];p.drafts={};
}
function saveNow(){
  if(saveOff||devOn)return;
  try{const j=JSON.stringify(snapshot());if(j!==lastSave){localStorage.setItem(SKEY,j);lastSave=j}}catch(e){}
}
try{loadSaved()}catch(e){saveOff=true;console.error(e)}
setInterval(saveNow,1500);
addEventListener('pagehide',saveNow);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});;
// ===== الأصوات =====
(()=>{
let ac=null,on=true;
try{on=localStorage.getItem('goldenPaper.sound')!=='0'}catch(e){}
const ctx=()=>{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C()}if(ac.state==='suspended')ac.resume();return ac};
const out=(a,pan)=>{const g=a.createGain();let n=g;if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan||0;g.connect(p);n=p}n.connect(a.destination);return g};
function tone(f,d,o={}){const a=ctx();if(!a)return;const t=a.currentTime+(o.at||0),g=out(a,o.pan),os=a.createOscillator();
 os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);
 const v=o.v||.18;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 os.connect(g);os.start(t);os.stop(t+d+.05)}
const bell=(f,o={})=>{tone(f,1.1,{v:.16,...o});tone(f*2.76,.55,{v:.05,...o});tone(f*5.4,.25,{v:.025,...o})};
function swish(o={}){const a=ctx();if(!a)return;const t=a.currentTime,d=o.d||.22,n=a.createBuffer(1,a.sampleRate*d,a.sampleRate),b=n.getChannelData(0);
 for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=n;
 const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(o.f1||1200,t);f.frequency.exponentialRampToValueAtTime(o.f2||3800,t+d);
 const g=out(a,o.pan);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v||.22,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);
 s.connect(f);f.connect(g);s.start(t)}
const seq=(fs,step,fn)=>fs.forEach((f,i)=>fn(f,i*step));
const P=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5];
const S={
 menuBtn:()=>{tone(520,.16,{to:880,type:'triangle'});bell(1046,{at:.06,v:.1})},
 sndBtn:()=>bell(1318),
 trBtn:()=>seq([659.25,987.77],.08,(f,t)=>tone(f,.3,{at:t,type:'triangle'})),
 noteBtn:()=>{tone(300,.12,{to:200,type:'triangle',v:.25});tone(900,.2,{at:.05,v:.08})},
 devBtn:()=>{seq([392,587.33,783.99],.07,(f,t)=>tone(f,.25,{at:t,type:'triangle'}));swish({d:.25,f1:800,f2:2500,v:.1})},
 cancelBtn:()=>seq([523.25,392],.09,(f,t)=>tone(f,.25,{at:t,type:'triangle'})),
 backBtn:()=>{swish({d:.3,f1:600,f2:2200});bell(440,{at:.1,v:.12})},
 bkClose:()=>{swish({d:.3,f1:2500,f2:500});bell(329.6,{at:.05,v:.12})},
 tl:()=>swish({d:.14,pan:-.8,v:.14}),tr:()=>swish({d:.14,pan:.8,v:.14}),
 mvp:()=>tone(760,.07,{to:560,type:'square',v:.07}),
 mvn:()=>tone(560,.07,{to:760,type:'square',v:.07}),
 mvx:()=>bell(1174.7),
 bkOk:()=>seq([523.25,659.25,783.99,1046.5],.07,(f,t)=>bell(f,{at:t,v:.1})),
 bkNo:()=>tone(320,.22,{to:210,type:'triangle',v:.2}),
 nc:()=>tone(420,.1,{to:300,type:'triangle',v:.2}),
 mb:()=>tone(520,.12,{to:900,type:'triangle',v:.2}),
 add:()=>seq([1046.5,1318.5,1568,2093],.06,(f,t)=>tone(f,.35,{at:t,v:.1})),
 re:()=>tone(1500,.04,{type:'square',v:.06}),
 del:()=>{tone(180,.18,{to:90,type:'triangle',v:.3})}
};
const fb=el=>{const s=(el.textContent||el.getAttribute('aria-label')||el.title||'')+el.className;let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;bell(P[h%P.length],{v:.1})};
function play(el){
 if(el.classList.contains('chip')){
  if(el.classList.contains('add'))return S.add();
  const i=[...el.parentNode.querySelectorAll('.chip:not(.add)')].indexOf(el);bell(P[(i<0?0:i)%P.length]);return}
 if(el.classList.contains('re'))return S.re();
 if(el.classList.contains('nc'))return S.nc();
 if(el.classList.contains('mb'))return S.mb();
 if(el.classList.contains('bkf'))return;
 if(/حذف/.test(el.textContent)||el.classList.contains('nd'))return S.del();
 (S[el.id]||(()=>fb(el)))()}
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest&&e.target.closest('button,.chip');if(!el)return;
 if(el.id==='sndBtn'){on=!on;try{localStorage.setItem('goldenPaper.sound',on?'1':'0')}catch(_){}
  el.textContent=on?'🔊 الصوت':'🔇 الصوت';if(on)S.sndBtn();return}
 if(on)play(el)},true);
const sb=document.getElementById('sndBtn');if(sb&&!on)sb.textContent='🔇 الصوت';
// صوت تقليب الصفحة (أزرار + سحب)
const _f=window.flip;
if(typeof _f==='function')window.flip=function(d){if(on)swish({d:.28,pan:d>0?-.6:.6,f1:d>0?900:3000,f2:d>0?3200:900});return _f.apply(this,arguments)};
})();;
(()=>{const up=r=>{(r.matches&&r.matches('.chip:not(.add)')?[r]:[]).concat([...(r.querySelectorAll?r.querySelectorAll('.chip:not(.add)'):[])]).forEach(c=>{if(!c.querySelector('.ic'))setIcon(c)})};
up(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1&&up(n)))).observe(document.body,{childList:true,subtree:true});
document.addEventListener('focusout',e=>{const c=e.target.closest&&e.target.closest('.chip:not(.add)');if(c)setIcon(c)});})();;
(()=>{
const E=document.getElementById('editor'),P=document.getElementById('paper'),ov=document.getElementById('ov'),box=ov.firstChild,fan=document.getElementById('fan'),fly=document.getElementById('fly');
const nz=s=>s.replace(/[​]/g,'').replace(/[ةه]/g,'ه').replace(/[أإآ]/g,'ا');
const STY={'ملكي':'s-royal','ناري':'s-fire','هادي':'s-calm','دفتر':'s-note','نيون':'s-neon','عادي':''};
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstChild};
const btn=(c,i,l)=>'<span class="'+c+'" contenteditable="false" role="button" aria-label="'+l+'">'+i+'</span>';
const row=()=>'<div class="row"><div class="tx" contenteditable="true" data-ph="خطوة…"></div><button data-a="up">▲</button><button data-a="dn">▼</button><button data-a="rm">×</button></div>';
const MAKE={
 'تنبيه':()=>alHTML(),
 'تاريخ':()=>dtHTML(''),
 'تحفيز':()=>moHTML(),
 'عنوان':()=>'<div class="bt"></div>',
 'خطه':()=>'<div class="bx pl" contenteditable="false"><div class="row">🧭<div contenteditable="true" data-ph="اسم مختصر للخطة"></div><button data-a="del">×</button></div><div class="row">🎯<div contenteditable="true" data-ph="هدفي…"></div></div><div class="steps">'+row()+'</div><button data-a="add">＋</button></div>',
 'ترتيب':()=>'<div class="bx ord" contenteditable="false"><div class="hd gd"><i class="gi"></i><span class="ht">اسحب للترتيب<small>اشخط يمين أو يسار للمسح</small></span></div><div class="tx" contenteditable="true" data-ph="اكتب هنا…"></div></div>'
};
function caret(n,o){const r=document.createRange();r.setStart(n,o);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r)}
// الأوامر المكتوبة
E.addEventListener('input',e=>{
 castle();
 const s=getSelection(),n=s.anchorNode,o=s.anchorOffset;
 if(!n||n.nodeType!==3||!E.contains(n)||n.parentElement.closest('.bx'))return;
 const b=n.data.slice(0,o);if(!/\s$/.test(b))return;
 let m=b.match(/(ستايل)\s+(\S+)\s$/);
 if(m&&nz(m[2]) in STY){
  const r=document.createRange();r.setStart(n,o-m[0].length);r.setEnd(n,o);r.deleteContents();
  const old=n.parentElement.closest('[class^="s-"]');
  if(old){r.setStartAfter(old);r.collapse(true)}
  const c=STY[nz(m[2])],t=document.createTextNode('​');
  if(c){const sp=document.createElement('span');sp.className=c;sp.appendChild(t);r.insertNode(sp)}else r.insertNode(t);
  return caret(t,1);
 }
 m=b.match(/(\S+)\s$/);if(!m)return;const w=nz(ALIAS[nz(m[1])]||m[1]);
 const r=document.createRange();r.setStart(n,o-m[0].length);r.setEnd(n,o);
 if(w==='مهمه'){r.deleteContents();const k=makeSpecial('task'),t=document.createTextNode('​ ');r.insertNode(t);r.insertNode(k);return caret(t,2)}
 if(w==='خلفيه'){r.deleteContents();localStorage.setItem('gp.castle',localStorage.getItem('gp.castle')==='1'?'0':'1');return castle()}
 if(!MAKE[w])return;
 r.deleteContents();const x=el(MAKE[w]()),t=document.createTextNode('​');r.insertNode(t);r.insertNode(x);if(x.classList.contains('bx'))t.data='\n\u200B';
 if(w==='عنوان'){x.appendChild(document.createTextNode('​'));caret(x.firstChild,1)}else{caret(t,1);const f=x.querySelector('[contenteditable=true]');if(f)f.focus()}
});
const show=h=>{box.className='';box.innerHTML=h;ov.hidden=false};
const close=()=>ov.hidden=true;
ov.onclick=e=>{if(e.target===ov)close()};
const say=(h,l,f)=>{show(h+'<br><button id="a">'+l+'</button><button id="z">إغلاق</button>');box.querySelector('#a').onclick=f;box.querySelector('#z').onclick=close};
// تاريخ: أيقونة تيفات + فقاعات دائرية + رسم الأرقام
const fmt=v=>v.slice(0,4)+' / '+v.slice(4,6)+' / '+v.slice(6);
const SV='<svg viewBox="0 0 24 24" fill="none" stroke="#2b3148" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M12 12.4l1.1 2.2 2.4.35-1.75 1.7.42 2.4L12 17.9l-2.17 1.15.42-2.4-1.75-1.7 2.4-.35z" fill="#2b3148" stroke="none"/></svg>';
const dtIn=v=>'<span class="di">'+SV+'</span>'+(/^\d{8}$/.test(v||'')?'<span class="dv">'+v.slice(0,4)+'<i>◆</i>'+v.slice(4,6)+'<i>◆</i>'+v.slice(6)+'</span>':'<span class="dv e">تاريخ</span>');
const dtHTML=v=>'<span class="xd dt" contenteditable="false" role="button" aria-label="تاريخ" data-r="2">'+dtIn(v)+'</span>';
const FP='M12 2.2c.9 3.6 5.2 5.6 5.2 10.6a5.2 5.2 0 0 1-10.4 0c0-2.1 1-3.4 2.2-4.5.1 2 .9 3 2 3.3-.7-3.7-.2-6.3 1-9.4z';
const moIn=()=>'<span class="di"><svg viewBox="0 0 24 24"><path d="'+FP+'" fill="#2b3148"/></svg></span><span class="dv e">تحفيز</span>';
const moHTML=()=>'<span class="xd mo" contenteditable="false" role="button" aria-label="تحفيز" data-r="2">'+moIn()+'</span>';
const alIn=()=>'<span class="di"><svg viewBox="0 0 24 24" fill="none" stroke="#2b3148" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" fill="#2b3148"/><path d="M10 21a2 2 0 0 0 4 0M12 3v2"/></svg></span><span class="dv e">تنبيه</span>';
const alHTML=()=>'<span class="xd al" contenteditable="false" role="button" aria-label="تنبيه" data-r="2">'+alIn()+'</span>';
const paint=x=>{x.dataset.r='2';if(x.classList.contains('mo')){x.className='xd mo';x.innerHTML=moIn()}else if(x.classList.contains('al')){x.className='xd al';x.innerHTML=alIn()}else x.innerHTML=dtIn(x.dataset.v)};
const upg=n=>{if(n.nodeType!==1)return;(n.matches('.dt,.mo,.al')?[n]:[]).concat([...n.querySelectorAll('.dt,.mo,.al')]).forEach(x=>{if(x.dataset.r!=='2')paint(x)})};
upg(E);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(upg))).observe(E,{childList:true,subtree:true});
const reco=(()=>{
const N=32;
const A=(cx,cy,rx,ry,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*Math.PI/180;return{x:cx+rx*Math.cos(t),y:cy+ry*Math.sin(t)}});
const Ln=(...p)=>{const o=[];for(let i=0;i<p.length-1;i++)for(let k=0;k<8;k++)o.push({x:p[i][0]+(p[i+1][0]-p[i][0])*k/8,y:p[i][1]+(p[i+1][1]-p[i][1])*k/8});o.push({x:p[p.length-1][0],y:p[p.length-1][1]});return o};
function rs(strokes){const pts=[];strokes.forEach((s,i)=>s.forEach(p=>pts.push({x:p.x,y:p.y,id:i})));
 let L=0;for(let i=1;i<pts.length;i++)if(pts[i].id===pts[i-1].id)L+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
 const I=L/(N-1),out=[pts[0]];let D=0;
 for(let i=1;i<pts.length;i++){if(pts[i].id!==pts[i-1].id)continue;let d=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
  while(D+d>=I&&d>0){const t=(I-D)/d,q={x:pts[i-1].x+t*(pts[i].x-pts[i-1].x),y:pts[i-1].y+t*(pts[i].y-pts[i-1].y),id:pts[i].id};out.push(q);pts[i-1]=q;d=Math.hypot(pts[i].x-q.x,pts[i].y-q.y);D=0}
  D+=d}
 while(out.length<N)out.push({...pts[pts.length-1]});return out.slice(0,N)}
function nm(p){let a=1e9,b=1e9,c=-1e9,e=-1e9;p.forEach(q=>{a=Math.min(a,q.x);b=Math.min(b,q.y);c=Math.max(c,q.x);e=Math.max(e,q.y)});const s=Math.max(c-a,e-b)||1;let cx=0,cy=0;p=p.map(q=>({x:(q.x-a)/s,y:(q.y-b)/s,id:q.id}));p.forEach(q=>{cx+=q.x;cy+=q.y});cx/=p.length;cy/=p.length;return p.map(q=>({x:q.x-cx,y:q.y-cy,id:q.id}))}
function cd(a,b,s){const m=a.length,u=new Array(m).fill(false);let sum=0,i=s;do{let mi=-1,md=1e9;for(let j=0;j<m;j++)if(!u[j]){const d=Math.hypot(a[i].x-b[j].x,a[i].y-b[j].y);if(d<md){md=d;mi=j}}u[mi]=true;sum+=(1-((i-s+m)%m)/m)*md;i=(i+1)%m}while(i!==s);return sum}
function gd(a,b){const st=Math.floor(Math.pow(a.length,.5));let m=1e9;for(let i=0;i<a.length;i+=st)m=Math.min(m,cd(a,b,i),cd(b,a,i));return m}
const TP=[
[0,[A(.3,.5,.3,.5,-90,270,24)]],
[1,[Ln([.3,0],[.3,1])]],[1,[Ln([.38,0],[.26,1])]],[1,[Ln([.1,.22],[.32,0],[.32,1])]],[1,[Ln([.1,.22],[.32,0],[.32,1]),Ln([.08,1],[.56,1])]],
[2,[A(.3,.27,.26,.26,180,390,12).concat(Ln([.52,.4],[.05,1],[.6,1]))]],[2,[A(.3,.27,.26,.26,180,360,10).concat(Ln([.56,.27],[.05,1],[.6,1]))]],
[3,[A(.28,.25,.26,.25,200,450,12).concat(A(.28,.75,.3,.25,270,520,12))]],
[4,[Ln([.5,1],[.5,0],[.05,.65],[.65,.65])]],[4,[Ln([.12,0],[.06,.6],[.62,.6]),Ln([.48,.05],[.48,1])]],[4,[Ln([.1,0],[.1,.6],[.6,.6]),Ln([.45,0],[.45,1])]],
[5,[Ln([.56,0],[.14,0],[.1,.46]).concat(A(.3,.72,.3,.28,235,500,12))]],[5,[Ln([.14,0],[.1,.46]).concat(A(.3,.72,.3,.28,235,500,12)),Ln([.56,0],[.14,0])]],
[6,[Ln([.52,0],[.2,.3],[.07,.7]).concat(A(.3,.72,.25,.28,180,540,16))]],[6,[Ln([.45,0],[.08,.72]).concat(A(.3,.72,.25,.28,180,540,16))]],
[7,[Ln([.05,0],[.6,0],[.25,1])]],[7,[Ln([.05,0],[.6,0],[.25,1]),Ln([.18,.5],[.5,.5])]],
[8,[A(.3,.25,.22,.25,0,360,16),A(.3,.75,.28,.25,0,360,16)]],
[9,[A(.3,.28,.25,.28,0,360,16).concat(Ln([.55,.28],[.5,1]))]],[9,[A(.3,.28,.25,.28,0,360,16).concat(Ln([.55,.28],[.5,.7],[.2,1]))]]
];
const TPL=TP.map(([d,s])=>({d,p:nm(rs(s))}));
function reco(strokes){const all=strokes.reduce((a,s)=>a.concat(s),[]);if(all.length<4)return null;let L=0;strokes.forEach(s=>{for(let i=1;i<s.length;i++)L+=Math.hypot(s[i].x-s[i-1].x,s[i].y-s[i-1].y)});if(L<30)return null;
 const c=nm(rs(strokes)),r=TPL.map(t=>({d:t.d,s:gd(c,t.p)})).sort((a,b)=>a.s-b.s),b=r[0],o=r.find(x=>x.d!==b.d);return{d:b.d,s:b.s,g:o.s-b.s}}
return reco;
})();

const dp=el('<div id="dp" hidden></div>');document.body.appendChild(dp);
const PN=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568,1760],ELM=['#7df9c9','#ffd25a','#c79bff','#a4e04f','#4cc2ff','#ff7a55','#a8e8ff'];
let AC;const blip=(f,d,v)=>{try{if(localStorage.getItem('goldenPaper.sound')==='0')return;const C=window.AudioContext||window.webkitAudioContext;AC=AC||new C();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+(d||.14));o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+(d||.14)+.05)}catch(e){}};
let S=null;
function closeP(){if(S){S.dead=1;clearTimeout(S.tm);removeEventListener('resize',S.rz)}S=null;dp.hidden=true;dp.innerHTML=''}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dp.hidden)closeP()});
dp.onclick=e=>{if(e.target===dp&&!S)closeP()};
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],MN=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
function card(x){
 const s=x.dataset.v,y=+s.slice(0,4),m=+s.slice(4,6),d=+s.slice(6),D=new Date(y,m-1,d),T=new Date(),n=Math.round((D-new Date(T.getFullYear(),T.getMonth(),T.getDate()))/864e5);
 const c=n===0?'⭐ اليوم':n===1?'غداً':n===-1?'أمس':n>0?'بعد '+n+' يوم':'قبل '+(-n)+' يوم';
 dp.hidden=false;dp.innerHTML='<div class="dcd"><small>◆ تاريخ محفوظ ◆</small><div class="wd">'+WD[D.getDay()]+'</div><div class="big">'+fmt(s)+'</div><div class="ar">'+d+' '+MN[m-1]+' '+y+'</div><div class="cd">'+c+'</div><div class="dpB"><button id="dcX">إغلاق</button><button id="dcR" class="dl">🗑 إزالة</button><button id="dcE" class="ok">✎ تعديل</button></div></div>';
 dp.querySelector('#dcX').onclick=closeP;
 dp.querySelector('#dcE').onclick=()=>{closeP();picker(x)};
 const r=dp.querySelector('#dcR');r.onclick=()=>{if(!r.dataset.s){r.dataset.s=1;r.textContent='متأكد؟';setTimeout(()=>{if(r.isConnected){delete r.dataset.s;r.textContent='🗑 إزالة'}},2500);return}delete x.dataset.v;paint(x);closeP()};
}
function date(x,edit){if(x.dataset.v&&!edit)card(x);else picker(x)}
function picker(x){
 const v=(x.dataset.v||'').padEnd(8,' ').split('').slice(0,8),sl=i=>'<span class="sl2" data-i="'+i+'"></span>';
 dp.hidden=false;
 dp.innerHTML='<canvas id="dpc"></canvas><div class="dpL"><div class="dpT">◆ التاريخ ◆</div><div class="dpP"><div class="dpG"><b>سنة</b><div class="dpS">'+[0,1,2,3].map(sl).join('')+'</div></div><i>◆</i><div class="dpG"><b>شهر</b><div class="dpS">'+[4,5].map(sl).join('')+'</div></div><i>◆</i><div class="dpG"><b>يوم</b><div class="dpS">'+[6,7].map(sl).join('')+'</div></div></div><div class="dpM"></div></div><div id="dpb"></div><div id="dpH"></div><div class="dpB"><button id="dpX">✕ إغلاق</button><button id="dpR">↺ مسح</button><button id="dpK" class="ok">✓ حفظ</button></div>';
 const cv=dp.querySelector('#dpc'),g=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),slots=[...dp.querySelectorAll('.sl2')],M=dp.querySelector('.dpM'),H=dp.querySelector('#dpH'),B=dp.querySelector('#dpb'),OK=dp.querySelector('#dpK');
 S={tr:[],pt:[],raw:[],cur:null,tgt:-1,frz:0,bs:[],cx:0,cy:0,R:100};const st=S;
 const msg=t=>{M.textContent=t||''},idle=()=>{H.innerHTML='<span>ارسم رقماً بإصبعك<br>أو المس فقاعة</span>'};
 const valid=()=>{const s=v.join(''),m=+s.slice(4,6),d=+s.slice(6);return /^\d{8}$/.test(s)&&m>=1&&m<=12&&d>=1&&d<=new Date(+s.slice(0,4),m,0).getDate()};
 const act=()=>st.tgt>=0?st.tgt:v.indexOf(' ');
 const refresh=()=>{const a=act();slots.forEach((e,i)=>{e.textContent=v[i].trim();e.classList.toggle('f',v[i]!==' ');e.classList.toggle('on',i===a)});OK.classList.toggle('rdy',valid())};
 const okD=(i,d)=>{if(i===4&&d>1)return'الشهر من 01 إلى 12';if(i===5){const t=v[4];if(t==='1'&&d>2||t==='0'&&d===0)return'الشهر من 01 إلى 12'}if(i===6&&d>3)return'اليوم من 01 إلى 31';if(i===7){const t=v[6];if(t==='0'&&d===0||t==='3'&&d>1)return'اليوم من 01 إلى 31'}return''};
 const fl=(i,c)=>{const e=slots[i];e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
 const put=(i,d)=>{const m=okD(i,d);if(m){fl(i,'bad');msg(m);blip(180,.2,.15);return}v[i]=String(d);st.tgt=-1;msg('');refresh();fl(i,'pop');blip(PN[d],.16,.14)};
 const add=d=>{const i=act();if(i<0){msg('الخانات ممتلئة — المس خانة لتعديلها');return}put(i,d)};
 const hub=(t,bad)=>{H.innerHTML='<big'+(bad?' style="color:#ffb4a8;text-shadow:0 0 14px #ff6a4a"':'')+'>'+t+'</big>';clearTimeout(st.ht);st.ht=setTimeout(idle,900)};
 const size=()=>{cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;g.setTransform(dpr,0,0,dpr,0,0)};
 const lay=()=>{const W=innerWidth,p=dp.querySelector('.dpL').getBoundingClientRect(),b=dp.querySelector('.dpB').getBoundingClientRect(),t=p.bottom+8,u=b.top-8;
  st.cx=W/2;st.cy=(t+u)/2;st.R=Math.max(70,Math.min(W*.37,(u-t)/2-32,150));const sz=st.R<105?44:st.R<130?50:56,hs=Math.max(70,Math.min(150,2*(st.R-sz/2-6)));
  st.bs.forEach(o=>o.el.style.setProperty('--s',sz+'px'));H.style.cssText='left:'+(st.cx-hs/2)+'px;top:'+(st.cy-hs/2)+'px;width:'+hs+'px;height:'+hs+'px'};
 for(let d=0;d<10;d++){const e=el('<div class="bb" style="--e:'+ELM[d%7]+';--dl:'+(d*.17).toFixed(2)+'s"><i>'+d+'</i></div>');B.appendChild(e);const o={el:e,d,th:-Math.PI/2+d*Math.PI/5};st.bs.push(o);
  e.onpointerdown=ev=>{ev.preventDefault();st.frz=1;const x0=ev.clientX,y0=ev.clientY;let mv=false;const gh=e.cloneNode(true);gh.className='bb gh';gh.style.left=gh.style.top='0';
   const hot=t=>{slots.forEach(s=>s.classList.toggle('hot',s===t))},at=q=>{const t=document.elementFromPoint(q.clientX,q.clientY);return t&&t.closest?t.closest('.sl2'):null};
   const m=q=>{if(!mv&&Math.hypot(q.clientX-x0,q.clientY-y0)>10){mv=true;dp.appendChild(gh)}if(mv){gh.style.transform='translate('+q.clientX+'px,'+(q.clientY-50)+'px)';hot(at(q))}};
   const u=q=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);gh.remove();hot(null);st.frz=0;if(q.type!=='pointerup')return;if(!mv)return add(d);const s=at(q);if(s)put(+s.dataset.i,d)};
   addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)}}
 slots.forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(v[i]!==' ')v[i]=' ';st.tgt=i;msg('');refresh();blip(420,.08,.1)});
 dp.querySelector('#dpX').onclick=closeP;
 dp.querySelector('#dpR').onclick=()=>{v.fill(' ');st.tgt=-1;msg('');refresh()};
 OK.onclick=()=>{if(!valid()){msg('التاريخ ناقص أو غير صحيح');blip(180,.2,.15);return}x.dataset.v=v.join('');paint(x);blip(1318,.4,.14);closeP()};
 const fin=()=>{const raw=st.raw;st.raw=[];const r=reco(raw);if(!r)return;if(r.s<1.6){hub(r.d);add(r.d)}else{hub('؟',1);msg('ما قدرت أقرأ الرقم، ارسمه أكبر وأوضح')}};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);clearTimeout(st.tm);st.frz=1;const s={p:[{x:e.clientX,y:e.clientY,t:performance.now()}],live:1};st.tr.push(s);st.cur=s;st.raw.push([{x:e.clientX,y:e.clientY}])};
 cv.onpointermove=e=>{const s=st.cur;if(!s)return;const n=performance.now(),r=st.raw[st.raw.length-1],l=r[r.length-1];s.p.push({x:e.clientX,y:e.clientY,t:n});if(Math.hypot(e.clientX-l.x,e.clientY-l.y)>2)r.push({x:e.clientX,y:e.clientY});if(Math.random()<.5)st.pt.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*50-12,t:n})};
 cv.onpointerup=cv.onpointercancel=()=>{if(!st.cur)return;st.cur.live=0;st.cur=null;st.frz=0;st.tm=setTimeout(fin,650)};
 const LF=520,seg=(a,b)=>{g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 const t0=performance.now();let rot=0,lt=t0,wasDirty=false;
 const tick=n=>{if(st.dead)return;const dt=Math.min(.05,(n-lt)/1000);lt=n;if(!st.frz)rot+=dt*.14;
  st.bs.forEach((o,i)=>{const p=Math.max(0,Math.min(1,(n-t0-i*95)/700)),e=1-Math.pow(1-p,3),q=p-1,eb=1+2.70158*q*q*q+1.70158*q*q,a=o.th+rot-(1-e)*2.4,r=st.R*e;o.el.style.visibility=p>0?'visible':'hidden';o.el.style.opacity=Math.min(1,p*3);o.el.style.transform='translate('+(st.cx+r*Math.cos(a))+'px,'+(st.cy+r*Math.sin(a))+'px) scale('+(.25+.75*eb)+')'});
  st.tr=st.tr.filter(s=>{while(s.p.length&&n-s.p[0].t>LF)s.p.shift();return s.p.length||s.live});st.pt=st.pt.filter(q=>n-q.t<650);
  if(st.tr.length||st.pt.length||wasDirty){wasDirty=!!(st.tr.length||st.pt.length);g.clearRect(0,0,innerWidth,innerHeight);g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';
   st.tr.forEach(s=>{const p=s.p;for(let i=1;i<p.length;i++){const a=1-(n-p[i].t)/LF;if(a<=0)continue;const w=3+10*a;g.strokeStyle='rgba(120,220,255,'+.28*a+')';g.lineWidth=w*2.4;seg(p[i-1],p[i]);g.strokeStyle='rgba(255,214,120,'+.75*a+')';g.lineWidth=w*1.1;seg(p[i-1],p[i]);g.strokeStyle='rgba(255,255,255,'+a+')';g.lineWidth=w*.45;seg(p[i-1],p[i])}});
   st.pt.forEach(q=>{const k=(n-q.t)/650,a=1-k,x=q.x+q.vx*k,y=q.y+q.vy*k,z=2+4*a;g.fillStyle='rgba(255,236,170,'+a+')';g.beginPath();g.moveTo(x,y-z);g.lineTo(x+z*.6,y);g.lineTo(x,y+z);g.lineTo(x-z*.6,y);g.closePath();g.fill()});
   g.globalCompositeOperation='source-over'}
  requestAnimationFrame(tick)};
 st.rz=()=>{size();lay()};addEventListener('resize',st.rz);
 size();lay();idle();refresh();requestAnimationFrame(tick);
}
// تحفيز
function mot(x,edit){
 dp.hidden=false;
 if(edit||!x.dataset.t){
  dp.innerHTML='<div class="dcd mo2"><small>◆ اكتب كلاماً لنفسك ◆</small><textarea class="mta" maxlength="200" placeholder="مثلاً: أنت تگدر، كمّل…"></textarea><div class="dpB"><button id="mX">إلغاء</button><button id="mK" class="ok">✓ حفظ</button></div></div>';
  const ta=dp.querySelector('.mta');ta.value=x.dataset.t||'';setTimeout(()=>ta.focus(),60);
  dp.querySelector('#mX').onclick=()=>closeP();
  dp.querySelector('#mK').onclick=()=>{const t=ta.value.trim();if(t)x.dataset.t=t;else delete x.dataset.t;closeP();if(t)mot(x)}
 }else{
  const em=Array.from({length:7},()=>'<i class="em" style="left:'+(8+Math.random()*84).toFixed(0)+'%;animation-delay:'+(Math.random()*2.2).toFixed(2)+'s">◆</i>').join('');
  dp.innerHTML='<div class="dcd mo2"><small>◆ تحفيز ◆</small><div class="fl"><svg viewBox="0 0 24 24"><defs><linearGradient id="mfg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a3a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><path d="'+FP+'" fill="url(#mfg)"/></svg></div><div class="mt"></div><div class="ar">أنت تگدر! كمّل 💪</div><div class="dpB" style="margin-top:18px"><button id="mX">إغلاق</button><button id="mE" class="ok">✎ تعديل</button></div>'+em+'</div>';
  dp.querySelector('.mt').textContent=x.dataset.t;
  dp.querySelector('#mX').onclick=()=>closeP();
  dp.querySelector('#mE').onclick=()=>mot(x,1);
  blip(659.25,.2,.12);setTimeout(()=>blip(987.77,.3,.12),90)
 }
}
// تنبيه
let marking=null;
const bells=()=>[...E.querySelectorAll('.al')];
const markOf=a=>a.dataset.id?[...E.querySelectorAll('.mk[data-id="'+a.dataset.id+'"]')]:[];
function sparks(k){const r=k.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;for(let i=0;i<8;i++){const p=el('<i class="spk">◆</i>');p.style.cssText='left:'+(r.left+Math.random()*r.width)+'px;top:'+(r.top+r.height*.4)+'px;--dx:'+((Math.random()-.5)*44).toFixed(0)+'px;animation-delay:'+(i*.07).toFixed(2)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),1600)}}
function flash(a){a.scrollIntoView({block:'center',behavior:'smooth'});const m=markOf(a),l=m.length?m:[a];l.forEach(k=>{k.classList.add('mk','on');setTimeout(()=>{k.classList.remove('on');if(k===a)k.classList.remove('mk')},2300)});setTimeout(()=>sparks(l[0]),500)}
function circles(a,list){fan.innerHTML='';list.forEach(([i,f])=>{const b=el('<button class="xb">'+i+'</button>');b.onclick=f;fan.appendChild(b)});const r=a.getBoundingClientRect();fan.hidden=false;fan.style.top=r.bottom+6+'px';fan.style.left=Math.max(8,Math.min(innerWidth-150,r.left-45))+'px'}
function settle(fn){let t;const done=()=>{E.removeEventListener('scroll',h);E._keep=0;fn()},h=()=>{clearTimeout(t);t=setTimeout(done,200)};E._keep=1;E.addEventListener('scroll',h);t=setTimeout(done,350)}
function menu(a){flash(a);settle(()=>circles(a,[
 ['↕',()=>{const go=d=>{const l=bells();a=l[(l.indexOf(a)+d+l.length)%l.length];fan.hidden=true;flash(a);settle(()=>circles(a,[['⬆',()=>go(-1)],['⬇',()=>go(1)],['✕',()=>fan.hidden=true]]))};circles(a,[['⬆',()=>go(-1)],['⬇',()=>go(1)],['✕',()=>fan.hidden=true]])}],
 ['✎',()=>{fan.hidden=true;startMark(a)}],
 ['☰',()=>{fan.hidden=true;index(0)}]]))}
function index(p){const l=bells(),n=Math.max(1,Math.ceil(l.length/6));show('<h3>فهرس التنبيهات</h3>'+l.slice(p*6,p*6+6).map((a,i)=>'<button data-i="'+(p*6+i)+'" style="display:block;width:95%"></button>').join('')+'<button id="pv">▶</button> '+(p+1)+'/'+n+' <button id="nx">◀</button>');
 box.querySelectorAll('[data-i]').forEach(b=>{const a=l[b.dataset.i];b.textContent='🔔 '+(markOf(a).map(k=>k.textContent).join(' ').slice(0,35)||'تنبيه '+(+b.dataset.i+1));b.onclick=()=>{close();flash(a)}});
 box.querySelector('#pv').onclick=()=>index(Math.max(0,p-1));box.querySelector('#nx').onclick=()=>index(Math.min(n-1,p+1))}
function mark(e){
 const c=document.caretRangeFromPoint?document.caretRangeFromPoint(e.clientX,e.clientY):(q=>{if(!q)return null;const r=document.createRange();r.setStart(q.offsetNode,q.offset);return r})(document.caretPositionFromPoint(e.clientX,e.clientY));
 if(!c||!E.contains(c.startContainer))return;
 if(!marking.s){marking.s=c;pinAt(e);step(2);return}
 let a=marking.s,b=c;if(a.compareBoundaryPoints(Range.START_TO_START,b)>0)[a,b]=[b,a];
 const r=document.createRange();r.setStart(a.startContainer,a.startOffset);r.setEnd(b.startContainer,b.startOffset);
 const id=marking.a.dataset.id||(marking.a.dataset.id='a'+Date.now());
 markOf(marking.a).forEach(k=>k.classList.remove('mk'));markOf(marking.a).forEach(k=>delete k.dataset.id);
 const w=document.createTreeWalker(E,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())if(r.intersectsNode(w.currentNode))ns.push(w.currentNode);
 ns.forEach(t=>{const s=t===r.startContainer?r.startOffset:0,f=t===r.endContainer?r.endOffset:t.length;if(f<=s||t.parentElement.closest('.al,.dt,.mo'))return;const q=document.createRange();q.setStart(t,s);q.setEnd(t,f);const k=document.createElement('span');k.className='mk';k.dataset.id=id;q.surroundContents(k)});
 const al=marking.a;stop();toast('✓ تم تحديد الكلام');blip(1046.5,.2,.12);setTimeout(()=>blip(1568,.3,.1),90);flash(al)}
function stop(){if(marking){if(marking.d)marking.d.remove();if(marking.sc)E.removeEventListener('scroll',marking.sc)}marking=null;fly.style.opacity=0;P.classList.remove('mkm');mkb.hidden=true}
const mkb=el('<div id="mkb" hidden><span class="ms"><i></i><i></i></span><b></b><button type="button"></button></div>');document.body.appendChild(mkb);
const mkT=mkb.querySelector('b'),mkX=mkb.querySelector('button');let mkTm;
function step(n){clearTimeout(mkTm);mkb.className='';mkb.hidden=false;[...mkb.querySelectorAll('.ms i')].forEach((d,k)=>d.classList.toggle('on',k<n));mkT.textContent=n===1?'المس بداية الكلام':'المس نهاية الكلام';mkX.textContent=n===1?'✕':'↩';mkX.onclick=()=>{if(n===1)stop();else{if(marking){if(marking.d)marking.d.remove();if(marking.sc)E.removeEventListener('scroll',marking.sc);marking.s=null;marking.d=null}step(1)}};if(navigator.vibrate)navigator.vibrate(12);blip(n===1?783.99:987.77,.14,.1)}
function startMark(a){marking={a};P.classList.add('mkm');fly.style.opacity=0;step(1)}
function pinAt(e){const er=E.getBoundingClientRect(),p=el('<span class="mkpin"></span>'),py=e.clientY-er.top+E.scrollTop;p.style.left=(e.clientX-er.left)+'px';p.style.top=(py-E.scrollTop)+'px';P.appendChild(p);marking.d=p;marking.sc=()=>{const y=py-E.scrollTop;p.style.top=y+'px';p.style.display=y<0||y>E.clientHeight?'none':''};E.addEventListener('scroll',marking.sc)}
function toast(t){mkb.className='ok';mkb.hidden=false;mkT.textContent=t;clearTimeout(mkTm);mkTm=setTimeout(()=>{mkb.hidden=true},1400)}
document.addEventListener('click',e=>{
 const t=e.target;
 if(marking&&E.contains(t)){e.preventDefault();return mark(e)}
 if(!e.composedPath().includes(fan)&&!t.closest('.al'))fan.hidden=true;
 if(!E.contains(t))return;
 let x;
 if(t.closest('.al'))return menu(t.closest('.al'));
 if(x=t.closest('.mo'))return mot(x);
 if(x=t.closest('.dt'))return date(x);
 const a=t.dataset.a;if(!a)return;const rw=t.closest('.row'),bx=t.closest('.bx');
 if(a==='add')bx.querySelector('.steps').appendChild(el(row()));
 if(a==='up'&&rw.previousElementSibling)rw.previousElementSibling.before(rw);
 if(a==='dn'&&rw.nextElementSibling)rw.nextElementSibling.after(rw);
 if(a==='rm')rw.remove();
 if(a==='del'){if(t.dataset.sure)bx.remove();else{t.dataset.sure=1;t.textContent='؟';t.style.background='#c0392b';t.style.color='#fff';setTimeout(()=>{if(t.isConnected){delete t.dataset.sure;t.textContent='×';t.style.background=t.style.color=''}},3000)}}
});
// ترتيب: سحب وشخط
E.addEventListener('pointerdown',e=>{
 const h=e.target.closest('.ord .hd');if(!h)return;e.preventDefault();const b=h.parentElement,x=e.clientX,y=e.clientY;
 const mv=e=>{const dx=e.clientX-x,dy=e.clientY-y;b.style.transform=Math.abs(dx)>Math.abs(dy)?'translateX('+dx+'px)':'translateY('+dy+'px)'};
 const up=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);b.style.transform='';if(e.type!=='pointerup')return;
  const dx=e.clientX-x,dy=e.clientY-y;if(Math.abs(dx)>110&&Math.abs(dx)>Math.abs(dy))return b.remove();
  if(Math.abs(dy)<20)return;const o=[...E.querySelectorAll('.ord')].filter(k=>k!==b);const nx=o.find(k=>{const r=k.getBoundingClientRect();return e.clientY<r.top+r.height/2});
  if(nx)nx.before(b);else if(o.length)o[o.length-1].after(b)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
});
// مسح الكل (ضغطتين للتأكيد)
const clr=document.getElementById('clrBtn');let ct;
clr.onclick=e=>{if(!clr.dataset.sure){e.stopPropagation();clr.dataset.sure=1;clr.textContent='⚠️ اضغط مرة ثانية للمسح';clearTimeout(ct);ct=setTimeout(()=>{delete clr.dataset.sure;clr.textContent='🗑️ مسح الكل'},3000);return}
 delete clr.dataset.sure;clr.textContent='🗑️ مسح الكل';fan.hidden=true;E.innerHTML='';E.dispatchEvent(new Event('input',{bubbles:true}))};
// المس تحت الخطة/الترتيب لتكتب بعدها
E.addEventListener('click',e=>{if(e.target!==E)return;let l=E.lastChild;if(!l||l.nodeType!==3){l=document.createTextNode('\n\u200B');E.appendChild(l)}caret(l,l.length)});
// Enter يخرج من العنوان
E.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const n=getSelection().anchorNode,h=n&&(n.nodeType===3?n.parentElement:n).closest('.bt');if(!h)return;e.preventDefault();const t=document.createTextNode('\n\u200B');h.after(t);caret(t,2)});
E.addEventListener('beforeinput',e=>{if(e.inputType!=='insertParagraph')return;const n=getSelection().anchorNode,h=n&&(n.nodeType===3?n.parentElement:n).closest('.bt');if(!h)return;e.preventDefault();const t=document.createTextNode('\n\u200B');h.after(t);caret(t,2)});
// مسح الرموز والعنوان مثل النص
E.addEventListener('beforeinput',e=>{
 if(e.inputType!=='deleteContentBackward')return;
 const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;
 let n=s.anchorNode,o=s.anchorOffset;const z=t=>!t.replace(/[\u200B\n]/g,'');
 const at=n.nodeType===3?n.parentElement:n,h=at.closest('.bt');
 const drop=x=>{e.preventDefault();e.stopImmediatePropagation();if(x.matches('.al'))markOf(x).forEach(k=>{k.classList.remove('mk','on');delete k.dataset.id});const t=document.createTextNode('\u200B');x.replaceWith(t);caret(t,1);fan.hidden=true;fly.style.opacity=0;castle()};
 if(h&&z(h.textContent))return drop(h);
 let prev;
 if(n.nodeType===3){if(!z(n.data.slice(0,o)))return;prev=n.previousSibling}else prev=n.childNodes[o-1];
 let c=n;
 while(true){
  while(prev&&prev.nodeType===3&&z(prev.data))prev=prev.previousSibling;
  if(prev)break;
  c=c.nodeType===3&&c.parentNode===E?null:c.parentNode;
  if(!c||c===E||c.matches('.bt,.bx,.bx *'))return;
  prev=c.previousSibling;
 }
 if(prev.nodeType===1&&(prev.matches('.al,.dt,.mo')||prev.matches('.bt')&&z(prev.textContent)))drop(prev);
},true);
// العنوان الطائر
let last=0,tm;
E.addEventListener('scroll',()=>{if(!E._keep)fan.hidden=true;const top=E.getBoundingClientRect().top,down=E.scrollTop>last;last=E.scrollTop;if(!down||marking)return;
 const gone=[...E.querySelectorAll('.bt')].filter(h=>h.getBoundingClientRect().bottom<top+10);const h=gone.pop();
 if(h&&E._h!==h){E._h=h;fly.textContent=h.textContent;fly.style.cssText='transition:none;opacity:1;top:'+(top+6)+'px';clearTimeout(tm);tm=setTimeout(()=>{fly.style.transition='opacity 1.5s';fly.style.opacity=0},1500)}
 if(!h)E._h=null});
var _castle=function(){};function castle(){return _castle.apply(this,arguments)}
(()=>{
// ===== خلفية القصر الملحمية: رسوم متحركة + صوت (كل سطر = بناء القصر) =====
const cv=document.createElement('canvas');cv.id='castle';P.appendChild(cv);
let ck='';
const TOTAL=90;
const CS={W:0,H:0,s:1,dpr:1,sx:0,sy:0,gy:0,yr:0,L:null,g:cv.getContext('2d'),prog:0,target:0,n:0,t:0,last:0,run:false,raf:0,on:false,cel:false,ban:-99,em:0,pulse:0,parts:[],q:[],motes:[],leaves:[],birds:[],clouds:[],nextFW:0,WIN:[]};
const FLAGS=[[200,21,15],[112,81,11],[288,81,11],[53,133,9],[347,133,9]];
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const prng=seed=>()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const ext=y=>y>=172?[36,364]:y>=128?[92,308]:y>=104?[156,244]:[176,224];
const easeBack=x=>1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);
function star(g,x,y,r,a){g.save();g.translate(x,y);g.rotate(a||0);g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.18,-r*.18,r,0);g.quadraticCurveTo(r*.18,r*.18,0,r);g.quadraticCurveTo(-r*.18,r*.18,-r,0);g.quadraticCurveTo(-r*.18,-r*.18,0,-r);g.fill();g.restore()}
function ridge(g,W,H,base,amp,f1,f2,ph,c1,c2){
 const gr=g.createLinearGradient(0,base-amp,0,base+amp*1.6);gr.addColorStop(0,c1);gr.addColorStop(1,c2);
 g.fillStyle=gr;g.beginPath();g.moveTo(0,H);
 for(let x=0;x<=W+6;x+=6)g.lineTo(x,base-amp*(.55+.45*Math.sin(x*f1+ph)+.25*Math.sin(x*f2+ph*2.3)));
 g.lineTo(W+6,H);g.closePath();g.fill()}
function cloudSprite(){
 const c=mk(220,90),g=c.getContext('2d');
 const blob=(x,y,r)=>{const gr=g.createRadialGradient(x,y-r*.2,r*.1,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.7,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 blob(60,52,30);blob(100,40,38);blob(140,50,32);blob(172,58,24);blob(40,62,22);blob(110,62,34);return c}

// ---------- رسم القصر (إحداثيات 400×300) ----------
function paintCastle(g){
 const SL='#f6edd6',SM='#e6d8b6',SD='#c4af86',LN='rgba(105,80,40,.27)',RF='#4f65a4',RD='#34437c',GD='#dcb45c',WN=[];
 CS.WIN=WN;
 const body=(x,y,w,h)=>{
  const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,SL);gr.addColorStop(.55,SM);gr.addColorStop(1,SD);
  g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.strokeStyle=LN;g.lineWidth=.6;g.beginPath();
  let r=0;for(let yy=y+7;yy<y+h;yy+=7,r++){g.moveTo(x,yy);g.lineTo(x+w,yy);for(let xx=x+((r&1)?6:0);xx<x+w;xx+=12){g.moveTo(xx,yy);g.lineTo(xx,Math.min(yy+7,y+h))}}
  g.stroke()};
 const cren=(x,y,w)=>{const n=Math.max(1,Math.floor(w/10)),mw=(w-(n-1)*4)/n;for(let i=0;i<n;i++)body(x+i*(mw+4),y-7,mw,7);g.fillStyle=GD;g.fillRect(x-1,y-1.5,w+2,2.4)};
 const roof=(cx,by,hw,h)=>{
  const gr=g.createLinearGradient(cx-hw,0,cx+hw,0);gr.addColorStop(0,'#7a90cc');gr.addColorStop(.5,RF);gr.addColorStop(1,RD);
  g.fillStyle=gr;g.beginPath();g.moveTo(cx-hw-4,by);g.quadraticCurveTo(cx-hw*.35,by-h*.55,cx,by-h);g.quadraticCurveTo(cx+hw*.35,by-h*.55,cx+hw+4,by);g.quadraticCurveTo(cx,by+4,cx-hw-4,by);g.fill();
  g.strokeStyle='rgba(20,30,70,.28)';g.lineWidth=.7;g.beginPath();
  for(let i=1;i<5;i++){const t=i/5,yy=by-h*t*.92,ww=(hw+3)*(1-t);g.moveTo(cx-ww,yy);g.quadraticCurveTo(cx,yy+3,cx+ww,yy)}g.stroke();
  g.strokeStyle=GD;g.lineWidth=2;g.beginPath();g.moveTo(cx-hw-4,by);g.quadraticCurveTo(cx,by+4,cx+hw+4,by);g.stroke();
  g.fillStyle=GD;g.beginPath();g.arc(cx,by-h-1,2.4,0,7);g.fill()};
 const win=(x,y,w,h)=>{
  g.fillStyle='#3a3558';g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.closePath();g.fill();
  g.strokeStyle=GD;g.lineWidth=1.2;g.stroke();
  g.strokeStyle='rgba(220,180,92,.6)';g.lineWidth=.6;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.moveTo(x,y+h*.58);g.lineTo(x+w,y+h*.58);g.stroke();
  WN.push([x,y,w,h])};
 // سور
 body(36,200,328,50);cren(36,200,328);
 for(const x of[80,148,248,316])win(x,218,6,14);
 // أبراج خارجية
 for(const x of[36,330]){body(x,172,34,78);g.fillStyle=GD;g.fillRect(x,172,34,2.4);g.fillRect(x,200,34,1.8);win(x+13,186,8,16);roof(x+17,172,22,38)}
 // أبراج وسطى
 for(const x of[92,268]){body(x,128,40,122);g.fillStyle=GD;g.fillRect(x,128,40,2.6);g.fillRect(x,168,40,1.8);g.fillRect(x,214,40,1.8);win(x+16,146,8,18);win(x+16,182,8,18);roof(x+20,128,27,46)}
 // الحصن
 body(156,104,88,146);cren(156,104,88);
 g.fillStyle=GD;g.fillRect(156,104,88,2.6);g.fillRect(156,160,88,1.8);g.fillRect(156,206,88,1.8);
 body(176,60,48,46);g.fillStyle=GD;g.fillRect(176,60,48,2.4);
 win(195,72,10,20);roof(200,60,33,38);
 win(168,122,11,22);win(221,122,11,22);win(194,128,12,28);win(166,172,9,18);win(225,172,9,18);
 g.fillStyle=GD;g.fillRect(190,160,20,3);
 // رايات
 for(const bx of[171,219]){g.fillStyle='#3f6fc0';g.beginPath();g.moveTo(bx,208);g.lineTo(bx+10,208);g.lineTo(bx+10,240);g.lineTo(bx+5,235);g.lineTo(bx,240);g.closePath();g.fill();g.strokeStyle=GD;g.lineWidth=1;g.stroke();g.fillStyle=GD;g.beginPath();g.moveTo(bx+5,216);g.lineTo(bx+8,222);g.lineTo(bx+5,228);g.lineTo(bx+2,222);g.closePath();g.fill()}
 // البوابة
 g.fillStyle='#2f2a4a';g.beginPath();g.moveTo(186,250);g.lineTo(186,230);g.arc(200,230,14,Math.PI,0);g.lineTo(214,250);g.closePath();g.fill();
 const gg=g.createLinearGradient(0,216,0,250);gg.addColorStop(0,'rgba(255,200,110,0)');gg.addColorStop(1,'rgba(255,200,110,.6)');g.fillStyle=gg;g.fill();
 g.strokeStyle=GD;g.lineWidth=2;g.stroke();
 g.save();g.clip();g.strokeStyle='rgba(220,180,92,.75)';g.lineWidth=.9;g.beginPath();
 for(let x=188;x<214;x+=4){g.moveTo(x,214);g.lineTo(x,250)}for(let y=222;y<250;y+=6){g.moveTo(186,y);g.lineTo(214,y)}g.stroke();g.restore();
 g.fillStyle='rgba(80,60,30,.18)';g.fillRect(36,246,328,4)}

// ---------- طبقات المشهد الثابتة ----------
function build(){
 const{W,H,s,dpr}=CS,gy=H-50*s,R=prng(11),L={};
 CS.gy=gy;CS.sx=W/2-200*s;CS.sy=H-300*s;
 let c=mk(W*dpr,H*dpr),g=c.getContext('2d');g.scale(dpr,dpr);
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#bcd9f0');gr.addColorStop(.4,'#e4eef2');gr.addColorStop(.72,'#fbeccb');gr.addColorStop(1,'#f8d98d');
 g.fillStyle=gr;g.fillRect(0,0,W,H);L.bg=c;
 c=mk(W*dpr,H*dpr);g=c.getContext('2d');g.scale(dpr,dpr);
 ridge(g,W,H,gy-100*s,44*s,1/(75*s),1/(26*s),1.3,'rgba(171,196,226,.9)','rgba(212,226,238,.95)');
 ridge(g,W,H,gy-62*s,36*s,1/(60*s),1/(21*s),4.1,'#9fbcd6','#c8dae2');
 ridge(g,W,H,gy-30*s,22*s,1/(48*s),1/(17*s),2.2,'#8fb8a2','#bcd9ab');L.mtn=c;
 c=mk(W*dpr,H*dpr);g=c.getContext('2d');g.scale(dpr,dpr);
 const x0=W/2-205*s,x1=W/2+205*s;
 g.beginPath();g.moveTo(-10,H+5);g.lineTo(-10,gy+40*s);g.bezierCurveTo(x0*.45,gy+34*s,x0*.8,gy+3*s,Math.max(x0,0),gy+1*s);
 g.lineTo(Math.min(x1,W),gy+1*s);g.bezierCurveTo(x1+(W-x1)*.2,gy+3*s,x1+(W-x1)*.55,gy+34*s,W+10,gy+40*s);g.lineTo(W+10,H+5);g.closePath();
 gr=g.createLinearGradient(0,gy,0,H);gr.addColorStop(0,'#b9e09a');gr.addColorStop(.5,'#74b270');gr.addColorStop(1,'#4f9461');g.fillStyle=gr;g.fill();
 g.save();g.clip();
 g.fillStyle='rgba(255,255,230,.13)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(R()*W,gy+(8+R()*38)*s,(40+R()*70)*s,(3+R()*4)*s,0,0,7);g.fill()}
 g.strokeStyle='rgba(40,100,60,.35)';g.lineWidth=1;g.beginPath();
 for(let i=0;i<70;i++){const x=R()*W,y=gy+(5+R()*44)*s;g.moveTo(x,y);g.lineTo(x-2*s,y-5*s);g.moveTo(x,y);g.lineTo(x+2*s,y-4*s)}g.stroke();
 const fc=['#ffffff','#ffd1e6','#fff2a0','#cfe8ff'];
 for(let i=0;i<46;i++){g.fillStyle=fc[i%4];g.beginPath();g.arc(R()*W,gy+(6+R()*42)*s,1.4*s,0,7);g.fill()}
 g.restore();
 g.fillStyle='rgba(60,45,20,.22)';g.beginPath();g.ellipse(W/2,gy+3*s,172*s,7*s,0,0,7);g.fill();
 gr=g.createLinearGradient(0,gy,0,H);gr.addColorStop(0,'#f2e5bf');gr.addColorStop(1,'#dcc790');g.fillStyle=gr;
 g.beginPath();g.moveTo(W/2-10*s,gy);g.lineTo(W/2+10*s,gy);g.lineTo(W/2+42*s,H+2);g.lineTo(W/2-42*s,H+2);g.closePath();g.fill();
 g.fillStyle='rgba(120,95,50,.22)';for(let i=0;i<9;i++){const u=R(),y=gy+(4+u*46)*s;g.beginPath();g.ellipse(W/2+(R()-.5)*(20+u*50)*s,y,(2+u*3)*s,(1+u*1.4)*s,0,0,7);g.fill()}
 L.hill=c;
 c=mk(W*dpr,H*dpr);g=c.getContext('2d');g.scale(dpr,dpr);
 const tree=(x,y,k)=>{g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(x,y+2*k,16*k,4*k,0,0,7);g.fill();g.fillStyle='#7a5a3a';g.fillRect(x-2.5*k,y-16*k,5*k,18*k);
  for(const[ox,oy,r,col]of[[-9,-24,12,'#5ea664'],[9,-24,12,'#4f9a5c'],[0,-33,14,'#74b873'],[0,-22,13,'#62ad68']]){const q=g.createRadialGradient(x+(ox-3)*k,y+(oy-4)*k,1,x+ox*k,y+oy*k,r*k);q.addColorStop(0,'#a6d98a');q.addColorStop(1,col);g.fillStyle=q;g.beginPath();g.arc(x+ox*k,y+oy*k,r*k,0,7);g.fill()}};
 tree(W*.06,gy+34*s,1.05*s);tree(W*.94,gy+34*s,1.05*s);
 if(W>520){tree(W*.15,gy+22*s,.8*s);tree(W*.85,gy+22*s,.8*s)}
 L.front=c;
 const cas=mk(400*s*dpr,300*s*dpr),cg=cas.getContext('2d');cg.scale(s*dpr,s*dpr);paintCastle(cg);L.cas=cas;L.cloud=cloudSprite();
 CS.L=L;
 CS.clouds=[];for(let i=0;i<7;i++)CS.clouds.push({x:R()*(W+300),y:H*(.03+.34*R()),k:.55+R()*.8,v:5+R()*10,a:.55+.4*R()});
 CS.motes=[];for(let i=0;i<28;i++)CS.motes.push({x:R()*W,y:R()*H,r:(1.5+R()*2.5)*Math.max(.8,s),sp:6+R()*12,ph:R()*6.3});
 CS.leaves=[];const lc=['#8fc47a','#c9d56a','#e8b94a'];for(let i=0;i<7;i++)CS.leaves.push({x:R()*W,y:H*(.1+.5*R()),v:22+R()*26,ph:R()*6.3,rot:R()*6.3,sz:(4+R()*3)*Math.max(.8,s),c:lc[i%3]});
 CS.birds=[];for(let i=0;i<3;i++)CS.birds.push({x:R()*(W+80),y:H*(.1+.22*R()),v:16+R()*10,sz:6+R()*3,ph:R()*6.3})}
function fit(force){
 const r=cv.getBoundingClientRect();if(r.width<20||r.height<20)return false;
 const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(r.width),H=Math.round(r.height);
 if(!force&&CS.L&&W===CS.W&&H===CS.H&&dpr===CS.dpr)return true;
 CS.W=W;CS.H=H;CS.dpr=dpr;cv.width=W*dpr;cv.height=H*dpr;CS.s=Math.min(W/400,H*.62/300);build();return true}
try{new ResizeObserver(()=>{if(CS.on)fit()}).observe(P)}catch(e){}

// ---------- الجسيمات ----------
function dust(){const[a,b]=ext(CS.yr);CS.parts.push({k:'d',x:CS.sx+(a+Math.random()*(b-a))*CS.s,y:CS.sy+CS.yr*CS.s,vx:(Math.random()-.5)*40,vy:-20-Math.random()*50,l:0,m:.7+Math.random()*.6,r:1.2+Math.random()*2.4})}
function burst(x,y){
 const cols=['#ff9f1a','#00b894','#8e5cff','#1e88e5','#ff5a36','#e6a800'],c1=cols[Math.random()*6|0],c2=cols[Math.random()*6|0],sp=Math.max(.9,CS.s);
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2,v=(95+Math.random()*25)*sp;CS.parts.push({k:'f',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:1.3+Math.random()*.4,r:2.6,c:i%2?c1:c2})}
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2+.2,v=55*sp;CS.parts.push({k:'f',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:1.1,r:2.2,c:'#ffb300'})}
 CS.parts.push({k:'s',x,y,l:0,m:.5,r:16*sp})}
function fwLaunch(){sfxPop();const x=CS.W*(.2+Math.random()*.6),y=CS.H*(.1+Math.random()*.28);CS.q.push({at:CS.t+.38,fn:()=>burst(x,y)})}

// ---------- الرسم ----------
function draw(dt){
 const{W,H,s,dpr,L}=CS,g=CS.g,t=CS.t,k=Math.max(.8,s);
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
 // تقدّم البناء
 const d=CS.target-CS.prog;
 if(Math.abs(d)>1e-4){const st=Math.max(Math.abs(d)*Math.min(1,dt*2.2),dt*.02);CS.prog+=Math.sign(d)*Math.min(Math.abs(d),st)}
 CS.yr=254-CS.prog*258;CS.pulse=Math.max(0,CS.pulse-dt*2.6);
 const building=Math.abs(CS.target-CS.prog)>.002||CS.pulse>.02;
 if(CS.target>=1&&CS.prog>=.995&&!CS.cel){CS.cel=true;CS.ban=t;sfxDone();for(let i=0;i<6;i++)CS.q.push({at:t+.5+i*.75,fn:fwLaunch});CS.nextFW=t+9}
 if(CS.target<1)CS.cel=false;
 if(CS.cel&&t>CS.nextFW){CS.nextFW=t+6+Math.random()*5;fwLaunch()}
 if(CS.q.length)CS.q=CS.q.filter(o=>{if(o.at<=t){o.fn();return false}return true});
 // سماء + شمس
 g.drawImage(L.bg,0,0,W,H);
 const ux=W*.78,uy=H*.17,pr=1+.04*Math.sin(t*1.4);
 let gr=g.createRadialGradient(ux,uy,0,ux,uy,150*k*pr);gr.addColorStop(0,'rgba(255,250,215,.95)');gr.addColorStop(.25,'rgba(255,236,170,.55)');gr.addColorStop(1,'rgba(255,230,160,0)');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,240,180,.13)';
 for(let i=0;i<9;i++){const a=t*.05+i*Math.PI*2/9;g.beginPath();g.moveTo(ux,uy);g.lineTo(ux+Math.cos(a-.07)*(W+H),uy+Math.sin(a-.07)*(W+H));g.lineTo(ux+Math.cos(a+.07)*(W+H),uy+Math.sin(a+.07)*(W+H));g.closePath();g.fill()}
 g.fillStyle='#fff8dc';g.beginPath();g.arc(ux,uy,19*k,0,7);g.fill();
 g.drawImage(L.mtn,0,0,W,H);
 // غيوم
 for(const c of CS.clouds){const x=((c.x+t*c.v)%(W+320))-160;g.globalAlpha=c.a;g.drawImage(L.cloud,x,c.y,220*c.k*k*.8,90*c.k*k*.8)}g.globalAlpha=1;
 // طيور
 g.strokeStyle='rgba(70,85,120,.55)';g.lineWidth=1.2*k;
 for(const b of CS.birds){const x=((b.x+t*b.v)%(W+80))-40,y=b.y+Math.sin(t*.8+b.ph)*8,w=b.sz*k,f=Math.sin(t*9+b.ph)*w*.5;g.beginPath();g.moveTo(x-w,y-f);g.quadraticCurveTo(x-w*.4,y-w*.5,x,y);g.quadraticCurveTo(x+w*.4,y-w*.5,x+w,y-f);g.stroke()}
 g.drawImage(L.hill,0,0,W,H);
 // دائرة سحرية في موقع البناء
 if(CS.prog<.98){const a=(1-CS.prog)*.85,ex=W/2,ey=CS.gy+10*s;g.save();g.strokeStyle='rgba(214,168,60,'+a+')';g.lineWidth=1.5;g.setLineDash([8,6]);g.lineDashOffset=-t*14;
  g.beginPath();g.ellipse(ex,ey,150*s,12*s,0,0,7);g.stroke();g.lineDashOffset=t*10;g.beginPath();g.ellipse(ex,ey,104*s,8*s,0,0,7);g.stroke();g.restore();
  g.fillStyle='rgba(235,190,70,'+a+')';for(let i=0;i<8;i++){const an=t*.4+i*Math.PI/4;star(g,ex+Math.cos(an)*150*s,ey+Math.sin(an)*12*s,4*k,an)}}
 // هالة الاكتمال
 if(CS.cel){const q=g.createRadialGradient(W/2,CS.sy+120*s,10,W/2,CS.sy+120*s,270*s);q.addColorStop(0,'rgba(255,225,120,'+(.3+.08*Math.sin(t*2))+')');q.addColorStop(1,'rgba(255,225,120,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}
 // القصر (يظهر من الأسفل للأعلى)
 const fy=CS.sy+CS.yr*s;
 if(CS.prog>.002){
  g.save();g.beginPath();g.rect(0,fy,W,H);g.clip();
  g.drawImage(L.cas,CS.sx,CS.sy,400*s,300*s);
  CS.WIN.forEach((w,i)=>{const a=.5+.28*Math.sin(t*3+i*1.7),x=CS.sx+w[0]*s,y=CS.sy+w[1]*s;
   g.fillStyle='rgba(255,208,110,'+a+')';g.beginPath();g.moveTo(x+s*.6,y+w[3]*s);g.lineTo(x+s*.6,y+w[2]*s/2);g.arc(x+w[2]*s/2,y+w[2]*s/2,w[2]*s/2-s*.6,Math.PI,0);g.lineTo(x+w[2]*s-s*.6,y+w[3]*s);g.closePath();g.fill()});
  FLAGS.forEach((f,i)=>{const px=CS.sx+f[0]*s,py=CS.sy+f[1]*s,ph=f[2]*1.6*s,w=f[2]*1.5*s,h=f[2]*.8*s;
   g.strokeStyle='#8a6d2f';g.lineWidth=1.1*s;g.beginPath();g.moveTo(px,py);g.lineTo(px,py-ph);g.stroke();
   g.fillStyle=i%2?'#d9574a':'#4a86da';g.strokeStyle='#dcb45c';g.lineWidth=.8;g.beginPath();g.moveTo(px,py-ph);
   for(let j=1;j<=6;j++){const u=j/6;g.lineTo(px+u*w,py-ph+Math.sin(t*5-u*4+f[0])*h*.22*u)}
   for(let j=6;j>=0;j--){const u=j/6;g.lineTo(px+u*w*.92,py-ph+h+Math.sin(t*5-u*4+f[0])*h*.22*u)}
   g.closePath();g.fill();g.stroke()});
  g.restore()}
 // خط التوهج عند حافة البناء
 if(building&&CS.prog>.002&&CS.prog<.998){
  const[a,b]=ext(CS.yr),x1=CS.sx+a*s,x2=CS.sx+b*s,hh=(3+10*CS.pulse)*s,q=g.createLinearGradient(x1,0,x2,0);
  q.addColorStop(0,'rgba(255,214,110,0)');q.addColorStop(.5,'rgba(255,222,130,.9)');q.addColorStop(1,'rgba(255,214,110,0)');g.fillStyle=q;g.fillRect(x1,fy-hh/2,x2-x1,hh);
  CS.em+=dt*40;while(CS.em>1){CS.em--;dust()}}
 g.drawImage(L.front,0,0,W,H);
 // أوراق الرياح
 for(const l of CS.leaves){l.x+=l.v*dt;l.y+=(Math.sin(t*1.3+l.ph)*18+6)*dt;l.rot+=dt*1.6;if(l.x>W+20){l.x=-20;l.y=H*(.1+.5*Math.random())}
  g.save();g.translate(l.x,l.y);g.rotate(l.rot);g.fillStyle=l.c;g.globalAlpha=.8;g.beginPath();g.ellipse(0,0,l.sz,l.sz*.45,0,0,7);g.fill();g.restore()}
 g.globalAlpha=1;
 // غبار ذهبي عائم
 g.fillStyle='#e8b94a';
 for(const m of CS.motes){m.y-=m.sp*dt;m.x+=Math.sin(t*.9+m.ph)*8*dt;if(m.y<-10){m.y=H+10;m.x=Math.random()*W}g.globalAlpha=Math.max(0,.3+.4*Math.sin(t*2+m.ph));star(g,m.x,m.y,m.r,t*.5+m.ph)}
 g.globalAlpha=1;
 // جسيمات البناء والألعاب النارية
 for(let i=CS.parts.length-1;i>=0;i--){const p=CS.parts[i];p.l+=dt;if(p.l>p.m){CS.parts.splice(i,1);continue}const u=1-p.l/p.m;
  if(p.k==='s'){g.globalAlpha=u;g.fillStyle='#fff6cf';star(g,p.x,p.y,p.r*(1.4-u*.6),p.l*3);continue}
  p.vy+=(p.k==='d'?140:70)*dt;if(p.k==='f'){p.vx*=1-1.2*dt;p.vy*=1-.6*dt}p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,u*1.4);
  if(p.k==='d'){g.fillStyle='#ffd25a';star(g,p.x,p.y,p.r*k*1.3,p.l*6)}
  else{g.strokeStyle=p.c;g.fillStyle=p.c;g.lineWidth=1.5;g.beginPath();g.moveTo(p.x-p.vx*.04,p.y-p.vy*.04);g.lineTo(p.x,p.y);g.stroke();g.beginPath();g.arc(p.x,p.y,p.r*k*u+.4,0,7);g.fill()}}
 g.globalAlpha=1;
 // تلميح عند الصفر + عدّاد
 g.textAlign='center';g.direction='rtl';
 if(CS.n===0&&CS.prog<.02){g.font='600 '+Math.round(15*k)+'px Tajawal,"Segoe UI",Tahoma,sans-serif';g.fillStyle='rgba(70,55,20,.78)';g.fillText('اكتب أسطراً لتُبنى القصر ✦',W/2,CS.gy-34*s)}
 g.font='700 '+Math.round(12*k)+'px Tajawal,"Segoe UI",Tahoma,sans-serif';
 const tx=Math.min(CS.n,TOTAL)+' من '+TOTAL,tw=g.measureText(tx).width+30;
 g.fillStyle='rgba(59,66,85,.78)';g.beginPath();g.roundRect?g.roundRect(12,H-34,tw,22,11):g.rect(12,H-34,tw,22);g.fill();
 g.strokeStyle='rgba(211,188,142,.9)';g.lineWidth=1;g.stroke();g.fillStyle='#f0dca8';g.fillText('🏰 '+tx,12+tw/2,H-18.5);
 // شريط الاكتمال
 const u=t-CS.ban;
 if(u>=0&&u<6.5){
  const a=u<.4?u/.4:u>5.5?6.5-u:1,sc=u<.6?Math.max(.01,easeBack(Math.min(1,u/.6))):1,fs=Math.round(26*k),txt='اكتمل القصر!';
  g.save();g.globalAlpha=a;g.translate(W/2,H*.2);g.scale(sc,sc);g.font='800 '+fs+'px "Reem Kufi",Tajawal,"Segoe UI",serif';
  const bw=g.measureText(txt).width+80,bh=fs*1.9,q=g.createLinearGradient(0,-bh/2,0,bh/2);q.addColorStop(0,'#fff0b8');q.addColorStop(.5,'#e8c35f');q.addColorStop(1,'#b8892a');
  g.fillStyle='#a97b25';g.beginPath();g.moveTo(-bw/2-26,-bh/2+8);g.lineTo(-bw/2+8,-bh/2+8);g.lineTo(-bw/2+8,bh/2+8);g.lineTo(-bw/2-26,bh/2+8);g.lineTo(-bw/2-12,8);g.closePath();g.fill();
  g.beginPath();g.moveTo(bw/2+26,-bh/2+8);g.lineTo(bw/2-8,-bh/2+8);g.lineTo(bw/2-8,bh/2+8);g.lineTo(bw/2+26,bh/2+8);g.lineTo(bw/2+12,8);g.closePath();g.fill();
  g.fillStyle=q;g.strokeStyle='#7a5a14';g.lineWidth=2;g.beginPath();g.rect(-bw/2,-bh/2,bw,bh);g.fill();g.stroke();
  g.fillStyle='#4a3500';g.textBaseline='middle';g.fillText(txt,0,2);g.textBaseline='alphabetic';
  g.fillStyle='#fff6cf';star(g,-bw/2+14,0,8,u*2);star(g,bw/2-14,0,8,-u*2);g.restore()}
 g.globalAlpha=1}

function loop(ts){
 if(!CS.run)return;CS.raf=requestAnimationFrame(loop);
 if(document.hidden)return;
 if(ts-CS.last<30)return;
 const dt=Math.min(.1,CS.last?(ts-CS.last)/1000:.033);CS.last=ts;CS.t+=dt;
 if(!CS.L&&!fit())return;
 draw(dt)}
function startLoop(){if(CS.run)return;CS.run=true;CS.last=0;CS.raf=requestAnimationFrame(loop)}
function stopLoop(){CS.run=false;cancelAnimationFrame(CS.raf)}

// ---------- الصوت (توليد حيّ بـ WebAudio: موسيقى + مؤثرات) ----------
const A={c:null,unl:0,on:false,bar:0,next:0,tm:0,wind:null};
const mf=m=>440*Math.pow(2,(m-69)/12);
const sndOn=()=>{try{return localStorage.getItem('goldenPaper.sound')!=='0'}catch(e){return true}};
const castleOn=()=>{try{return localStorage.getItem('gp.castle')==='1'}catch(e){return false}};
function actx(){
 if(A.c)return A.c;if(!A.unl)return null;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  const c=new C();A.c=c;
  A.m=c.createGain();A.m.gain.value=.9;const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=4;A.m.connect(cp);cp.connect(c.destination);
  const len=Math.floor(c.sampleRate*2.8),ir=c.createBuffer(2,len,c.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  const cvl=c.createConvolver();cvl.buffer=ir;const wet=c.createGain();wet.gain.value=.55;cvl.connect(wet);wet.connect(A.m);
  A.dry=c.createGain();A.dry.connect(A.m);
  A.mix=c.createGain();A.mix.connect(A.dry);A.mix.connect(cvl);
  const dl=c.createDelay(1);dl.delayTime.value=.41;const fb=c.createGain();fb.gain.value=.32,lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;
  A.mix.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(cvl);
  A.mus=c.createGain();A.mus.gain.value=0;A.mus.connect(A.mix);
  const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;A.nb=nb;
  return c}catch(e){A.c=null;return null}}
function nt(f,t,d,o){
 o=o||{};const c=A.c,osc=c.createOscillator(),g=c.createGain(),a=o.a||.008,h=o.h||0,v=o.v||.1;
 osc.type=o.type||'sine';osc.frequency.setValueAtTime(f,t);if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,t+d);if(o.det)osc.detune.value=o.det;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+a+h,Math.max(.02,(d-a-h)/4));
 let n=osc;if(o.lp){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.setValueAtTime(o.lp,t);if(o.lpTo)b.frequency.exponentialRampToValueAtTime(o.lpTo,t+d);osc.connect(b);n=b}
 n.connect(g);g.connect(o.bus||A.mix);osc.start(t);osc.stop(t+d+.15)}
function nz(t,d,o){
 o=o||{};const c=A.c,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
 s.buffer=A.nb;f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1500,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||.8;
 g.gain.setValueAtTime(o.v||.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(o.bus||A.dry);s.start(t,Math.random()*1.5,d+.05)}
const PROG=[{b:38,c:[62,66,69,73]},{b:35,c:[59,62,66,69]},{b:43,c:[59,62,67,71]},{b:45,c:[57,61,64,69]},{b:38,c:[62,66,69,73]},{b:42,c:[61,64,69,73]},{b:43,c:[62,67,71,74]},{b:45,c:[61,64,69,73]}];
const BAR=3.64;
function bar(t,i){
 const ch=PROG[i%8],bus=A.mus;
 ch.c.forEach(m=>{const f=mf(m);[-5,5].forEach(dt=>nt(f,t,BAR+1.6,{type:'triangle',v:.02,a:1.2,h:BAR-1.4,det:dt,lp:1100,bus}))});
 nt(mf(ch.b),t,BAR+.8,{v:.17,a:.25,h:BAR-.8,bus});nt(mf(ch.b+12),t,BAR,{v:.04,a:.3,h:BAR-1.2,bus});
 if(i%4===0){nt(90,t,.9,{to:44,v:.24,a:.004,bus});nz(t,.12,{f:500,type:'lowpass',v:.05,bus})}
 const tones=[ch.c[0],ch.c[1],ch.c[2],ch.c[3],ch.c[0]+12,ch.c[1]+12,ch.c[2]+12],pat=i%2?[0,2,1,3,2,4,3,5]:[0,1,2,3,4,5,4,3];
 pat.forEach((p,j)=>{if(Math.random()<.1)return;const tt=t+j*(BAR/8)+Math.random()*.012,m=tones[p];nt(mf(m),tt,1.5,{type:'triangle',v:.075,a:.004,bus,lp:3200});nt(mf(m+12),tt,.7,{v:.018,a:.003,bus})});
 if(Math.random()<.5){const m=ch.c[Math.random()*4|0]+24;nt(mf(m),t+BAR*(.3+Math.random()*.6),2.4,{v:.04,a:.004,bus})}}
function tick(){const c=A.c;if(!c||!A.on)return;while(A.next<c.currentTime+1.5){bar(A.next,A.bar++);A.next+=BAR}}
function musicStart(){
 const c=A.c;if(!c||A.on)return;A.on=true;
 A.mus.gain.cancelScheduledValues(c.currentTime);A.mus.gain.setTargetAtTime(.8,c.currentTime,1.8);
 const s=c.createBufferSource();s.buffer=A.nb;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.6;
 const g=c.createGain();g.gain.value=.022;const lf=c.createOscillator();lf.frequency.value=.11;const lg=c.createGain();lg.gain.value=.013;lf.connect(lg);lg.connect(g.gain);
 s.connect(f);f.connect(g);g.connect(A.mus);s.start();lf.start();A.wind={s,lf};
 A.next=c.currentTime+.15;A.bar=0;clearInterval(A.tm);A.tm=setInterval(tick,300);tick()}
function musicStop(){
 if(!A.on)return;A.on=false;clearInterval(A.tm);const c=A.c,w=A.wind;A.wind=null;
 A.mus.gain.cancelScheduledValues(c.currentTime);A.mus.gain.setTargetAtTime(0,c.currentTime,.5);
 setTimeout(()=>{try{w&&(w.s.stop(),w.lf.stop())}catch(e){}},2500)}
function syncMusic(){
 try{
  if(castleOn()&&sndOn()&&!document.hidden){const c=actx();if(!c)return;
   if(c.state==='running')musicStart();else if(c.resume)c.resume().then(()=>{if(castleOn()&&sndOn()&&!document.hidden)musicStart()}).catch(()=>{})}
  else musicStop()}catch(e){}}
const rdy=()=>{try{const c=actx();return c&&c.state==='running'&&sndOn()?c:null}catch(e){return null}};
const PENT=[0,2,4,7,9];
function sfxBuild(k,n){
 const c=rdy();if(!c)return;const t=c.currentTime+.01,cnt=Math.min(k,6);
 for(let j=0;j<cnt;j++){const idx=n-k+j+1,f=mf(62+PENT[idx%5]+12*(Math.floor(idx/5)%3)),tt=t+j*.07;nt(f,tt,.9,{type:'triangle',v:.09,a:.004});nt(f*2,tt+.03,.5,{v:.03,a:.003})}
 nt(130,t,.22,{to:48,v:.28,a:.003,bus:A.dry});nz(t,.07,{f:1600,q:1.2,v:.07})}
function sfxCrumble(){const c=rdy();if(!c)return;const t=c.currentTime+.01;nz(t,.35,{f:900,to:200,v:.1,q:.7});nt(80,t,.3,{to:40,v:.18,a:.003,bus:A.dry})}
function sfxOn(){const c=rdy();if(!c)return;const t=c.currentTime+.02;for(let i=0;i<9;i++){const m=62+[0,2,4,7,9,12,14,16,19][i];nt(mf(m),t+i*.075,1.2,{type:'triangle',v:.07,a:.004});nt(mf(m+12),t+i*.075+.02,.8,{v:.02,a:.003})}nt(mf(86),t+.7,2.2,{v:.05,a:.004})}
function sfxOff(){const c=rdy();if(!c)return;const t=c.currentTime+.02;[81,76,72,69].forEach((m,i)=>nt(mf(m),t+i*.1,.9,{type:'triangle',v:.06,a:.004}))}
function sfxPop(){
 const c=rdy();if(!c)return;const t=c.currentTime+.01;
 nt(500,t,.38,{to:1900,v:.035,a:.02,bus:A.dry});
 nt(95,t+.38,.35,{to:40,v:.22,a:.003,bus:A.dry});nz(t+.38,.55,{f:1100,to:140,type:'lowpass',v:.16,q:.7});
 for(let i=0;i<7;i++)nz(t+.42+Math.random()*.7,.03,{f:3500,type:'highpass',v:.05,q:.5})}
function sfxDone(){
 const c=rdy();if(!c)return;const t=c.currentTime+.05,DS=[0,2,4,5,7,9,11];
 [[62,66,69,74],[57,61,64,69],[62,66,69,74]].forEach((cc,i)=>{const tt=t+i*.55;
  cc.forEach((m,j)=>nt(mf(m),tt,i===2?3.4:1.2,{type:'sawtooth',v:.032,a:.06,h:i===2?1.3:.2,lp:700,lpTo:2600,det:j%2?4:-4}));nt(mf(cc[0]-24),tt,1.5,{v:.15,a:.03})});
 for(let k=0;k<16;k++)nt(mf(62+DS[k%7]+12*Math.floor(k/7)),t+1.1+k*.055,1.3,{type:'triangle',v:.06,a:.004});
 for(let i=0;i<10;i++)nt(mf([86,88,90,93,95,98][i%6]),t+1.4+Math.random()*2.2,2.2,{v:.035,a:.004});
 for(let i=0;i<8;i++)nt(85-i*3,t+i*.07,.5,{to:45,v:.1+i*.025,a:.003,bus:A.dry})}
const unlock=()=>{A.unl=1;try{const c=actx();if(c&&c.state==='suspended'&&c.resume)c.resume()}catch(e){}if(CS.on)syncMusic()};
['pointerdown','keydown','touchstart','click'].forEach(ev=>addEventListener(ev,unlock,{passive:true,capture:true}));
document.addEventListener('visibilitychange',syncMusic);
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#sndBtn'))setTimeout(syncMusic,80)},true);

// ---------- نقطة الدخول (نفس الاسم القديم) ----------
function castleImpl(){
 const on=castleOn();cv.hidden=!on;
 if(!on){if(CS.on){CS.on=false;stopLoop();musicStop();sfxOff();CS.L=null;CS.W=0;ck=''}return}
 const first=!CS.on;
 if(first){CS.on=true;CS.prog=0;CS.cel=false;CS.n=0;CS.parts=[];CS.q=[];CS.ban=-99;fit(true)}
 const kx=E.textContent;
 if(!first&&kx===ck){syncMusic();return}
 ck=kx;
 const n=E.innerText.split('\n').filter(x=>x.replace(/\u200b/g,'').trim()).length;
 CS.target=Math.min(1,n/TOTAL);
 if(!first&&n>CS.n){sfxBuild(n-CS.n,n);CS.pulse=1}
 if(!first&&n<CS.n)sfxCrumble();
 CS.n=n;
 if(first)sfxOn();
 startLoop();syncMusic()}
_castle=castleImpl;setInterval(castleImpl,5000);castleImpl();
})();
})();;
/* ترقية رأس الترتيب القديم (⠿) إلى التصميم الجديد */
(function(){const H='<i class="gi"></i><span class="ht">اسحب للترتيب<small>اشخط يمين أو يسار للمسح</small></span>';
const E=document.getElementById('editor');if(!E)return;
const up=()=>E.querySelectorAll('.ord .hd:not(.gd)').forEach(h=>{h.classList.add('gd');h.innerHTML=H});
up();new MutationObserver(up).observe(E,{childList:true,subtree:true})})();;
/* نافذة التعليمات */
(function(){
 const btn=document.getElementById('helpBtn');if(!btn)return;
 const ov=document.createElement('div');ov.id='hlpOv';ov.hidden=true;
 ov.innerHTML='<div id="hlpBox" role="dialog" aria-modal="true" aria-label="التعليمات"><h2>📖 التعليمات</h2><div id="hlpBody">'
 +'<div class="gt">الأزرار</div>'
 +'<div class="it">اكتب اسم الزر ثم مسافة فيتحول إلى زر ⌨️</div>'
 +'<div class="it">اسحب الأزرار من الشريط إلى النص</div>'
 +'<div class="it">اضغط مرتين على أي زر لتغيير اسمه</div>'
 +'<div class="it">اضغط ✏️ لتعديل أزرار الشريط</div>'
 +'<div class="gt">الأوامر</div>'
 +'<div class="it">اكتب الكلمة ثم مسافة:</div>'
 +'<div class="cp"><span>مهمة</span><span>مسودة</span><span>تنبيه</span><span>تاريخ</span><span>تحفيز</span><span>عنوان</span><span>خطة</span><span>ترتيب</span><span>خلفية</span></div>'
 +'<div class="nt">«ترتيب»: اسحبها لترتيبها، واشخطها يمين أو يسار للمسح</div>'
 +'<div class="nt">«خلفية»: تشغّل أو تطفّي القلعة</div>'
 +'<div class="gt">الستايل</div>'
 +'<div class="it">اكتب «ستايل» ثم اسم الستايل ثم مسافة:</div>'
 +'<div class="cp"><span>ملكي</span><span>ناري</span><span>هادي</span><span>دفتر</span><span>نيون</span><span>عادي</span></div>'
 +'</div><button id="hlpX" type="button">تمام</button></div>';
 document.body.appendChild(ov);
 const open=()=>{ov.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));document.getElementById('hlpBody').scrollTop=0};
 const close=()=>{ov.classList.remove('on');setTimeout(()=>{ov.hidden=true},230)};
 btn.addEventListener('click',open);
 document.getElementById('hlpX').addEventListener('click',close);
 ov.addEventListener('click',e=>{if(e.target===ov)close()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()});
})();;

/* تسجيل العمل دون اتصال (PWA) */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})})}
