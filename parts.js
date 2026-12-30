/* 5本共通の絵の部品。すべて「時刻 t」から計算する SVG（kid.js の人物を使う） */
const {kid,W,brain,icon,sm,n}=K;
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10Z" fill="context-stroke"/></marker></defs></svg>`);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,S=Math.sin,C=Math.cos;
const OR="#C2410C",O2="#E8710A",RD="#B91C1C",GN="#15803D",BL="#2563EB",PU="#7C3AED",PK="#DB2777",TE="#0F766E",NV="#1E3A5F",INK="#2A2523",SUB="#6B625C",BR="#8A6A4F";
const txt=(x,y,s,z,c,a,x2)=>`<text x="${n(x)}" y="${n(y)}" font-size="${z}" fill="${c||INK}" text-anchor="${a||"middle"}" font-weight="800" ${x2||""}>${s}</text>`;
const tl=(x,y,ls,z,c,a)=>ls.map((s,i)=>txt(x,y+i*z*1.35,s,z,c,a)).join("");
const G=(op,s)=>op<=0?"":`<g opacity="${n(clamp(op)*100)/100}">${s}</g>`;
const at=(x,y,s,g,r)=>`<g transform="translate(${n(x)},${n(y)}) scale(${Math.round(s*1000)/1000})${r?` rotate(${n(r)})`:""}">${g}</g>`;
const flip=(x,g)=>`<g transform="translate(${n(2*x)},0) scale(-1,1)">${g}</g>`;
const wid=(s,z)=>[...String(s)].reduce((a,c)=>a+(c.charCodeAt(0)<256?.62:1),0)*z;
const pill=(x,y,s,z,c,w,tc)=>{w=w||wid(s,z)+z*1.1;return `<rect x="${n(x-w/2)}" y="${n(y-z*.98)}" width="${n(w)}" height="${n(z*1.42)}" rx="${z*.5}" fill="${c}"/>`+txt(x,y+z*.05,s,z,tc||"#fff");};
const box=(x,y,w,h,c,f,r)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r==null?16:r}" fill="${f||"#fff"}" stroke="${c}" stroke-width="4"/>`;
const arr=(d,c,w,x)=>`<path d="${d}" stroke="${c}" stroke-width="${w||5}" fill="none" marker-end="url(#ar)" stroke-linecap="round" ${x||""}/>`;
const bub=(x,y,w,h,ls,z,o)=>{o=o||{};const c=o.c||"#cbb8a6",tx=o.tx==null?x:o.tx,ty=o.ty==null?y+h/2+26:o.ty,up=ty<y;ls=[].concat(ls);const e=y+(up?-h/2:h/2);
  if(Math.abs(ty-y)<h/2&&Math.abs(tx-x)>w/2){const X=x+(tx<x?-w/2:w/2);return `<path d="M${n(X)},${n(y-11)} L${n(tx)},${n(ty)} L${n(X)},${n(y+11)}Z" fill="#fff" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><rect x="${n(x-w/2)}" y="${n(y-h/2)}" width="${w}" height="${h}" rx="20" fill="#fff" stroke="${c}" stroke-width="3.5"/><path d="M${n(X)},${n(y-9)} v18" stroke="#fff" stroke-width="6"/>`+tl(x,y+z*.36-(ls.length-1)*z*.675,ls,z,o.tc);}
  return `<path d="M${n(x-14+(tx-x)*.3)},${n(e)} L${n(tx)},${n(ty)} L${n(x+14+(tx-x)*.3)},${n(e)}Z" fill="#fff" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><rect x="${n(x-w/2)}" y="${n(y-h/2)}" width="${w}" height="${h}" rx="20" fill="#fff" stroke="${c}" stroke-width="3.5"/><path d="M${n(x-12+(tx-x)*.3)},${n(e)} h24" stroke="#fff" stroke-width="6"/>`+tl(x,y+z*.36-(ls.length-1)*z*.675,ls,z,o.tc);};
