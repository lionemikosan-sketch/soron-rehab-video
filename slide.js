/* =================== スライド版エンジン（Enterで1段ずつ） ===================
   合図(cue)の時刻を「押した瞬間」にする。絵の時計Tは止めないので、歩く・話すなどの動きは続く。 */
(()=>{
const SC=window.SCRIPT,TM=window.TIMING,$=i=>document.getElementById(i);
const host=$("scenes");
SC.forEach(s=>{const d=document.createElement("div");d.className="scene";d.id=s.id;d.innerHTML=HTML[s.id];host.appendChild(d);});
const sceneEls=SC.map(s=>$(s.id));
const nodes=sceneEls.map(el=>({
  on:[...el.querySelectorAll("[data-on]")].map(e=>[e,e.dataset.on.split(" ")]),
  off:[...el.querySelectorAll("[data-off]")].map(e=>[e,e.dataset.off.split(" ")]),
  hl:[...el.querySelectorAll("[data-hl]")].filter(e=>e.dataset.hl).map(e=>[e,e.dataset.hl.split(" ")]),
  cls:[...el.querySelectorAll("[data-cls]")].map(e=>{const [c,k]=e.dataset.cls.split(":");return [e,c,k];})
}));
const dyn=sceneEls.map(el=>{const m={};el.querySelectorAll("[data-dyn]").forEach(e=>m[e.dataset.dyn]=e);return m;});
const LEAD=.35;                         // スライドが切り替わってから最初の動きまで
let cur=0,step=0,T=0,st=[],started=false,ended=false,cc=true,black=false;
const sub=$("sub"),subAv=sub.querySelector(".av"),subNm=sub.querySelector(".nm"),subTx=sub.querySelector(".tx"),think=$("think"),pips=$("pips"),dots=$("dots");
SC.forEach(()=>dots.appendChild(document.createElement("i")));
const gap=(a,b)=>TM[SC[cur].id].lines[b].t-TM[SC[cur].id].lines[a].t;

function render(){
  const s=SC[cur],L=s.lines;
  let idx=-1;st.forEach((x,i)=>{if(T>=x)idx=i;});
  const q={};L.forEach((l,i)=>{if(i<st.length&&l.cue&&!(l.cue in q))q[l.cue]=st[i];});
  const reached=new Set();for(let i=0;i<=idx;i++)if(L[i].cue)reached.add(L[i].cue);
  const now=idx>=0?L[idx].cue:"",N=nodes[cur];
  N.on.forEach(([e,c])=>e.classList.toggle("show",c.some(x=>reached.has(x))));
  N.off.forEach(([e,c])=>e.classList.toggle("gone",c.some(x=>reached.has(x))));
  N.hl.forEach(([e,c])=>e.classList.toggle("hl",c.includes(now)));
  N.cls.forEach(([e,c,k])=>e.classList.toggle(k,reached.has(c)));
  if(DRAW[s.id])DRAW[s.id](T,{ct:k=>k in q?q[k]:1e9,has:k=>k in q&&T>=q[k],now,el:k=>dyn[cur][k]});
  const l=L[Math.max(0,idx)],isM=l.sp==="森";
  sub.classList.toggle("off",!cc||idx<0);
  if(subTx.textContent!==l.text){sub.classList.toggle("mori",isM);subAv.style.backgroundImage=isM?"var(--avM)":"var(--avO)";subNm.textContent=l.sp;subTx.textContent=l.text;}
  think.classList.toggle("on",idx>=0&&!!TM[s.id].lines[idx].pause);
}
function chrome(){                       // 切り替え時だけ変わる部分
  const s=SC[cur];sceneEls.forEach((el,i)=>el.classList.toggle("active",i===cur));
  document.body.className="deck "+s.id+(cc?"":" nocc")+(black?" black":"");
  document.querySelector("#crumb .no").textContent=cur+1;$("ctitle").textContent=s.title;
  [...dots.children].forEach((d,i)=>{d.className=i<cur?"done":i===cur?"now":"";});
  pips.innerHTML=s.lines.map((_,i)=>`<i class="${i<=step?"on":""}"></i>`).join("");
  $("pos").textContent=`${cur+1} / ${SC.length}`;
  $("next").classList.toggle("on",ended);
  [...$("list").querySelectorAll("button")].forEach((b,i)=>b.classList.toggle("now",i===cur));
  try{history.replaceState(null,"","#"+(cur+1)+"."+(step+1));}catch(e){}
}
// k番目まで出た状態で開く。done=true なら動き終わった姿（戻るとき）、false なら k 番目をいま動かす
function show(i,k,done){
  const el=sceneEls[i],tl=TM[SC[i].id].lines;cur=i;step=k;ended=false;
  const base=done?tl[k].end:tl[k].t-LEAD;st=tl.slice(0,k+1).map(x=>x.t);T=base;
  el.classList.add("no-tr");chrome();render();void el.offsetWidth;el.classList.remove("no-tr");
}
function next(){
  if(black)return blk(false);if(!started)return start();if(ended)return;
  if(step<SC[cur].lines.length-1){step++;st.push(T);chrome();render();}
  else if(cur<SC.length-1)show(cur+1,0,false);
  else{ended=true;chrome();}
}
function back(){
  if(black)return blk(false);if(!started)return;
  if(ended){ended=false;return chrome();}
  if(step>0){st.pop();step--;st=st.map((x,i)=>Math.min(x,T-(TM[SC[cur].id].lines[step].end-TM[SC[cur].id].lines[i].t)));chrome();render();}
  else if(cur>0)show(cur-1,SC[cur-1].lines.length-1,true);
}
function jump(i){if(!started)start(true);if(i>=0&&i<SC.length){menu(false);show(i,0,false);}}
function start(stay){started=true;$("start").classList.add("hide");if(!stay)full(true);show(cur,step,false);}
function full(on){try{const d=document;if(on===!!d.fullscreenElement)return;const p=on?d.documentElement.requestFullscreen():d.exitFullscreen();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
function caption(){cc=!cc;try{localStorage.setItem("soron-cc",cc?"1":"0");}catch(e){}chrome();render();}
function blk(v){black=v;chrome();}
function menu(v){$("list").classList.toggle("on",v);}
const menuOn=()=>$("list").classList.contains("on");

let last=null;
function loop(ts){
  const dt=last==null?0:Math.min(.1,(ts-last)/1000);last=ts;
  if(started){T+=dt;
    // 早く押したときは、前の段の動きをなめらかに追いつかせる
    for(let j=0;j<st.length-1;j++){const g=st[step]-gap(j,step);if(st[j]>g)st[j]+=(g-st[j])*(1-Math.exp(-dt*5));}
    render();}
  requestAnimationFrame(loop);
}

/* 操作 */
$("list").querySelector("div").innerHTML=SC.map((s,i)=>`<button><b>${i+1}</b>${s.title}</button>`).join("");
[...$("list").querySelectorAll("button")].forEach((b,i)=>b.onclick=e=>{e.stopPropagation();jump(i);b.blur();});
$("list").onclick=e=>{e.stopPropagation();menu(false);};
// 絵は毎コマ描き直すので click は消えることがある → 離した瞬間(pointerup)で受ける
$("viewport").addEventListener("pointerup",e=>{if(e.button===0&&!e.target.closest("#next"))next();});
$("again").onclick=()=>show(0,0,false);
const B={bPrev:back,bNext:next,bCC:caption,bList:()=>menu(!menuOn()),bFS:()=>full(!document.fullscreenElement)};
Object.entries(B).forEach(([k,f])=>$(k).onclick=e=>{e.stopPropagation();f();$(k).blur();});
addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
  const c=e.code,k=e.key;let f=null;
  if(c==="Escape"){menu(false);return;}
  if(menuOn()&&(c==="Enter"||c==="NumpadEnter"||c==="Space")&&document.activeElement.closest&&document.activeElement.closest("#list"))return;
  if(c==="Enter"||c==="NumpadEnter"||k==="Enter")f=menuOn()?()=>menu(false):e.shiftKey?back:next;
  else if(["ArrowRight","ArrowDown","PageDown","Space"].includes(c)||k==="PageDown")f=next;
  else if(["ArrowLeft","ArrowUp","PageUp","Backspace"].includes(c)||k==="PageUp")f=back;
  else if(c==="KeyC")f=caption;else if(c==="KeyF")f=B.bFS;else if(c==="KeyL")f=B.bList;
  else if(c==="KeyB")f=()=>blk(!black);else if(c==="Home")f=()=>jump(0);
  if(f){e.preventDefault();if(!e.repeat)f();}   // 押しっぱなしでは進まない
});
let hide;addEventListener("mousemove",()=>{document.documentElement.classList.add("mv");clearTimeout(hide);hide=setTimeout(()=>document.documentElement.classList.remove("mv"),1800);});
function fit(){const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight,s=Math.min(w/1280,h/720),v=$("viewport").style,g=$("stage").style;
  v.width=1280*s+"px";v.height=720*s+"px";g.width="1280px";g.height="720px";g.transformOrigin="top left";g.transform=`scale(${s})`;}
addEventListener("resize",fit);fit();
try{if(localStorage.getItem("soron-cc")==="0")cc=false;}catch(e){}
const m=/^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
if(m&&SC[m[1]-1]){cur=m[1]-1;step=Math.min(SC[cur].lines.length,Math.max(1,+(m[2]||1)))-1;if(cur||step){show(cur,step,true);started=true;$("start").classList.add("hide");}}
if(!started)show(0,0,true);
requestAnimationFrame(loop);
/* 点検用 */
window.SLIDE={next,back,show,render,menu,SC,sceneEls,state:()=>({cur,step,started,ended,black,cc,T}),tick:d=>{for(let a=0;a<d;a+=.1){T+=.1;for(let j=0;j<st.length-1;j++){const g=st[step]-gap(j,step);if(st[j]>g)st[j]+=(g-st[j])*(1-Math.exp(-.5));}}render();}};
})();
