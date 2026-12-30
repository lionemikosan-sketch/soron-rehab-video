/* =================== エンジン =================== */
const SC=window.SCRIPT, TM=window.TIMING;
const host=document.getElementById("scenes");
SC.forEach(s=>{const d=document.createElement("div");d.className="scene";d.id=s.id;d.innerHTML=HTML[s.id];host.appendChild(d);});
const sceneEls=SC.map(s=>document.getElementById(s.id));
const nodes=sceneEls.map(el=>({
  on:[...el.querySelectorAll("[data-on]")].map(e=>[e,e.dataset.on.split(" ")]),
  off:[...el.querySelectorAll("[data-off]")].map(e=>[e,e.dataset.off.split(" ")]),
  hl:[...el.querySelectorAll("[data-hl]")].filter(e=>e.dataset.hl).map(e=>[e,e.dataset.hl.split(" ")]),
  cls:[...el.querySelectorAll("[data-cls]")].map(e=>{const [c,k]=e.dataset.cls.split(":");return [e,c,k];})
}));
const nx=document.getElementById('next');document.getElementById('again').onclick=()=>{go(0);play();};
const offs=[];let total=0;SC.forEach(s=>{offs.push(total);total+=TM[s.id].dur;});
const player=new Audio();player.preload="auto";let loaded=-1;
function loadAudio(i){if(loaded!==i){loaded=i;player.src=TM[SC[i].id].audio;}}
player.addEventListener("ended",()=>{if(playing&&loaded===cur)go(cur+1);});
function startAudio(){if(!TM[SC[cur].id].audio)return;loadAudio(cur);const tt=t;if(player.readyState>=1)player.currentTime=tt;else player.addEventListener("loadedmetadata",()=>{player.currentTime=tt;},{once:true});player.playbackRate=rate;const p=player.play();
  if(p&&p.catch)p.catch(e=>{if(e.name==="NotAllowedError"){playing=false;document.getElementById("start").classList.remove("hide");}});}
let cur=0,t=0,playing=false,lastTs=null,rate=1,cc=true;

const dots=document.getElementById("dots");SC.forEach(()=>dots.appendChild(document.createElement("i")));
const seek=document.getElementById("seek");SC.forEach((s,i)=>{if(!i)return;const k=document.createElement("div");k.className="tick";k.style.left=(offs[i]/total*100)+"%";seek.appendChild(k);});
const sub=document.getElementById("sub"),subAv=sub.querySelector(".av"),subNm=sub.querySelector(".nm"),subTx=sub.querySelector(".tx");
const think=document.getElementById("think"),thinkBar=think.querySelector("i");
const fmt=x=>{x=Math.max(0,Math.floor(x));return Math.floor(x/60)+":"+String(x%60).padStart(2,"0");};
const cueT=SC.map(s=>{const m={};s.lines.forEach((l,i)=>{if(l.cue&&!(l.cue in m))m[l.cue]=TM[s.id].lines[i].t;});return m;});
const dyn=sceneEls.map(el=>{const m={};el.querySelectorAll("[data-dyn]").forEach(e=>m[e.dataset.dyn]=e);return m;});

