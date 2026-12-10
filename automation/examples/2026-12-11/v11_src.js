// OROMGOH — tarbiyachi: oromgohda bo'sh karavotga yotma; do'stim yotdi, karavot ostidan qo'llar tortdi; ertalab "bunday bola bo'lmagan"
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#cfe0ff',lampPos:[0,8,2]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const DAY=(T)=>E('warm',{fog:'#e8e0c8',fogD:.006,amb:'#b8b0a0',sun:'#fff0d0'});
const FR={...LK.kid,shirt:'#2ea84a'};const KIDF={...KID,item:'flashlight'};
const BEDS=[];for(let i=0;i<5;i++){BEDS.push([-9,-10+i*5]);BEDS.push([9,-10+i*5])}
const EMPTY=5; // [9,-10+2*5]=[9,0]
function hands(x,z,T,k){if(k<=0)return;const L=2.2*k;for(const s of[-1,1]){B(5.4-L/2,.25,z+s*.8,L,.35,.4,'#c8d0d8');B(5.4-L-.3,.2,z+s*.8,.6,.3,.6,'#d8e0e8')}B(5.7,.6,z-.3,.2,.16,.05,'#ff2020',1.6);B(5.7,.6,z+.3,.2,.16,.05,'#ff2020',1.6)}
function camp(T,o={}){room({W:26,D:32,H:10,wall:'#a8b89a',wall2:'#98a88a',floor:'#7a5a3a'});win(-12.7,5.5,0,PI/2,3,3,'#1a2850',.4);win(-12.7,5.5,-8,PI/2,3,3,'#1a2850',.4);
 BEDS.forEach(([x,z],i)=>{const ry=x<0?PI/2:-PI/2;if(i===EMPTY)bed(x,z,ry,'#f4f4f4');else bed(x,z,ry,['#3d6fb6','#c43a3a','#3aa66a','#d8a020'][i%4])});
 if(o.sleepers)BEDS.forEach(([x,z],i)=>{if(i!==EMPTY&&i!==3)C(i%2?KID:FR,{x:x+(x<0?.6:-.6),z,y:1.8,yaw:x<0?PI/2:-PI/2,lean:-PI/2,scale:.55,face:'sleep'},T)})}
