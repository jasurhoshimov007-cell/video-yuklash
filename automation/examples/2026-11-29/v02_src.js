// DADAMNING QOIDASI (2-qism, izohda B 87% -> qochdik; uyda 'dadam' oldin kelgan, A/B)
const PART='2-QISM';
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
function kitchen(T,o={}){room({W:22,D:20,H:11,wall:'#e6dcc4',wall2:'#d8ccb0',floor:'#7a6a5a'});
 for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)B(i*2,3.6+j*.9,-9.7,1.9,.85,.05,(i+j)%2?'#f4f0e8':'#cfe0e8');
 B(-1,0,-8.6,14,3.4,2.2,'#8a5a3a');B(-1,3.4,-8.6,14.2,.25,2.4,'#d8d4cc');B(6.8,0,-8.4,3,8,2.6,'#e8eef2');teapot(-4,3.65,-8.2);
 B(0,0,1.5,6,3.2,3,'#9a6a40');B(0,3.2,1.5,6.4,.2,3.4,'#b88a5a');bulb(0,9,0,noise1(T*9)>-.2)}
function yard(T,o={}){B(0,-.5,0,80,.5,80,'#2a2c34');B(0,-.45,8,80,.5,8,'#3a3c46');
 B(-12,0,0,17,6,.8,'#c9b48e');B(12,0,0,17,6,.8,'#c9b48e');const sh=o.knock?Math.sin(T*60)*.04*(Math.floor(T*3)%2):0;gate(sh,0,0,o.open||0,'#2f5a8a');
 B(0,0,-14,18,10,8,'#cdbd9c');B(0,10,-14,19,.6,9,'#6a3a2a');win(-5,5,-9.9,0,2.6,2.6,o.lit?'#ffd27a':'#141a2a',o.lit?1:0);win(5,5,-9.9,0,2.6,2.6,'#141a2a',0);
 B(22,0,-10,14,9,10,'#a89070');B(22,9,-10,15,.5,11,'#4a2a2a');[18,26].forEach(x=>{B(x,4.5,-4.9,2.6,2.6,.1,'#0a0a10');B(x,4.5,-4.85,2.8,.3,.1,'#6a4a2a');B(x,5.3,-4.85,2.8,.3,.1,'#6a4a2a')});
 streetLamp(-8,9,1);streetLamp(14,9,noise1(T*6)>-.3);tree(-20,12,1.1,'#22381e');B(3.6,6.6,.5,.6,.4,.6,'#222');B(3.6,6.6,.82,.25,.25,.1,'#ff2020',1.5*(Math.floor(T*2)%2))}
