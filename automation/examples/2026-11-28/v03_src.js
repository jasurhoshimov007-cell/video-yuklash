// DADAMNING QOIDASI (1-qism, A/B) — tungi qishloq yo'li
const PART='1-QISM';
const twin={...LK.dad,shirt:'#d8d8d8'};
const NR=(T,o={})=>E('nightCold',Object.assign({fog:'#0a1020',fogD:.02,amb:'#4a5a80',sun:'#6a7aa8',lamp:'#fff2c0',lampPos:[0,6,-10]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.022,amb:'#8a3a42',sun:'#b04850',lampPos:[2,6,0],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function road(T,off){const o=off%12;B(0,-.5,-30,80,.5,140,'#1e2418');B(0,-.45,-30,10,.5,140,'#3a3c44');
 for(let z=40;z>-100;z-=12){B(0,-.18,z+o,.4,.05,4,'#e8e2c8',.5);tree(-9,z+o-3,1.2,'#22381e');tree(10,z+o-8,1,'#1e3420');B(-5.6,0,z+o,.3,1.2,.3,'#d8d8d8',.3)}}
function lightsOn(T,mode){return mode==='blink'?(Math.floor(T*5)%2):1}
function carOpen(x,z,col,T,o={}){const m=chain(M.T(x,0,z),M.RY(PI));BM(chain(m,M.T(0,1.3,0)),4.2,1.6,9,col);BM(chain(m,M.T(0,3.5,-.5)),3.8,.25,5,col);
 BM(chain(m,M.T(1.75,2.7,1.9)),.3,1.4,.3,col);BM(chain(m,M.T(-1.75,2.7,1.9)),.3,1.4,.3,col);BM(chain(m,M.T(1.75,2.7,-2.9)),.3,1.4,.3,col);BM(chain(m,M.T(-1.75,2.7,-2.9)),.3,1.4,.3,col);
 BM(chain(m,M.T(0,2.7,2.05)),3.6,1.1,.1,'#1a2230',.2);for(const sx of[-1.5,1.5])BM(chain(m,M.T(sx,1.4,4.52)),.9,.45,.1,o.lights?'#fff6d0':'#555',o.lights?2.2:0);
 for(const sx of[-2.05,2.05])for(const sz of[-2.8,2.8])BM(chain(m,M.T(sx,.7,sz)),.5,1.4,1.4,'#141414')}
function mirror(T,u,blink){const s=ease(clamp(u*4,0,1));if(s<=0)return;ctx.save();ctx.globalAlpha=s;ctx.translate(W2/2,250);ctx.beginPath();ctx.roundRect(-250,-80,500,160,40);ctx.fillStyle='#0a0e18';ctx.fill();ctx.lineWidth=10;ctx.strokeStyle='#2a2a30';ctx.stroke();
 ctx.save();ctx.beginPath();ctx.roundRect(-240,-70,480,140,34);ctx.clip();const on=blink?Math.floor(T*5)%2:1;if(on){[-60,60].forEach(x=>{const g=ctx.createRadialGradient(x,10,2,x,10,90);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=g;ctx.fillRect(-250,-80,500,160)})}ctx.restore();ctx.restore()}
function speedo(T,u){const s=ease(clamp(u*4,0,1));if(s<=0)return;const v=Math.round(lerp(90,140,u));ctx.save();ctx.globalAlpha=s;ctx.translate(W2/2,260);ctx.beginPath();ctx.arc(0,0,120,PI*.8,PI*2.2);ctx.lineWidth=18;ctx.strokeStyle='#2a2f3a';ctx.stroke();ctx.beginPath();ctx.arc(0,0,120,PI*.8,PI*(.8+1.4*(v/180)));ctx.strokeStyle=v>120?'#ff3030':'#ffd23a';ctx.stroke();txt(String(v),0,0,72,'#fff',8);txt('km/soat',0,56,26,'#ccc',0);ctx.restore()}
const S=[
 [{noSplit:1,cam:(u,T)=>{const z=lerp(0,-14,u);return[[[5,6,z-18],[0,1.5,z+12],46]]},env:NR,draw:(T,u)=>{const z=lerp(0,-14,u);road(T,0);car(-1.8,z,PI,'#e8e8e8',1,0);carOpen(-1.8,z+20,'#2a2a30',T,{lights:lightsOn(T,'blink')})},ov:(T,u)=>hookTitle(['CHIROQ O‘CHIB-YONSA...','TO‘XTAMA!'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{cam:[[[18,26,24],[0,0,-10],50],[[14,22,18],[0,0,-14],46]],env:NR,draw:(T,u)=>{road(T,0);car(-1.8,lerp(6,-16,u),PI,'#e8e8e8',1,0)},ov:(T,u)=>bigTxt('QISHLOQDAN UYGA...',230,'#ffffff',u,80),sfx:[[0,'engine']]}],
 [{noSplit:1,cam:[[[0,1.4,-30],[0,1.2,10],52],[[0,1.3,-26],[0,1.2,10],48]],env:NR,draw:(T,u)=>{road(T,0);car(-1.8,lerp(10,-6,u),PI,'#e8e8e8',1,0)},ov:(T)=>clockTxt('00:00',120,'#ff5050'),sfx:[[0,'engine']]}],
 [{noSplit:1,cam:[[[-5,5,-18],[-1.8,2.2,-2],44],[[-4.6,4.8,-16.5],[-1.8,2.2,-2],40]],env:NR,draw:(T,u)=>{road(T,T*30);car(-1.8,-2,PI,'#e8e8e8',1,0)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-1,7,-26],[-1.8,2,12],42],[[-1,6.6,-23],[-1.8,2,12],40]],env:NR,draw:(T,u)=>{road(T,T*30);car(-1.8,-4,PI,'#e8e8e8',1,0);carOpen(-1.8,lerp(26,14,u),'#2a2a30',T,{lights:lightsOn(T,'blink')})},ov:(T,u)=>mirror(T,u,1),sfx:[[0,'stinger'],[.25,'click'],[.5,'click'],[.75,'click']]}],
 [{noSplit:1,cam:(u,T)=>[[[7,5,-14],[-1,2,6],48]],env:NR,shake:.15,draw:(T,u)=>{road(T,T*45);car(-1.8,-4,PI,'#e8e8e8',1,0);carOpen(-1.8,lerp(14,9,u),'#2a2a30',T,{lights:1})},ov:(T,u)=>speedo(T,u),sfx:[[0,'engine'],[.5,'engine']]}],
 [{noSplit:1,cam:[[[1,8,-28],[0,2,2],44],[[1,7.6,-25],[0,2,2],40]],env:NR,shake:.12,draw:(T,u)=>{road(T,T*45);car(-1.8,-2,PI,'#e8e8e8',1,0);carOpen(lerp(-1.8,2.6,ease(u)),lerp(9,-2,ease(u)),'#2a2a30',T,{lights:1})},ov:(T,u)=>bigTxt('YONIMIZGA KELDI!',230,'#ff2a2a',u,84),sfx:[[0,'whoosh'],[.4,'engine']]}],
 [{noSplit:1,cam:[[[-3.5,3.4,-3.2],[2.2,2.8,-2.6],40],[[-2.8,3.3,-3],[2.2,2.9,-2.6],32]],env:RED,shake:.06,draw:(T,u)=>{road(T,T*45);carOpen(2.6,-2,'#2a2a30',T,{lights:1});C(twin,{x:1.8,y:1.2,z:-2.6,yaw:-PI/2,scale:.6,face:'none',sit:1},T)},ov:(T,u)=>bigTxt('XUDDI DADAMGA O‘XSHAR...',230,'#ffe14d',u,74),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[-3,3.4,-3],[2.2,2.9,-2.6],34],[[-2.4,3.3,-2.9],[2.2,2.9,-2.6],28]],env:RED,shake:.08,draw:(T,u)=>{road(T,T*45);carOpen(2.6,-2,'#2a2a30',T,{lights:1});C(twin,{x:1.8,y:1.2,z:-2.6,yaw:-PI/2,scale:.6,face:'smirk',sit:1,aR:-2.4+.4*sin(T*8)},T)},ov:(T,u)=>bigTxt('TO‘XTA...',230,'#ff2a2a',u,96),sfx:[[0,'heart'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,7,-20],[0,2,0],46],[[0,6.6,-18],[0,2,0],44]],env:RED,draw:(T,u)=>{road(T,T*40);car(-1.8,-2,PI,'#e8e8e8',1,0);carOpen(2.6,-2,'#2a2a30',T,{lights:1})},ov:(T,u)=>abCard(T,u,'TO‘XTAYMIZ','QOCHISHDA DAVOM ETAMIZ'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[16,12,-18],[0,1.5,0],44],[[15,11.4,-17],[0,1.5,0],42]],env:NR,draw:(T,u)=>{road(T,T*40);car(-1.8,-2,PI,'#e8e8e8',1,0);carOpen(2.6,-2,'#2a2a30',T,{lights:lightsOn(T,'blink')})},ov:(T,u)=>askCmt(T,u,'DADANGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,3,-30],[0,2,0],46],[[0,3,-27],[0,2,0],42]],env:RED,draw:(T,u)=>{road(T,T*40);car(-1.8,-2,PI,'#e8e8e8',1,0);carOpen(2.6,-2,'#2a2a30',T,{lights:lightsOn(T,'blink')})},ov:(T,u)=>endSub(T,u,'DAVOMI ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