const S=[
 [{noSplit:1,cam:[[[0,7,12],[6,2,-1],50],[[0,6.4,10],[6,2,-1],46]],env:(T)=>NB(T),draw:(T,u)=>{camp(T);C(USTOZA,{x:2,z:3,yaw:.4,scale:.85,face:'angry',aR:-2.2},T);C(KID,{x:5,z:4,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['TARBIYACHI AYTDI:','BO‘SH KARAVOTGA YOTMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,9,16],[0,1,-4],48],[[0,8.4,14],[0,1,-4],44]],env:DAY,draw:(T,u)=>{camp(T);C(KID,{x:-2,z:4,yaw:.3,scale:.65,face:'happy',aR:-2},T);C(FR,{x:2,z:4,yaw:-.3,scale:.62,face:'happy'},T)},ov:(T,u)=>bigTxt('YOZGI OROMGOH: 10 KARAVOT',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.3,'bell']]}],
 [{noSplit:1,cam:[[[-2,6.4,6],[8,1.4,0],46],[[-1,6,5],[8,1.4,0],40]],env:DAY,draw:(T,u)=>{camp(T)},ov:(T,u)=>bigTxt('BITTASI DOIM BO‘SH',230,'#ffe14d',u,62),sfx:[[0,'ding'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[-3,7,8],[6,1.6,0],48],[[-2,6.6,6.6],[6,1.6,0],42]],env:(T)=>NB(T),draw:(T,u)=>{camp(T,{sleepers:1})},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-1,6.4,6],[7,1.6,0],46],[[0,6,5],[7,1.8,0],40]],env:(T)=>NB(T),draw:(T,u)=>{camp(T,{sleepers:1});const k=ease(clamp(u*1.6,0,1));C(FR,{x:lerp(4,8.4,k),z:0,y:k*1.8,yaw:-PI/2,lean:-PI/2*k,scale:.55,face:'laugh'},T)},ov:(T,u)=>bigTxt('DO‘STIM HAZILLASHIB YOTDI',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.6,'thud']]}],
 [{noSplit:1,cam:[[[6,7,5],[8.4,1.8,0],44],[[6.4,6.6,4],[8.4,1.8,0],38]],env:(T)=>NB(T,{amb:'#3a4a78'}),shake:.01,draw:(T,u)=>{camp(T,{sleepers:1});C(FR,{x:8.4,z:0,y:1.8,yaw:-PI/2,lean:-PI/2,scale:.55,face:'shock'},T)},ov:(T,u)=>bigTxt('U SHIFTGA TIKILIB QOLDI',230,'#ffe14d',u,58),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[0,3.6,3],[6,.8,0],46],[[.8,3.2,2.4],[6,.8,0],40]],env:(T)=>RED(T,{lampPos:[8,6,2]}),shake:.04,draw:(T,u)=>{camp(T,{sleepers:1});const k=ease(clamp(u*1.4,0,1));C(FR,{x:8.4-k*.6,z:0,y:1.8-k*1.2,yaw:-PI/2,lean:-PI/2,scale:.55,face:'shock'},T);hands(9,0,T,ease(clamp(u*1.5,0,1)))},ov:(T,u)=>bigTxt('KARAVOT OSTIDAN IKKI QO‘L!',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit'],[.4,'slide']]}],
 [{noSplit:1,cam:[[[-1,6,6],[7,1.4,0],46],[[0,5.6,5],[7,1.4,0],40]],env:(T)=>E('night',{fog:'#141a30',fogD:.01,amb:'#9aa8d0',sun:'#c8d0f0',lamp:'#fff2c0',lampPos:[4,8,2]}),draw:(T,u)=>{camp(T,{sleepers:1});C(KIDF,{x:4,z:2.4,yaw:1.6,scale:.65,face:'shock',aR:-1.6},T);beam(T,4.6,2,PI/2,10)},ov:(T,u)=>bigTxt('KARAVOT BO‘SH EDI!',230,'#ff2a2a',u,64),flash:(u)=>u<.06?.5:0,sfx:[[0,'click'],[.1,'stinger']]}],
 [{at:0,cam:[[[0,6,10],[2,3,0],46],[[-.4,5.6,8.6],[2,3,0],40]],env:DAY,draw:(T,u)=>{camp(T);C(USTOZA,{x:4,z:1,yaw:-.4,scale:.85,face:'calm'},T);C(KID,{x:0,z:3,yaw:.6,scale:.65,face:'scared',aR:-1.6},T)},ov:(T,u)=>bigTxt('DO‘STIM QANI?',230,'#ffffff',u,64),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[2,5.4,6],[4,4.2,1],42],[[2.4,5.2,5],[4,4.4,1],36]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{camp(T);C(USTOZA,{x:4,z:1,yaw:-.4,scale:.85,face:'smirk'},T)},ov:(T,u)=>bigTxt('“BUNDAY BOLA BO‘LMAGAN!”',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[0,3.8,3],[5.6,.8,0],46],[[.4,3.6,2.6],[5.6,.8,0],42]],env:(T)=>RED(T,{lampPos:[8,6,2]}),draw:(T,u)=>{camp(T);hands(9,0,T,.8+.1*sin(T*3))},ov:(T,u)=>ctaEnd(T,u,0,'Bo‘sh karavotga yotmoqchi bo‘lsangiz','Yotmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[.4,3.6,2.6],[5.6,.8,0],42],[[.5,3.6,2.5],[5.6,.8,0],41]],env:(T)=>RED(T,{lampPos:[8,6,2]}),draw:(T,u)=>{camp(T);hands(9,0,T,.8+.1*sin(T*3))},ov:(T,u)=>ctaEnd(T,u,1,'Bo‘sh karavotga yotmoqchi bo‘lsangiz','Yotmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