const CV=`<svg class="cv" viewBox="0 0 1280 552"><g data-dyn="w"></g></svg>`;
const p_=(d,s,w,f)=>`<path d="${d}" stroke="${s||BR}" stroke-width="${w==null?4:w}" fill="${f||"none"}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ci=(x,y,r,f,s,w)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f||"none"}" ${s?`stroke="${s}" stroke-width="${w||4}"`:""}/>`;
const re=(x,y,w,h,f,s,r,sw)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r==null?4:r}" fill="${f||"none"}" ${s?`stroke="${s}" stroke-width="${sw||4}"`:""}/>`;
/* 小物（中心が原点、およそ100×100） */
const I={
 house:t=>re(-36,-8,72,52,"#FFF1DC",BR)+p_("M-50,-4 L0,-46 L50,-4Z",BR,4,"#F28B50")+re(-10,14,20,30,"#B9845A",BR,2)+re(14,6,16,14,"#BFE3F5",BR,2,3),
 hosp:t=>re(-46,-30,92,74,"#fff",BR)+re(-14,18,28,26,"#BFE3F5",BR,2)+[-36,20].map(x=>[-4,20].map(y=>re(x,y,16,13,"#BFE3F5",BR,2,3)).join("")).join("")+re(-20,-48,40,34,"#E5484D",BR,6)+p_("M0,-42 V-20 M-11,-31 H11","#fff",7),
 town:t=>at(-30,8,.62,I.house(t))+at(26,-2,.8,I.house(t))+ci(56,28,12,"#8CC6A5")+p_("M56,40 V48",BR,5),
 fac:(t,c)=>re(-52,-22,104,66,"#FFF7EA",BR)+re(-56,-32,112,14,c||"#8CC6A5",BR)+[-40,-14,12].map(x=>re(x,-8,18,14,"#BFE3F5",BR,2,3)).join("")+re(-10,18,22,26,"#B9845A",BR,2)+re(26,16,16,12,"#BFE3F5",BR,2,3),
 cane:t=>p_("M-12,-40 H10 M0,-40 V44","#8A5A3C",8)+ci(0,45,5,"#444"),
 cup:t=>p_("M-24,-20 L-18,34 Q0,42 18,34 L24,-20Z","#7AA7C7",4,"#EAF6FD")+p_("M-21,2 L-17,32 Q0,39 17,32 L21,2 Q0,8 -21,2Z","none",0,"#9BD3A6")+[-8,8].map((x,i)=>p_(`M${x},-28 q${n(6*S(t*2+i))},-8 0,-16`,"#bbb",3)).join(""),
 chop:t=>p_("M-34,30 L26,-36 M-22,38 L36,-26","#A0522D",6)+p_("M-40,14 q-6,26 22,30 h30 q24,-6 20,-30Z","none",0,"none"),
 bowl:t=>p_("M-40,-4 H40 Q36,36 12,38 H-12 Q-36,36 -40,-4Z",BR,4,"#F28B50")+p_("M-34,-6 Q0,-34 34,-6Z",BR,3,"#fff"),
 meal:t=>at(-6,8,.9,I.bowl(t))+p_("M20,-44 L-2,-6 M34,-40 L8,-6","#A0522D",5),
 spoon:t=>`<ellipse cx="-26" cy="-22" rx="15" ry="11" transform="rotate(30 -26 -22)" fill="#D5DCE3" stroke="#8795A1" stroke-width="3"/>`+p_("M-14,-14 Q2,-6 4,12","#8795A1",6)+p_("M4,12 L16,40",O2,17),
 yen:t=>ci(0,0,38,"#FFD166",BR)+txt(0,17,"¥",48,BR),
 doc:t=>re(-32,-40,64,84,"#fff",BR,6)+re(-14,-48,28,14,"#C9B8A6",BR,4,3)+[-18,0,18].map(y=>p_(`M-20,${y} h40`,"#cdbfb2",5)).join(""),
 plan:t=>re(-40,-38,80,78,"#fff",BR,6)+re(-40,-38,80,18,O2,BR,6)+[0,1,2,3,4].map(i=>[0,1,2].map(j=>re(-34+i*14,-14+j*17,11,13,(i+j*2)%4===1?"#8CC6A5":(i*j)%5===2?"#FFD166":"#F1E9E1",0,2)).join("")).join(""),
 tel:t=>p_("M-34,-30 q-8,38 30,62 q18,12 32,0 l-10,-18 -16,6 q-20,-14 -26,-32 l10,-14 -8,-16Z","#1E3A5F",3,"#5B8DBE"),
 stair:t=>p_("M-46,42 V24 H-22 V6 H2 V-12 H26 V-30 H48 V42Z",BR,4,"#E9DCCB"),
 step:t=>p_("M-50,42 H-4 V6 H50 V42Z",BR,4,"#E9DCCB"),
 ramp:t=>p_("M-54,42 L6,8 H52 V42Z",GN,4,"#D6EBDD"),
 rail:t=>p_("M-46,42 V24 H-22 V6 H2 V-12 H26 V42Z",BR,4,"#E9DCCB")+p_("M-46,-12 L30,-54",O2,8)+p_("M-40,-14 V22 M20,-46 V-14",O2,5),
 bus:t=>re(-48,-30,96,56,"#5B8DBE",BR,10)+[-40,-14,12].map(x=>re(x,-20,21,20,"#EAF6FD",BR,3,3)).join("")+ci(-26,28,10,"#444")+ci(26,28,10,"#444"),
 book:t=>p_("M0,-26 Q-24,-40 -46,-28 V32 Q-24,20 0,34 Q24,20 46,32 V-28 Q24,-40 0,-26Z",BR,4,"#fff")+p_("M0,-26 V34 M-36,-14 q16,-6 26,2 M-36,2 q16,-6 26,2 M36,-14 q-16,-6 -26,2 M36,2 q-16,-6 -26,2","#cdbfb2",4),
 work:t=>re(-40,-14,80,50,"#A0714A",BR,6)+p_("M-14,-14 v-12 h28 v12",BR,6)+p_("M-40,8 H40",BR,3)+re(-7,2,14,12,"#FFD166",BR,3,3),
 med:t=>re(-40,-22,80,58,"#fff",BR,10)+p_("M-14,-22 v-12 h28 v12",BR,6)+p_("M0,-10 V24 M-17,7 H17","#E5484D",11),
 people:t=>[-30,30,0].map((x,i)=>ci(x,-14+(i===2?4:0)+S(t*2+i)*2,13,"#F9D3B4",BR,3)+p_(`M${x-20},38 q0,-36 20,-36 q20,0 20,36Z`,BR,3,["#8CC6A5","#5B8DBE","#F4A259"][i])).join(""),
 shirt:t=>p_("M-16,-36 L-46,-18 L-36,2 L-26,-4 V38 H26 V-4 L36,2 L46,-18 L16,-36 Q0,-22 -16,-36Z",BR,4,"#8FB8E8")+[-8,6,20].map(y=>ci(0,y,3,"#fff",BR,2)).join(""),
 pants:t=>p_("M-24,-38 H24 L30,40 H8 L0,-8 L-8,40 H-30Z",BR,4,"#5B7DB1"),
 brush:t=>p_("M-40,22 L22,-22","#5B8DBE",9)+p_("M14,-30 L34,-44 L42,-32 L24,-18Z",BR,3,"#EAF6FD")+at(0,0,1,`<g transform="translate(${n(S(t*8)*3)},0)">${ci(34,-8,5,"#CFEAF8")}${ci(44,-18,4,"#CFEAF8")}</g>`),
 bath:t=>p_("M-48,-4 H48 Q46,34 24,36 H-24 Q-46,34 -48,-4Z",BR,4,"#EAF6FD")+[-20,2,22].map((x,i)=>p_(`M${x},-14 q${n(7*S(t*2+i))},-10 0,-22`,"#9CC7DE",4)).join(""),
 toilet:t=>re(-26,-44,40,36,"#fff",BR,6)+p_("M-28,-6 H36 Q34,22 10,26 V42 H-18 V24 Q-28,14 -28,-6Z",BR,4,"#fff"),
 walk:t=>at(0,46,.5,kid({...W.normal(t),shirt:"#8CC6A5",pants:"#4A4A55",shadow:0,lg:1.1})),
 cart:t=>p_("M-46,-30 H-34 L-20,14 H28 L38,-16 H-28",BR,5)+ci(-12,30,7,"#444")+ci(22,30,7,"#444"),
 pot:t=>re(-30,-10,60,42,"#C9CED6",BR,8)+p_("M-30,2 h-12 M30,2 h12 M-34,-14 H34",BR,6)+[-10,10].map((x,i)=>p_(`M${x},-22 q${n(6*S(t*2+i))},-10 0,-20`,"#bbb",4)).join(""),
 wash:t=>re(-34,-42,68,86,"#fff",BR,8)+ci(0,8,22,"#CFEAF8",BR)+`<g transform="translate(0,8) rotate(${n(t*160%360)})">${p_("M-12,0 q6,-10 12,0 q6,10 12,0","#5B8DBE",5)}</g>`+ci(18,-30,4,O2),
 pill:t=>`<g transform="rotate(-35)">`+re(-36,-15,72,30,"#fff",BR,15)+p_("M0,-15 H21 a15,15 0 0 1 0,30 H0Z",BR,4,"#E5484D")+`</g>`,
 train:t=>re(-34,-42,68,70,"#8CC6A5",BR,12)+re(-24,-30,48,26,"#EAF6FD",BR,4,3)+ci(-18,14,5,"#FFD166")+ci(18,14,5,"#FFD166")+p_("M-26,28 L-36,44 M26,28 L36,44",BR,5),
 button:t=>ci(0,0,30,"#8FB8E8",BR)+ci(0,0,20,"none","#6d93c4",3)+[[-7,-7],[7,-7],[-7,7],[7,7]].map(a=>ci(a[0],a[1],3.6,"#fff",BR,2)).join(""),
 key:t=>re(-48,-22,96,46,"#E8EAEE",BR,6)+[0,1,2].map(j=>[0,1,2,3,4,5].map(i=>re(-41+i*14,-15+j*12,10,8,(Math.floor(t*3)%18)===i+j*6?O2:"#fff",0,2)).join("")).join(""),
 clock:t=>ci(0,0,38,"#fff",BR,5)+p_("M0,0 V-24",INK,5)+`<g transform="rotate(${n(t*60%360)})">${p_("M0,6 V-28",RD,3)}</g>`+ci(0,0,4,INK),
 drop:t=>p_("M0,-34 Q26,2 22,14 A23,23 0 1 1 -22,14 Q-26,2 0,-34Z","#5B9BD5",3,"#A9D6F5"),
 ruler:t=>re(-50,-14,100,28,"#FFD166",BR)+[0,1,2,3,4,5,6,7,8].map(i=>p_(`M${-40+i*10},-14 v${i%2?9:15}`,BR,3)).join(""),
 goban:t=>{let s=re(-46,-46,92,92,"#E9B872",BR,4);for(let i=0;i<5;i++)s+=p_(`M-36,${-36+i*18} H36 M${-36+i*18},-36 V36`,"#9A6B35",2);[[0,0,1],[18,0,0],[0,18,0],[-18,-18,1],[18,18,1],[-18,18,0],[36,-18,1]].forEach(a=>s+=ci(a[0],a[1],8,a[2]?"#222":"#fff","#555",1.5));return s;},
 brace:t=>p_("M-10,-44 V20 Q-10,30 4,30 H34",BL,9)+p_("M14,-44 V12 Q16,20 34,22","#F9D3B4",16)+re(-18,-40,42,10,BL,0,4)+re(-18,-10,42,9,BL,0,4)+p_("M-14,34 H40",BL,8),
 leg:t=>p_("M-18,-46 H18 L12,-6 H-12Z",BR,4,"#F9D3B4")+p_("M0,-6 V28","#8795A1",10)+p_("M-12,28 H12 Q34,32 34,42 H-14Z",BR,4,"#6B625C"),
 arm:t=>{const a=9+S(t*3)*9;return p_("M-46,-14 L0,-10 V12 L-46,16Z",BR,4,"#F9D3B4")+p_("M0,1 H18","#8795A1",11)+`<g transform="translate(18,1)">`+`<g transform="rotate(${n(-a)})">${p_("M0,0 Q14,-20 32,-8","#8795A1",7)}</g><g transform="rotate(${n(a)})">${p_("M0,0 Q14,20 32,8","#8795A1",7)}</g></g>`;},
 walker:t=>p_("M-34,-34 L-40,44 M34,-34 L40,44 M-18,-40 L-14,30 M18,-40 L14,30 M-34,-34 H34 M-37,6 H37","#8795A1",6)+p_("M-38,-36 h14 M24,-36 h14",O2,9),
 cuff:t=>p_("M-40,20 Q-20,-16 10,-12 Q34,-8 34,8 Q30,24 4,24Z",BR,4,"#F9D3B4")+re(-6,-20,20,48,O2,BR,5)+p_("M2,-20 L30,-46","#8795A1",6)+`<ellipse cx="36" cy="-50" rx="9" ry="7" fill="#D5DCE3" stroke="#8795A1" stroke-width="3"/>`,
 btnaid:t=>re(-46,-9,44,20,O2,BR,8)+p_("M-2,0 L14,0 Q26,-20 40,0 Q26,20 14,0","#8795A1",5)+ci(28,0,6,"#8FB8E8",BR,2),
 typeaid:t=>p_("M-40,-30 Q-10,-40 14,-22 L6,4 L-40,0Z",BR,4,"#F9D3B4")+re(-14,-38,16,42,O2,BR,4)+p_(`M0,-6 L22,${n(26+S(t*6)*4)}`,"#8795A1",6)+re(2,34,44,12,"#E8EAEE",BR,3,3),
 scope:t=>p_("M-44,-34 H-16 V-10 H-44Z",BR,4,"#5B8DBE")+p_("M-16,-22 Q20,-24 20,6 Q20,30 40,32","#333",6)+ci(41,32,6,"#FFD166",BR,2),
 xray:t=>re(-42,-42,84,84,"#26323F",BR,8)+p_("M-6,-30 q-16,14 -4,28 q10,14 2,34","#DDE8F0",9)+ci(-2,n(-24+(t*22)%50),7,"#fff"),
 rx:t=>re(-30,-40,60,80,"#fff",NV,6)+txt(0,-14,"処方",20,NV)+p_("M-18,2 h36 M-18,16 h36","#b9c6d6",5)+ci(16,30,7,"none",RD,3),
 speech:t=>re(-40,-32,80,50,"#fff",BR,14)+p_("M-14,18 L-20,36 L4,18",BR,4,"#fff")+[-18,0,18].map((x,i)=>ci(x,-7+S(t*5+i)*3,5,O2)).join(""),
 yes:t=>ci(0,0,30,"none",GN,10),no:t=>p_("M-24,-24 L24,24 M24,-24 L-24,24",RD,11),
 card:t=>re(-34,-28,68,56,"#fff",BR,6)+ci(0,-2,15,"#E5484D")+p_("M0,-16 q2,-8 8,-8",GN,4),
 jelly:t=>p_(`M-26,24 Q${n(-24+S(t*5)*3)},-14 ${n(-10+S(t*5)*4)},-16 H${n(12+S(t*5)*4)} Q${n(24+S(t*5)*3)},-12 26,24Z`,"#C77",3,"#F7A8B8")+p_("M-38,28 H38",BR,6),
 ball:t=>ci(0,0,34,"#F4A259",BR)+p_("M-34,0 H34 M0,-34 V34 M-24,-24 Q0,0 -24,24 M24,-24 Q0,0 24,24",BR,3)
};
const ic=(k,x,y,s,t,a)=>at(x,y,s||1,I[k](t||0,a));
/* 人物 */
const ROLE={dr:["医師",NV,"#4A3428"],ns:["看護師",PK,"#5a3a28",1],cw:["介護福祉士","#D97706","#4A3428",1],pt:["PT",BL,"#3a2a20"],ot:["OT",GN,"#6b4a30",1],st:["ST",PU,"#4A3428",1],po:["義肢装具士","#92400E","#2f2620"],msw:["MSW",TE,"#4A3428",1],cm:["ケアマネ",OR,"#5a4030"],ah:["あはき師","#4D7C0F","#3a2a20"],nu:["管理栄養士","#65A30D","#4A3428",1]};
const AD={hd:.88,lg:1.18,w:1.1,pants:"#4A4A55"};
const man=(x,y,s,o)=>kid(Object.assign({},AD,{x,y,s},o));
const pro=(r,x,y,s,t,o)=>{const R_=ROLE[r];o=o||{};return man(x,y,s,Object.assign({shirt:R_[1],hair:R_[2],girl:R_[3],head:S(t*1.3+x)*3,aL:[14,10],aR:[14,10],eye:"smile"},o))+(o.nolab?"":pill(x,y+30*Math.max(.8,s),o.lab||R_[0],o.lz||20,R_[1]));};
/* Aさん：麻痺は右手足（画面では左側）。cane=左手の杖、afo=装具 */
const APP={hair:"#A8A29C",shirt:"#A3BE8C",pants:"#6B7280"};
const asan=(x,y,s,t,o)=>{o=o||{};const w=o.walk?S(t*3.2):0,cx=48+Math.abs(w)*2;
 const b={...AD,...APP,aL:[6,18],aR:o.cane?[12,10]:[14,10],eye:o.eye||"open",mouth:o.mouth,head:S(t*1.1)*3,...(o.walk?{lean:w*3,L:{fy:Math.max(0,w)*(o.afo?9:3),fx:-16-Math.max(0,w)*(o.afo?2:8),afo:o.afo},Rt:{fy:Math.max(0,-w)*11,ky:Math.max(0,-w)*5}}:{L:{afo:o.afo}}),...(o.o||{})};
 return (o.cane?at(x,y,s,p_(`M${cx-12},-112 H${cx+10} M${cx},-112 L${cx+5},-2`,"#8A5A3C",7)):"")+man(x,y,s,b);};
