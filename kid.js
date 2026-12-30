/* 子ども・大人の人物図（正面）と赤ちゃん・脳の図。姿勢はすべて数値で渡し、歩き方は時刻 t から計算する */
(()=>{
const R=Math.PI/180,n=x=>(+x).toFixed(1),pi2=Math.PI*2,S=Math.sin,C=Math.cos,mx=Math.max;
const SKIN="#F9D3B4",LINE="#8A5A3C";
/* 人物：o={x,y,s, hx,hy(骨盤のずれ), lean, head, L:{fx,fy,kx,tip,rot}, Rt:{…}, aL:[肩,肘], aR, shirt,pants,hair,shoe, eye, mouth, hd(頭の大きさ), lg(脚の長さ), hl:{lL,lR,aL,aR,tr}, mark, front} 左右は画面の左右 */
function kid(o){
 const lg=o.lg||1,hd=o.hd||1,H=92*lg,hy=H+(o.hy||0),hx=o.hx||0,sk=o.skin||SKIN,HL=o.hl||{},hc=o.hlc||"#E5484D",w=o.w||1;
 const limb=(p,c,wd,h)=>(h?`<path d="${p}" stroke="${hc}" stroke-width="${wd+9}" opacity=".35"/>`:"")+`<path d="${p}" stroke="${h?hc:c}" stroke-width="${wd}"/>`;
 const leg=(sd,q,h)=>{q=q||{};const fx=q.fx==null?sd*15:q.fx,fy=q.fy||0,tip=q.tip||0,ax=fx,ay=fy+11+tip*13,X=hx+sd*13,Y=hy,kx=(X+ax)/2+(q.kx||0),ky=(Y+ay)/2+(q.ky||0);
  const pt=`M${n(X)},${n(-Y)} L${n(kx)},${n(-ky)}`,sh=`M${n(kx)},${n(-ky)} L${n(ax)},${n(-ay)}`,mu=o.mark==="muscle";
  const sc=o.shoe||"#6B625C",rt=q.rot||0;
  const ft=tip>.3?`<path d="M-8,-9 Q-11,8 -8,18 Q0,25 8,18 Q11,8 8,-9Z" fill="${sc}"/>`:`<path d="M-9,-8 Q-13,4 -12,9 Q0,14 12,9 Q13,4 9,-8Z" fill="${sc}"/>`;
  return `<g stroke-linecap="round" stroke-linejoin="round" fill="none">${limb(sh,sk,15,h)}<g transform="translate(${n(ax)},${n(-ay)}) rotate(${n(rt)})" stroke="none">${ft}</g>${limb(pt,sk,18,h)}<path d="M${n(X)},${n(-Y)} L${n(X+(kx-X)*(o.pl||.6))},${n(-(Y+(ky-Y)*(o.pl||.6)))}" stroke="${h?hc:o.pants||"#4B6A9B"}" stroke-width="23"/>
  ${mu?`<path d="${pt}" stroke="#D22" stroke-width="9" opacity=".75"/><path d="${sh}" stroke="#D22" stroke-width="7" opacity=".75"/>`:""}${q.afo?`<path d="M${n(ax-9)},${n(-ay+6)} L${n(ax-9+(kx-ax)*.75)},${n(-(ay+(ky-ay)*.75))} M${n(ax+9)},${n(-ay+6)} L${n(ax+9+(kx-ax)*.75)},${n(-(ay+(ky-ay)*.75))}" stroke="#2563EB" stroke-width="5"/><path d="M${n(ax+(kx-ax)*.65-10)},${n(-(ay+(ky-ay)*.65))} h20 M${n(ax-11)},${n(-ay+4)} h22" stroke="#2563EB" stroke-width="7"/>`:""}</g>`;};
 const arm=(sd,a,h)=>{a=a||[12,8];const t=a[0]*R,e=(a[0]+a[1])*R,x=sd*25,y=-62,ex=x+sd*34*S(t),ey=y+34*C(t),wx=ex+sd*32*S(e),wy=ey+32*C(e),mu=o.mark==="muscle";
  return `<g stroke-linecap="round" stroke-linejoin="round" fill="none">${limb(`M${n(x)},${y} L${n(ex)},${n(ey)} L${n(wx)},${n(wy)}`,sk,13,h)}<path d="M${n(x)},${y} L${n(x+(ex-x)*.6)},${n(y+(ey-y)*.6)}" stroke="${h?hc:o.shirt||"#F4A259"}" stroke-width="18"/>${mu?`<path d="M${n(x)},${y} L${n(ex)},${n(ey)} L${n(wx)},${n(wy)}" stroke="#D22" stroke-width="6" opacity=".7"/>`:""}<circle cx="${n(wx)}" cy="${n(wy)}" r="${a[2]?7.5:8.5}" fill="${sk}" stroke="none"/>${a[2]?`<path d="M${n(wx-5)},${n(wy)} h10" stroke="${LINE}" stroke-width="1.8"/>`:""}</g>`;};
 const eye=o.eye||"open",E=eye==="open"?`<circle cx="-12" cy="2" r="3.6"/><circle cx="12" cy="2" r="3.6"/>`:eye==="zz"?`<path d="M-17,2 q5,5 10,0 M7,2 q5,5 10,0" fill="none" stroke="#3A2A20" stroke-width="2.6" stroke-linecap="round"/>`:`<path d="M-17,4 q5,-7 10,0 M7,4 q5,-7 10,0" fill="none" stroke="#3A2A20" stroke-width="2.8" stroke-linecap="round"/>`;
 const Mo=o.mouth==="o"?`<ellipse cy="16" rx="4.5" ry="5" fill="#B4493A"/>`:o.mouth==="flat"?`<path d="M-5,16 h10" stroke="#B4493A" stroke-width="2.6" stroke-linecap="round"/>`:`<path d="M-7,13 q7,8 14,0" fill="none" stroke="#B4493A" stroke-width="2.6" stroke-linecap="round"/>`;
 const hr=o.hair||"#4A3428",HR=o.girl?`<path d="M-35,6 C-42,-51 42,-51 35,6 C32,-10 22,-16 8,-17 C-8,-17 -26,-12 -28,2Z" fill="${hr}"/><circle cx="-37" cy="8" r="10" fill="${hr}"/><circle cx="37" cy="8" r="10" fill="${hr}"/>`:`<path d="M-34,2 C-41,-52 41,-52 34,2 C30,-8 26,-13 16,-15 C2,-12 -14,-12 -24,-17 C-29,-12 -31,-6 -34,2Z" fill="${hr}"/>`;
 const seeB=o.mark==="brain"||o.brain;
 const face=seeB?`<circle r="34" fill="${sk}"/><path d="M-30,-2 C-34,-36 34,-36 30,-2 C26,4 8,0 0,3 C-8,0 -26,4 -30,-2Z" fill="#F7B6B2" stroke="#D98A86" stroke-width="2"/><path d="M0,-27 V1 M-20,-14 q8,-6 12,2 M20,-14 q-8,-6 -12,2" fill="none" stroke="#D98A86" stroke-width="2"/>${o.mark==="brain"?`<circle cx="${o.bx==null?13:o.bx}" cy="-13" r="${o.br||8}" fill="#D22"/><circle cx="${o.bx==null?13:o.bx}" cy="-13" r="${(o.br||8)+5}" fill="none" stroke="#D22" stroke-width="2.5" opacity=".6"/>`:""}<g transform="translate(0,8) scale(.9)" fill="#3A2A20">${E}${Mo}</g>`:`<circle r="34" fill="${sk}"/><circle cx="-35" cy="4" r="6" fill="${sk}"/><circle cx="35" cy="4" r="6" fill="${sk}"/>${HR}<circle cx="-21" cy="11" r="5" fill="#F4A79A" opacity=".6"/><circle cx="21" cy="11" r="5" fill="#F4A79A" opacity=".6"/><g fill="#3A2A20">${E}${Mo}</g>`;
 const tw=(o.shirt||"#F4A259");
 const trunk=`<g transform="translate(${n(hx)},${n(-hy)}) rotate(${n(o.lean||0)}) scale(${w},1)">${o.armBack?arm(-1,o.aL,HL.aL)+arm(1,o.aR,HL.aR):""}${HL.tr?`<path d="M-22,4 L-24,-62 Q0,-76 24,-62 L22,4Z" fill="${hc}" stroke="${hc}" stroke-width="12" stroke-linejoin="round" opacity=".55"/>`:""}<path d="M-6,-64 h12 v-12 h-12Z" fill="${sk}"/><path d="M-20,-8 L-27,-60 Q-24,-70 -10,-71 L10,-71 Q24,-70 27,-60 L20,-8Z" fill="${tw}"/><path d="M-22,-14 L22,-14 L24,8 Q0,14 -24,8Z" fill="${o.pants||"#4B6A9B"}"/>
 ${o.mark==="spine"?`<path d="M0,-68 V6" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".85"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="-6" y="${-66+i*10.4}" width="12" height="7.6" rx="2.5" fill="${i>4?"#D22":"#E9D9BF"}" stroke="#B8A898" stroke-width="1"/>`).join("")}<circle cx="0" cy="-8" r="15" fill="none" stroke="#D22" stroke-width="3.5"/>`:""}
 ${o.armBack?"":arm(-1,o.aL,HL.aL)+arm(1,o.aR,HL.aR)}<g transform="translate(0,-74) rotate(${n(o.head||0)}) translate(0,${n(-31*hd)}) scale(${hd/w},${hd})">${face}</g></g>`;
 const legs=o.front==="R"?leg(-1,o.L,HL.lL)+leg(1,o.Rt,HL.lR):leg(1,o.Rt,HL.lR)+leg(-1,o.L,HL.lL);
 return `<g transform="translate(${n(o.x||0)},${n(o.y||0)}) scale(${n((o.s||1)*100)/100})" ${o.op!=null?`opacity="${n(o.op*100)/100}"`:""}>${o.shadow===0?"":`<ellipse cy="2" rx="46" ry="7" fill="#000" opacity=".1"/>`}${legs}${trunk}</g>`;
}
const up=x=>mx(0,x),sm=x=>{x=mx(0,Math.min(1,x));return x*x*(3-2*x);};
/* 歩き方：いずれも t（秒）の関数 */
const W={
 stand:()=>({}),
 normal:t=>{const p=S(t*4.4);return {hx:p*-3,L:{fy:up(p)*13,ky:up(p)*6},Rt:{fy:up(-p)*13,ky:up(-p)*6},aL:[14+p*6,8],aR:[14-p*6,8],front:p>0?"L":"R"};},
 /* はさみ脚：股関節内転・内旋、膝が触れ合い、つま先立ちで交差 */
 cp:t=>{const p=S(t*3),a=up(p),b=up(-p);return {pl:.3,hx:p*-5,hy:-9,lean:p*-5,head:p*3,L:{fx:17-a*19,fy:a*10,kx:11-a*4,tip:1,rot:-13},Rt:{fx:-17+b*19,fy:b*10,kx:-11+b*4,tip:1,rot:13},aL:[36+p*6,48],aR:[36-p*6,48],front:p>0?"L":"R"};},
 /* 動揺性歩行：体幹を左右に大きく振る */
 dmd:t=>{const p=S(t*3.4);return {hx:p*7,lean:p*13,head:p*-7,L:{fx:-19,fy:up(p)*8},Rt:{fx:19,fy:up(-p)*8},aL:[24,4],aR:[24,4]};},
 /* 分回し：画面右の脚を伸ばしたまま外へ回して振り出す。右の腕は曲がる */
 hemi:t=>{const u=(t*.55)%1,sw=u<.55?S(u/.55*Math.PI):0,st=u>=.55?S((u-.55)/.45*Math.PI):0;return {hx:-6*sw+3*st,hy:sw*2,lean:-8*sw,L:{fy:st*12,ky:st*6},Rt:{fx:16+30*sw,fy:sw*9,tip:.35,rot:8},aL:[12,8],aR:[14,-112,1]};},
 /* 失調：足を広げ、不規則にふらつく */
 ataxic:t=>{const p=S(t*3),w=S(t*2.1)+.6*S(t*5.3+1);return {hx:p*-5+w*4,lean:w*6,head:-w*5,L:{fx:-34+w*2,fy:up(p)*12,ky:up(p)*5},Rt:{fx:34+S(t*1.7)*4,fy:up(-p)*12,ky:up(-p)*5},aL:[54+S(t*3.7)*13,14+w*8],aR:[54+S(t*3.1+2)*13,14-w*8],mouth:"flat"};},
 /* アテトーゼ：ゆっくりくねる動き。A＝強さ 0〜1 */
 athe:(t,A)=>{A=A==null?1:A;const f=(a,b,c)=>S(t*a+c)*.65+S(t*b+c*1.7)*.45;return {hx:f(.9,1.6,0)*4*A,lean:f(.8,1.5,1)*9*A,head:f(1.1,1.9,2)*17*A,L:{fx:-17+f(.9,1.7,3)*5*A,kx:f(1,1.8,4)*5*A,rot:f(1.2,2,1)*14*A},Rt:{fx:17+f(.8,1.5,5)*6*A,kx:f(1.1,1.7,6)*5*A,rot:f(1.3,1.9,3)*14*A},aL:[14+A*(38+f(1.1,2,2)*42),8+A*(20+f(1.3,2.2,4)*62)],aR:[14+A*(46+f(.9,1.8,5)*46),8+A*(-14+f(1.2,2.1,1)*66)]};}
};
/* 赤ちゃん（横向き・座位）と胎児 */
const face=(x,y,r,e)=>`<g transform="translate(${x},${y}) scale(${r/30})"><circle r="30" fill="${SKIN}"/><path d="M-6,-29 q6,-10 10,-1" stroke="#4A3428" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-16" cy="9" r="5" fill="#F4A79A" opacity=".6"/><circle cx="16" cy="9" r="5" fill="#F4A79A" opacity=".6"/>${e==="zz"?`<path d="M-15,1 q5,5 10,0 M5,1 q5,5 10,0" fill="none" stroke="#3A2A20" stroke-width="2.8" stroke-linecap="round"/>`:`<circle cx="-10" r="3.4" fill="#3A2A20"/><circle cx="10" r="3.4" fill="#3A2A20"/>`}<path d="M-5,11 q5,6 10,0" fill="none" stroke="#B4493A" stroke-width="2.6" stroke-linecap="round"/></g>`;
function baby(k,x,y,s,o){o=o||{};const c=o.c||"#FFE08A",t=o.t||0,b=S(t*3)*4;let g="";
 const st=(d,w,cc)=>`<path d="${d}" stroke="${cc||SKIN}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(k==="womb")g=`<circle cy="-52" r="52" fill="#FBD3CF" stroke="#E9A19B" stroke-width="4"/><g transform="translate(2,${-52+b*.4}) rotate(18)">${st("M12,6 C34,14 26,38 4,34",24)}${st("M16,26 C2,30 -8,22 -10,14",11)}${st("M10,10 C-2,14 -8,8 -12,4",9)}<circle cx="-4" cy="-12" r="21" fill="${SKIN}"/><path d="M-16,-10 q4,4 8,0" stroke="#3A2A20" stroke-width="2.4" fill="none"/></g>`;
 if(k==="lie")g=`<rect x="-66" y="-14" width="132" height="14" rx="7" fill="#E9DED2"/>${st(`M34,-24 L50,${-48-b} L62,${-42-b}`,11)}${st(`M26,-24 L38,${-52+b} L52,${-50+b}`,11)}<path d="M-18,-44 Q10,-54 34,-38 Q44,-26 34,-14 L-18,-14Z" fill="${c}"/>${st(`M-8,-38 L4,${-60+b}`,10)}${face(-38,-34,22,o.e)}`;
 if(k==="sit")g=`${st("M-14,-12 L-44,-10",17,c)}${st("M14,-12 L44,-10",17,c)}<circle cx="-50" cy="-12" r="9" fill="${SKIN}"/><circle cx="50" cy="-12" r="9" fill="${SKIN}"/><path d="M-24,-4 Q-30,-52 0,-54 Q30,-52 24,-4Z" fill="${c}"/>${st(`M-20,-42 L-36,${-26+b}`,11)}${st(`M20,-42 L36,${-26-b}`,11)}${face(b*.4,-78,29,o.e)}`;
 if(k==="crawl")g=`${st(`M34,-40 L${40+b},-12 L58,-6`,15)}${st(`M-16,-42 L${-22-b},-6`,12)}<path d="M-28,-54 Q6,-66 42,-50 Q52,-36 38,-26 Q0,-30 -26,-34Z" fill="${c}"/>${st(`M30,-38 L${28-b},-10 L46,-5`,16,c)}${st(`M-20,-42 L${-30+b},-6`,12)}${face(-44,-62,23,o.e)}`;
 return `<g transform="translate(${n(x)},${n(y)}) scale(${s})" ${o.op!=null?`opacity="${o.op}"`:""}>${k==="womb"?"":`<ellipse cy="1" rx="62" ry="6" fill="#000" opacity=".08"/>`}${g}</g>`;}
/* 脳（左を向いた横顔の断面風）。o.on={sp,at,ax} の強さ 0〜1 */
function brain(o){const on=o.on||{},t=o.t||0,g=(v)=>v?1:.28;let s="";
 s+=`<path d="M84,300 C70,262 40,262 48,236 C54,220 34,214 26,206 C22,198 44,176 48,150 C50,60 130,4 240,4 C360,4 440,84 440,186 C440,250 418,290 400,330 C392,360 398,410 404,470 L190,470 C192,430 184,404 158,398 C120,392 90,392 84,372 C80,350 92,330 84,300Z" fill="#FBE6D6" stroke="#E3BFA6" stroke-width="3"/>`;
 s+=`<path d="M232,232 C240,280 262,300 268,340 L272,470 L306,470 L302,340 C312,300 300,262 296,232Z" fill="#F6CFC4" stroke="#D99A90" stroke-width="3"/>`;
 s+=`<path d="M96,176 C78,140 92,92 130,78 C146,46 196,28 228,42 C262,22 318,30 338,58 C378,64 408,104 402,142 C420,172 410,212 384,226 C366,250 326,252 306,240 C286,254 244,252 232,238 C206,250 170,246 160,228 C126,232 98,208 96,176Z" fill="#F7BDB8" stroke="#D98A86" stroke-width="4"/>`;
 s+=`<path d="M130,78 C150,96 150,112 136,128 M228,42 C222,66 232,84 250,92 M338,58 C330,82 336,98 354,108 M402,142 C382,146 370,158 368,176 M96,176 C118,170 132,178 138,194 M178,62 C184,84 176,102 190,116 M290,42 C286,70 298,86 304,100 M326,232 C330,212 346,204 360,206" fill="none" stroke="#D98A86" stroke-width="3.5" stroke-linecap="round"/>`;
 s+=`<g opacity="${.45+.55*(on.ax||0)}"><path d="M312,262 C346,244 398,252 404,288 C408,326 366,346 334,334 C308,326 296,280 312,262Z" fill="${on.ax?"#2563EB":"#EBB1AA"}" stroke="${on.ax?"#1D4ED8":"#D98A86"}" stroke-width="4"/><path d="M322,276 C350,268 380,272 394,286 M318,294 C350,288 380,294 398,302 M324,314 C348,310 372,314 388,320" fill="none" stroke="${on.ax?"#BFD3FF":"#D98A86"}" stroke-width="3"/></g>`;
 s+=`<g opacity="${.45+.55*(on.at||0)}"><path d="M214,176 C218,146 266,140 284,160 C298,178 280,204 252,206 C228,208 212,198 214,176Z" fill="${on.at?"#7C3AED":"#EBA9B4"}" stroke="${on.at?"#5B21B6":"#D98A86"}" stroke-width="4"/><ellipse cx="248" cy="178" rx="15" ry="10" fill="${on.at?"#C4B5FD":"#F3C6C6"}"/></g>`;
 const pt="M262,38 C264,86 206,120 208,170 C210,214 268,226 280,290 C286,340 288,400 290,470";
 s+=`<path d="${pt}" fill="none" stroke="${on.sp?"#C2410C":"#C9A08F"}" stroke-width="${on.sp?13:7}" stroke-linecap="round" opacity="${on.sp?1:.6}"/>`;
 if(on.sp)s+=`<path d="${pt}" fill="none" stroke="#FFE3C7" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 26" stroke-dashoffset="${n(-t*46)}"/>`;
 return `<g transform="translate(${o.x||0},${o.y||0}) scale(${o.s||1})">${s}</g>`;}
/* 小さな脳アイコン（上から見た形） */
const icon=(x,y,s,les,r)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-46 C-14,-54 -40,-44 -42,-14 C-46,20 -28,48 -4,46 L0,42 L4,46 C28,48 46,20 42,-14 C40,-44 14,-54 0,-46Z" fill="#F7BDB8" stroke="#D98A86" stroke-width="3"/><path d="M0,-44 V42 M-34,-18 q14,-4 18,8 M34,-18 q-14,-4 -18,8 M-34,14 q14,-6 20,6 M34,14 q-14,-6 -20,6" fill="none" stroke="#D98A86" stroke-width="3" stroke-linecap="round"/>${les?`<circle cx="19" cy="-6" r="${r||10}" fill="#D22"/>`:""}</g>`;
window.K={kid,W,baby,brain,icon,sm,n};
})();
