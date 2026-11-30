// QOROVUL: 3-B SINF (1-qism, A/B) — tungi maktab koridori + sinf, doskada bo'r o'zi yozadi
const PART='1-QISM';
const kid={...LK.kid,shirt:'#2a8ad6',pants:'#2a2d3a',hair:'#1a120c'};
const guard={...LK.guest,coat:'#3a4a3a'};
const NC=(T,o={})=>E('nightCold',Object.assign({fog:'#0c1420',fogD:.016,amb:'#4a5a78',sun:'#7a8aa8',lamp:'#d8e8ff',lampPos:[0,9,-6]},o));
const CL=(T)=>E('night',{fog:'#101828',fogD:.012,amb:'#5a6890',sun:'#8090b8',lamp:noise1(T*6)>-.4?'#f0f4ff':'#304060',lampPos:[0,9,0]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,7,-4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
const DZ=-14;
function hall3(T,o={}){corridor({L:60,wall:'#b8c0a8',floor:'#6a5a4a',door:'#7a4a2a',flick:o.flick},T);
 B(-5.5,.1,DZ+1.5,.08,6.3,.12,'#fff2c0',1.4*(.6+.4*noise1(T*5)));B(-5.4,7.4,DZ,.12,1,1.8,'#2a3a2a',.2)}
function cls(T,o={}){classroom({wall:'#7a8a78',winGlow:'#1a2850'},T);
 if(o.chalkBit)B(lerp(-2,2.4,(T*1.3)%1),6.6+.3*sin(T*9),-12.25,.35,.12,.12,'#ffffff',.6)}
function bt(o={}){if(o.chalk){const n=Math.floor(clamp(o.chalk,0,1)*5);projTxt([0,6.9,-12.2],'JASUR'.slice(0,n),o.big||70,'#f4f4ee',0)}
 if(o.list){projTxt([0,5.6,-12.2],'DAVOMAT:',44,'#f4f4ee',0);projTxt([0,4.6,-12.2],'KELMAGANLAR',40,'#f4f4ee',0)}
 if(o.name){projTxt([0,3.7,-12.2],'1. JASUR',54,'#ff3030',0)}}
const S=[
 [{noSplit:1,cam:[[[2,5.6,9],[-2,4.4,DZ],50],[[1,5.3,4],[-2.4,4.6,DZ],44]],env:NC,draw:(T,u)=>{hall3(T,{flick:1});C(guard,{x:1.6,z:1,yaw:-.3,scale:.85,face:'angry',aR:-1.6},T)},ov:(T,u)=>{hookTitle(['QOROVUL AYTDI:','3-B GA KIRMA!'],u*.5+.35);projTxt([-5.3,7.9,DZ],'3-B',80,'#ffe14d',8)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{cam:(u,T)=>[[[2.4,5.6,lerp(10,4,u)],[0,4,lerp(2,-6,u)],46]],env:NC,draw:(T,u)=>{hall3(T,{});C({...kid,item:'flashlight'},{x:0,z:lerp(2,-5,u),yaw:PI,scale:.7,face:'scared',aR:-1.3,...walk(T,4,.3)},T)},ov:(T,u)=>bigTxt('📱 TELEFONIM SINFDA QOLDI',230,'#ffffff',u,64),sfx:[[0,'step'],[.25,'step'],[.5,'step'],[.75,'step']]}],
 [{noSplit:1,cam:[[[1.5,5.4,-2],[-5,4,DZ],44],[[.8,5.2,-6],[-5,4.2,DZ],38]],env:(T)=>NC(T,{lamp:noise1(T*7)>-.2?'#d8e8ff':'#182030'}),draw:(T,u)=>hall3(T,{flick:1}),ov:(T,u)=>{bigTxt('FAQAT 3-B DA CHIROQ YONIQ',230,'#ffe14d',u,60);projTxt([-5.3,7.9,DZ],'3-B',90,'#ffe14d',8)},sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[2,5.4,DZ+9],[-3,4,DZ+1],44],[[1.8,5.2,DZ+8],[-3,4,DZ+1],42]],env:NC,draw:(T,u)=>{hall3(T,{});C({...kid,item:'flashlight'},{x:-2.6,z:DZ+2.6,yaw:-PI/2-.4,scale:.7,face:'scared',aR:-1.3,headYaw:.3*sin(T*2)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,5.8,11],[0,5,-12.6],50],[[0,5.6,8],[0,5.4,-12.6],44]],env:CL,draw:(T,u)=>{cls(T,{chalkBit:1});C(kid,{x:0,z:10,yaw:PI,scale:.7,face:'scared'},T)},ov:(T,u)=>{bt({chalkBit:1});bigTxt('PARTALAR BO‘M-BO‘SH...',230,'#ffffff',u,70)},sfx:[[0,'door'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[0,6.4,-4],[0,6.6,-12.6],40],[[0,6.6,-6.5],[0,6.8,-12.6],34]],env:CL,shake:.04,draw:(T,u)=>cls(T,{chalk:u*1.3,chalkBit:1,big:90}),ov:(T,u)=>{bt({chalk:u*1.3,chalkBit:1,big:90});bigTxt('...MENING ISMIMNI!',230,'#ff2a2a',u,76)},sfx:[[0,'click'],[.2,'click'],[.4,'click'],[.6,'click'],[.8,'stinger']]}],
 [{noSplit:1,cam:[[[0,5.6,-3],[0,5.6,-12.6],42],[[0,5.5,-5],[0,5.4,-12.6],38]],env:CL,draw:(T,u)=>cls(T,{chalk:1,list:1}),ov:(T,u)=>{bt({chalk:1,list:1});bigTxt('DAVOMAT 📋',230,'#ffe14d',u,80)},sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,5,-4],[0,4.4,-12.6],40],[[0,4.6,-6.5],[0,3.9,-12.6],32]],env:RED,shake:.08,draw:(T,u)=>cls(T,{chalk:1,list:1,name:1}),ov:(T,u)=>{bt({chalk:1,list:1,name:1});bigTxt('FAQAT BITTA ISM: MENIKI',230,'#ff2a2a',u,62)},flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[6,6,8],[-12,3.6,-9],50],[[5,5.8,6],[-12,3.6,-9],44]],env:RED,shake:.1,draw:(T,u)=>{cls(T,{chalk:1,list:1,name:1});C(kid,{x:-4,z:-2,yaw:-PI/2-.6,scale:.7,face:'shock',headYaw:.5},T)},ov:(T,u)=>{bt({chalk:1,list:1,name:1});bigTxt('ESHIK YOPILDI! 🚪',230,'#ffffff',u,80)},flash:(u)=>u<.05?.3:0,sfx:[[0,'door'],[.2,'hit']]}],
 [{noSplit:1,cam:[[[7,6.6,10],[0,4,-6],52],[[6.4,6.4,9],[0,4,-6],48]],env:RED,draw:(T,u)=>{cls(T,{chalk:1,list:1,name:1});C(kid,{x:0,z:-2,yaw:PI-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>{abCard(T,u,'ISMIMNI O‘CHIRAMAN','DERAZADAN QOCHAMAN')},sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-6,6.6,10],[1,4,-4],50],[[-5.4,6.4,9],[1,4,-4],46]],env:CL,draw:(T,u)=>{cls(T,{chalk:1,list:1,name:1});C(kid,{x:1,z:0,yaw:-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>{askCmt(T,u,'SINFDOSHINGGA YUBOR!','💬 IZOHDA A YOKI B 👇')},sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5.6,-3],[0,5.6,-12.6],42],[[0,5.5,-5],[0,5.4,-12.6],38]],env:RED,draw:(T,u)=>cls(T,{chalk:1,list:1,name:1}),ov:(T,u)=>{endSub(T,u,'2-QISM ERTAGA!')},sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.4});