/* 座る（正面） */
const seat=(x,y,s,t,o,chair)=>at(x,y,s,(chair==="wc"?re(-40,-118,80,66,"#7C93B0",0,10)+ci(-44,-26,30,"none","#444",7)+ci(44,-26,30,"none","#444",7)+re(-38,-54,76,14,"#5B7DB1",0,6):re(-38,-120,76,70,"#D7B58E",BR,8)+re(-42,-54,84,14,"#C29A6C",BR,5)+p_("M-34,-40 V0 M34,-40 V0",BR,8)))+man(x,y,s,Object.assign({},APP,{hy:-50,L:{fx:-17,kx:-6},Rt:{fx:17,kx:6},aL:[10,-22],aR:[10,-22],shadow:0,lg:1.18},o));
/* ベッド：up=0 ねている 〜 1 すわっている */
const bed=(x,y,s,t,up,o)=>{up=clamp(up||0);const r=-88*(1-up)+(-18*up);
 return at(x,y,s,re(-150,-44,300,24,"#fff",BR,8)+re(-156,-26,312,14,"#C9B8A6",BR,5)+p_("M-140,-12 V6 M140,-12 V6",BR,8)+p_("M-156,-80 V-12 M156,-60 V-12",BR,9)+`<g transform="translate(${n(lerp(-26,-40,up))},${n(-52)}) rotate(${n(r)}) translate(0,50)">${kid(Object.assign({},APP,{hd:.88,w:1.05,lg:.54,shadow:0,L:{fx:-12},Rt:{fx:12},aL:[8,6],aR:[8,6]},o))}</g>`+p_(`M-34,${n(-66)} Q40,${n(-92)} 140,-66 V-34 H-34Z`,"#8FA9C7",3,"#BFD3EA"));};