function render(){
  const s=SC[cur],tm=TM[s.id];
  sceneEls.forEach((el,i)=>el.classList.toggle("active",i===cur));
  document.body.className=(document.body.classList.contains("rec")?"rec no-tr ":"")+s.id;
  document.querySelector("#crumb .no").textContent=cur+1;
  document.getElementById("ctitle").textContent=s.title;
  [...dots.children].forEach((d,i)=>{d.className=i<cur?"done":i===cur?"now":"";});
  let idx=-1;tm.lines.forEach((l,i)=>{if(t>=l.t)idx=i;});
  const reached=new Set();for(let i=0;i<=idx;i++){if(s.lines[i].cue)reached.add(s.lines[i].cue);}
  const now=idx>=0?s.lines[idx].cue:"";
  const N=nodes[cur];
  N.on.forEach(([e,c])=>e.classList.toggle("show",c.some(x=>reached.has(x))));
  N.off.forEach(([e,c])=>e.classList.toggle("gone",c.some(x=>reached.has(x))));
  N.hl.forEach(([e,c])=>e.classList.toggle("hl",c.includes(now)));
  N.cls.forEach(([e,c,k])=>e.classList.toggle(k,reached.has(c)));
  if(DRAW[s.id]){const q=cueT[cur];let cn="";tm.lines.forEach((l,i)=>{if(t>=l.t)cn=s.lines[i].cue||cn;});DRAW[s.id](t,{ct:k=>k in q?q[k]:1e9,has:k=>k in q&&t>=q[k],now:cn,el:k=>dyn[cur][k]});}
  if(idx>=0){
    const l=s.lines[idx],L=tm.lines[idx];const isM=l.sp==="森";
    sub.classList.toggle("mori",isM);subAv.style.backgroundImage=`url(img/${isM?"av_mori":"av_ohno"}.jpg)`;
    subNm.textContent=l.sp;subTx.textContent=l.text;
    sub.classList.toggle("talk",playing&&t<L.end);
    sub.classList.toggle("off",!cc);
    let p=null;tm.lines.forEach(L2=>{if(L2.pause&&t>=L2.pause[0]&&t<L2.pause[1])p=L2.pause;});
    think.classList.toggle("on",!!p);if(p)thinkBar.style.width=(100*(1-(t-p[0])/(p[1]-p[0])))+"%";
  }else{sub.classList.add("off");think.classList.remove("on");}
  const g=offs[cur]+t;seek.querySelector(".fill").style.width=(g/total*100)+"%";
  document.getElementById("time").textContent=fmt(g)+" / "+fmt(total);
  document.getElementById("bPlay").textContent=playing?"⏸":"▶";
}
function loop(ts){
  if(playing&&TM[SC[cur].id].audio){if(loaded===cur&&!player.ended&&player.readyState>=1&&!player.seeking)t=player.currentTime;}
  else if(playing&&lastTs!=null){t+=(ts-lastTs)/1000*rate;if(t>=TM[SC[cur].id].dur){go(cur+1);}}
  lastTs=ts;render();requestAnimationFrame(loop);
}
function stopAudio(){player.pause();}
function go(i,tt){
  if(i>=SC.length){playing=false;stopAudio();t=TM[SC[cur].id].dur;nx.classList.add('on');return;}
  nx.classList.remove('on');
  if(i<0)i=0;
  stopAudio();cur=i;t=tt||0;
  if(playing)startAudio();
}
function play(){nx.classList.remove('on');if(cur===SC.length-1&&t>=TM[SC[cur].id].dur-0.2){cur=0;t=0;}playing=true;document.getElementById("start").classList.add("hide");startAudio();}
function pause(){playing=false;stopAudio();}
function toggle(){playing?pause():play();}
function seekGlobal(g){let i=0;while(i<SC.length-1&&g>=offs[i+1])i++;go(i,Math.max(0,g-offs[i]));}

document.getElementById("start").onclick=play;
document.getElementById("bPlay").onclick=toggle;
document.getElementById("bPrev").onclick=()=>go(t>2?cur:cur-1);
document.getElementById("bNext").onclick=()=>go(cur+1);
document.getElementById("rate").onchange=e=>{rate=+e.target.value;player.playbackRate=rate;};
const bCC=document.getElementById("bCC");bCC.onclick=()=>{cc=!cc;bCC.textContent="字幕 "+(cc?"ON":"OFF");};
document.getElementById("bFS").onclick=()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{});}catch(e){}};
seek.onclick=e=>{const r=seek.getBoundingClientRect();seekGlobal((e.clientX-r.left)/r.width*total);};
addEventListener("keydown",e=>{
  if(e.code==="Space"){e.preventDefault();toggle();}
  else if(e.key==="ArrowRight")go(cur+1);
  else if(e.key==="ArrowLeft")go(t>2?cur:cur-1);
  else if(e.key==="c"||e.key==="C")bCC.click();
  else if(e.key==="f"||e.key==="F")document.getElementById("bFS").click();
});
(function(){const vp=document.getElementById("viewport"),st=document.getElementById("stage"),ct=document.getElementById("ctrl");
 window.fit=function(){const rec=document.body.classList.contains("rec");vp.style.width="0px";ct.style.width="0px";
  const iw=document.documentElement.clientWidth,ih=document.documentElement.clientHeight,W=iw-(rec?0:12);let s=W/1280;
  for(let k=0;k<3;k++){ct.style.width=Math.max(Math.min(640,iw),Math.min(iw,1280*s))+"px";s=Math.min(W/1280,(ih-(rec?0:ct.offsetHeight+16))/720);}
  vp.style.width=1280*s+"px";vp.style.height=720*s+"px";vp.style.transform="none";
  st.style.width="1280px";st.style.height="720px";st.style.transformOrigin="top left";st.style.transform=`scale(${s})`;};})();
const qs=new URLSearchParams(location.search);
if(qs.has("rec")){document.body.classList.add("rec","no-tr");document.getElementById("start").classList.add("hide");}
addEventListener("resize",fit);fit();
if(qs.has("t"))seekGlobal(+qs.get("t"));
if(qs.has("scene"))go(+qs.get("scene")-1,+(qs.get("st")||0));
requestAnimationFrame(loop);