const kid={...LK.kid,shirt:'#3a7ad6',pants:'#2a2d3a',hair:'#1a120c'};
const dad={...LK.dad,shirt:'#d8d8d8'};
const mom={...LK.mom,shirt:'#2a8a6a',dress:'#1a6a5a',hatCol:'#f2c94c'};
const NK=(T,o={})=>E('night',Object.assign({fog:'#141a30',fogD:.018,amb:'#6a6a8a',sun:'#9a9ab8',lamp:'#ffd080',lampPos:[0,8,2]},o));
const CM=['B qoch😂😂','B,totama','B) qochamiz va suramiz'];
function stool(){}
const S=[
 [{noSplit:1,cam:[[[-1,7,-26],[-1.8,2,12],42],[[-1,6.6,-23],[-1.8,2,12],40]],env:NR,shake:.1,draw:(T,u)=>{road(T,T*45);car(-1.8,-4,PI,'#e8e8e8',1,0);carOpen(-1.8,lerp(12,16,u),'#2a2a30',T,{lights:lightsOn(T,'blink')})},ov:(T,u)=>{hookTitle(['87% DEDI:','QOCHING!'],u*.5+.35);cmtBubbles(T,u*1.6,CM)},sfx:[[0,'hit'],[.1,'engine']]}],
 [{noSplit:1,cam:(u,T)=>[[[7,5,-14],[-1,2,6],48]],env:NR,shake:.15,draw:(T,u)=>{road(T,T*50);car(-1.8,-4,PI,'#e8e8e8',1,0);carOpen(-1.8,lerp(9,30,u),'#2a2a30',T,{lights:1})},ov:(T,u)=>speedo(T,u),sfx:[[0,'engine'],[.5,'whoosh']]}],
 [{noSplit:1,cam:[[[8,7,26],[0,3,0],48],[[7,6.6,23],[0,3,0],44]],env:NK,draw:(T,u)=>{yard(T,{open:.8,lit:1});car(-2,lerp(16,11,ease(u)),PI,'#e8e8e8',1,0)},ov:(T,u)=>bigTxt('DARVOZA OCHIQ EDI...',230,'#ffe14d',u,76),sfx:[[0,'engine'],[.6,'drone']]}],
 [{noSplit:1,cam:[[[2,6.4,19],[1,3.2,6],44],[[1.8,6.2,18],[1,3.2,6],42]],env:NK,draw:(T,u)=>{yard(T,{open:.8,lit:1});C(kid,{x:0,z:6,yaw:0,scale:.7,face:'scared',headYaw:.4*sin(T*2)},T);C(dad,{x:2.2,z:5.4,yaw:-.2,scale:.85,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,5.6,15],[0,2.4,-6],42],[[0,5.2,12.5],[0,2.4,-6],38]],env:(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'}),shake:.05,draw:(T,u)=>{yard(T,{open:.8,lit:1});carOpen(0,-6,'#2a2a30',T,{lights:lightsOn(T,'blink')});for(let i=0;i<5;i++){const k=(T*.7+i/5)%1;B(sin(T*2+i)*.3,3.6+k*2.6,-1.5,.3*(1-k)+.1,.3*(1-k)+.1,.3,'#dddddd',.4*(1-k))}},ov:(T,u)=>bigTxt('O‘SHA MASHINA! 🔥 MOTORI ISSIQ',230,'#ff2a2a',u,62),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[-1,5.5,19],[-2.5,4,0],48],[[-1,5.2,17],[-2.5,4,0],44]],env:NK,draw:(T,u)=>{kitchen(T);stool();C({...mom,item:'cup'},{x:-5.2,z:3.4,yaw:.6,scale:.85,face:'happy',aR:-1.1},T)},ov:(T,u)=>bigTxt('ONAM KIMGADIR CHOY QUYARDI',230,'#ffffff',u,62),sfx:[[0,'pop'],[.3,'click']]}],
 [{noSplit:1,cam:[[[-6.5,5.6,11],[-5.2,4.2,3.4],40],[[-6.2,5.4,10],[-5.2,4.2,3.4],36]],env:NK,draw:(T,u)=>{kitchen(T);stool();C({...mom,item:'cup'},{x:-5.2,z:3.4,yaw:.3,scale:.85,face:'laugh',aR:-1.1},T)},ov:(T,u)=>bigTxt('“DADANG OLDIN KELDI-KU!”',230,'#ffe14d',u,70),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[2,6,12],[0,4.6,-2.6],40],[[1.6,5.8,10.6],[0,4.7,-2.6],36]],env:(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'}),shake:.06,draw:(T,u)=>{kitchen(T);stool();C(twin,{x:0,z:-2.6,yaw:0,scale:.85,face:'smirk'},T)},ov:(T,u)=>bigTxt('...XUDDI DADAMGA O‘XSHAR',230,'#ff2a2a',u,70),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[9,6.6,17],[3.4,3.4,6.5],44],[[8.6,6.4,16],[3.4,3.4,6.5],42]],env:NK,shake:.08,draw:(T,u)=>{kitchen(T);stool();C(kid,{x:2.6,z:6.5,yaw:PI+.3,scale:.7,face:'scared'},T);C(dad,{x:4.4,z:6.8,yaw:PI+.2,scale:.85,face:'scared',aL:.2*sin(T*30),aR:.2*sin(T*31)},T)},ov:(T,u)=>bigTxt('HAQIQIY DADAM YONIMDA!',230,'#ffffff',u,72),sfx:[[0,'heart'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,6.4,20],[0,3,0],50],[[0,6.2,18.5],[0,3,0],48]],env:(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,4],lamp:'#ff4040'}),draw:(T,u)=>{kitchen(T);stool();C(twin,{x:0,z:-2.6,yaw:0,scale:.85,face:'smirk'},T);C(mom,{x:-5.2,z:3.4,yaw:.3,scale:.85,face:'happy'},T);C(kid,{x:2.6,z:6.5,yaw:PI+.3,scale:.7,face:'scared'},T)},ov:(T,u)=>abCard(T,u,'ONAMNI OLIB QOCHAMAN','“KIMSAN?” DEB SO‘RAYMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-6,6,16],[0,3,2],48],[[-5.4,5.8,15],[0,3,2],46]],env:NK,draw:(T,u)=>{kitchen(T);stool();C(twin,{x:0,z:-2.6,yaw:.3,scale:.85,face:'smirk'},T);C(dad,{x:4.4,z:6.8,yaw:PI+.2,scale:.85,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'DADANGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,6,13],[0,4.6,-2.6],44],[[0,5.8,11.5],[0,4.7,-2.6],40]],env:(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'}),draw:(T,u)=>{kitchen(T);stool();C(twin,{x:0,z:-2.6,yaw:0,scale:.85,face:'glow'},T)},ov:(T,u)=>endSub(T,u,'3-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