/* 車椅子（横）に乗る人 */
const wheel=(x,y,s,t,o)=>{o=o||{};const a=(o.spin||0);return at(x,y,s,p_("M-34,-96 H-20 L-14,-46 H26 L36,-10 H50","#5B7DB1",7)+(o.empty?"":p_("M-4,-92 Q-14,-60 -4,-50 H28 L34,-14 H48",o.pants||"#4A4A55",17)+p_("M-6,-98 L-4,-58",o.shirt||"#8CC6A5",30)+p_(`M-2,-90 L${n(10+S(t*3)*4)},-66 L${o.power?26:n(4+S(t*3)*8)},-56`,"#F9D3B4",10)+ci(-4,-134,21,"#F9D3B4")+p_("M-25,-134 Q-26,-160 -2,-158 Q18,-156 17,-142 Q0,-146 -12,-140 Q-16,-130 -20,-126Z","none",0,o.hair||"#4A3428")+ci(8,-134,3,"#3A2A20"))+(o.power?re(-22,-40,44,20,"#333",0,5)+p_("M28,-56 V-68","#333",6)+ci(28,-70,5,RD)+ci(-14,-14,15,"#fff","#444",6)+ci(38,-10,11,"#fff","#444",6):ci(-8,-32,33,"none","#444",6)+`<g transform="translate(-8,-32) rotate(${n(a)})">${p_("M-30,0 H30 M0,-30 V30 M-21,-21 L21,21 M21,-21 L-21,21","#aaa",2)}</g>`+ci(40,-9,9,"#fff","#444",5)));};
/* ICFの全体図：o.op=要素ごとの表示、o.txt=中身 */
const ICF={hc:[640,56,300,"健康状態",RD],bd:[250,252,300,"心身機能・身体構造",BL],ac:[640,252,250,"活動",GN],pa:[1010,252,250,"参加",OR],en:[430,440,300,"環境因子",PU],pe:[850,440,300,"個人因子",TE]};
const icfMap=(t,o)=>{const op=k=>o.op?o.op(k):1,h=o.h||84,f=clamp(o.flow||0);let s="";
 const L=(d,ks)=>{const v=Math.min(...ks.map(op))*(o.flow==null?1:f);return G(v,`<path d="${d}" stroke="#b9ab9d" stroke-width="6" fill="none" marker-end="url(#ar)" marker-start="url(#ar)"/><path d="${d}" stroke="${O2}" stroke-width="4" fill="none" stroke-dasharray="4 26" stroke-dashoffset="${n(S(t*.9)*70)}" stroke-linecap="round"/>`);};
 s+=L("M640,106 V202",["hc","ac"])+L("M560,106 L300,202",["hc","bd"])+L("M720,106 L980,202",["hc","pa"])+L("M404,252 H510",["bd","ac"])+L("M769,252 H880",["ac","pa"])+L("M470,390 L600,304",["en","ac"])+L("M810,390 L680,304",["pe","ac"])+L("M370,390 L280,304",["en","bd"])+L("M910,390 L990,304",["pe","pa"]);
 for(const k in ICF){const [x,y,w,l,c]=ICF[k],q=o.txt&&o.txt[k],hot=o.hot===k,H=q&&q.length?h+14:h-10;s+=G(op(k),`<g transform="translate(${x},${y}) scale(${hot?1.06:1})">`+(hot?re(-w/2-7,-H/2-7,w+14,H+14,"#FFE2C2",0,22):"")+box(-w/2,-H/2,w,H,c)+txt(0,q&&q.length?-H/2+31:9,l,l.length>7?24:27,c)+(q||[]).map((v,i)=>txt(0,-H/2+31+(q.length>1?25:31)*(i+1),v,q.length>1?20:22)).join("")+`</g>`);}
 return s;};
const HTML={},DRAW={};
/* ===== 型：オープニング・クイズ・まとめ・表 ===== */
const T={
 title(no,h1,su,goals){const m=location.pathname;return `<div class="bgc"></div><svg width="1280" height="720" viewBox="0 0 1280 720" style="position:absolute;left:0;top:0"><g data-dyn="w"></g></svg><div class="ttl"><div class="kicker">リハビリ国試対策　総論シリーズ　${no} / 5</div><h1>${h1}</h1><div class="su">${su}</div></div>`+(goals?`<div class="goals">${goals.map((g,i)=>`<div class="goal rv lft d${i+1}" data-on="goal"><span>${i+1}</span><div>${g[0]}<small>${g[1]}</small></div></div>`).join("")}</div>`:"");},
 quiz(Q,done){return `<div class="content quiz"><div class="qa">${Q.map((q,k)=>`<div class="qc rv" data-on="q${k+1}" ${k<Q.length-1?`data-off="q${k+2}"`:""}><span class="qn">Q${k+1}</span><span class="exam src">${q[0]}</span><div class="qt">${q[1]}</div><div class="chs ${Math.max(...q[2].map(c=>c.length))>13?"one":""} ${q[2].length===2?"ox":""}">${q[2].map((c,i)=>`<span class="ch" ${i===q[3]?`data-cls="a${k+1}:correct"`:""}><i>${q[2].length===2?"":i+1}</i>${c}</span>`).join("")}</div><div class="ex rv" data-on="a${k+1}">${q[4]}</div></div>`).join("")}</div><div class="score">${Q.map((q,k)=>`<div class="sl" data-cls="a${k+1}:ok"><i></i>Q${k+1}</div>`).join("")}<div class="done rv pop" data-on="done">${done||"全問正解！"}</div></div></div>`;},
 sum(P,end){return `<div class="content summ"><h2 class="st">今日の<em>まとめ</em></h2><div class="grid ${P.length>3?"five":""}">${P.map((p,i)=>`<div class="pt rv" data-on="p${i+1}" data-hl="p${i+1}"><div class="n">${i+1}</div><h4>${p[0]}</h4><p>${p[1]}</p></div>`).join("")}</div>${CV}<div class="end rv pop" data-on="end">${end}</div></div>`;},
 table(H,R,st){return `<table class="tb" style="${st||""}"><tr>${H.map((h,i)=>`<th class="k${i}">${h}</th>`).join("")}</tr>${R.map(r=>`<tr class="rv" data-on="${r[0]}" data-hl="${r[0]}">${r.slice(1).map((c,i)=>`<td class="k${i}">${c}</td>`).join("")}</tr>`).join("")}</table>`;}
};
/* cue からの経過秒 */
const since=(t,c,k)=>Math.max(0,t-c.ct(k)),grow=(t,c,k,d)=>sm(since(t,c,k)/(d||.7));
/* ===== 追加の部品 ===== */
const cd=(x,y,w,h,c,ti,z)=>box(x,y,w,h,c,"#fff",18)+re(x,y,w,54,c,0,16)+txt(x+w/2,y+39,ti,z||30,"#fff");
const glow=(x,y,w,h)=>re(x-8,y-8,w+16,h+16,"#FFD9A8",0,24);
const seq=(t,c,k,i,g,d)=>sm((since(t,c,k)-(d||0)-i*(g||.6))/.6);
const exm=(x,y,s,z)=>pill(x,y,"国試 "+s,z||18,NV);
const bars=(x,y,s)=>at(x,y,s,p_("M-120,-78 H120 M-100,-78 V0 M100,-78 V0","#8795A1",8));
const stairs=(x,y,s)=>at(x,y,s,p_("M-90,0 V-26 H-40 V-52 H10 V-78 H60 V-104 H100 V0Z",BR,4,"#E9DCCB"));
