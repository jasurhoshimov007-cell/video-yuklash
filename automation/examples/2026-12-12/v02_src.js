// JUMBOQ (3D): tut daraxtida 5 chumchuq; qarsak chalding, 1 tasi uchib ketdi — nechtasi qoldi? javob 0 (hammasi uchib ketadi)
const DAY=(T)=>E('warm',{fog:'#e8d8b8',fogD:.006,amb:'#b8b098',sun:'#fff0d0'});
const TX=0,TZ=-4,BY=6.75,BZ=-.2;
function bird(x,y,z,ry,T,o={}){const m=chain(M.T(x,y,z),M.RY(ry),M.S(1.5,1.5,1.5));const fl=o.fly?sin(T*30+x)*0.9:0;
 BM(chain(m,M.T(0,.35,0)),.7,.6,.9,'#8a5a32');BM(chain(m,M.T(0,.3,.1)),.5,.4,.6,'#e8dcc0');BM(chain(m,M.T(0,.75,.45)),.5,.48,.5,'#6a4024');BM(chain(m,M.T(0,.72,.78)),.16,.14,.22,'#f2b030');
 for(const s of[-.22,.22])BM(chain(m,M.T(s,.82,.66)),.08,.1,.04,'#0a0a0a');BM(chain(m,M.T(0,.42,-.6)),.3,.12,.5,'#5a3418');
 for(const s of[-1,1])BM(chain(m,M.T(s*.4,.5,0),M.RZ(s*fl),M.T(s*.35,0,0)),.7*(o.fly?1.4:.6),.1,.6,'#5a3418');
 if(!o.fly)for(const s of[-.15,.15])BM(chain(m,M.T(s,.02,.05)),.06,.12,.06,'#f2b030')}
const XS=[-3,-1.5,0,1.5,3];
function tree(T,o={}){yard({},T);tut(TX,TZ,T,{shake:o.shake});B(TX,6.4,BZ,7.4,.35,.4,'#4a3020');sori(-8,-1,{kurpa:'#c43a6a'})}
function birds(T,o={}){XS.forEach((x,i)=>{const gone=o.away||(o.one&&i===2);const f=gone?(o.f===undefined?1:o.f):0;bird(x+f*(i-2+.5)*2.2,BY+f*5+(gone?0:abs(sin(T*3+i))*.06),BZ+f*3,0,T,{fly:gone&&f>0});if(o.tag&&!gone)projTxt([x,BY+1.8,BZ],String(i+1),50,'#ffe14d',8)})}
function kid(T,o={}){const cl=o.clap?abs(sin(T*14)):0;C({...LK.kid,shirt:'#2f7de1'},{x:2.2,z:5,yaw:-.4,scale:.65,face:o.f||'happy',aL:o.clap?-1.4-cl*.3:0,aR:o.clap?-1.4-cl*.3:0,aLz:o.clap?.5-cl*.4:0,aRz:o.clap?-.5+cl*.4:0},T)}
const CAM=[[[0,6.6,12],[0,6,-1],50],[[0,6.4,10.6],[0,6.2,-1],46]];
const NI=(T)=>E('night',{fog:'#101a30',fogD:.03,amb:'#2a3a5a',sun:'#3a4a6a'});
const L3=['1. TO‘RTTA','2. BITTA','3. NOL'];const Q='NECHTA CHUMCHUQ QOLDI?';
const S=[
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{tree(T);birds(T);kid(T)},ov:(T,u)=>{hookTitle(['DARAXTDA 5 CHUMCHUQ.','NECHTASI QOLADI? 🐦'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[5,6,9],[0,6.4,-1],44],[[4,6.2,7.6],[0,6.6,-1],38]],env:DAY,draw:(T,u)=>{tree(T);birds(T,{tag:1});C(BOBO,{x:-4,z:3,yaw:.5,scale:.85,face:'happy'},T)},ov:(T,u)=>bigTxt('BOBOMNING HOVLISI: 5 TA',230,'#ffffff',u,58),sfx:[[0,'pop'],[.15,'pop'],[.3,'pop'],[.45,'pop'],[.6,'pop']]}],
 [{at:0,cam:[[[7,5.4,12],[1.2,4.4,1],46],[[6.4,5.2,11],[1.4,4.4,1.6],42]],env:DAY,draw:(T,u)=>{tree(T);birds(T);kid(T,{clap:1,f:'laugh'})},ov:(T,u)=>bigTxt('👏 QARSAK CHALDING!',230,'#ffe14d',u,62),sfx:[[0,'hit'],[.1,'hit'],[.2,'hit']]},
  {at:.5,cam:[[[-3,6.4,11],[0,8,-1],48],[[-2.6,6.6,10],[0,8.6,-1],44]],env:DAY,draw:(T,u)=>{tree(T);birds(T,{one:1,f:ease(u)})},ov:(T,u)=>bigTxt('1 TASI UCHIB KETDI',230,'#ffffff',u,62),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{tree(T);birds(T,{one:1,f:1});kid(T,{f:'calm'})},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);bigTxt('5 − 1 = ?',330,'#ffffff',u,80)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[3,6.6,12],[0,5.6,-1],46],[[2.4,6.4,10.6],[0,5.6,-1],42]],env:DAY,draw:(T,u)=>{tree(T);birds(T,{one:1,f:1})},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:NI,draw:(T,u)=>{tree(T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-3,6,10],[0,6,-1],44],[[-2.6,5.8,9],[0,6,-1],40]],env:DAY,draw:(T,u)=>{tree(T);birds(T,{one:1,f:1});kid(T,{f:'laugh'})},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('TO‘RT? NOTO‘G‘RI!',170,'#ff2a2a',u,66)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[0,7,13],[0,7,-1],48],[[0,7.6,11],[0,8.4,-1],44]],env:DAY,draw:(T,u)=>{tree(T,{shake:1});birds(T,{away:1,f:.3+ease(u)*.8});kid(T,{f:'shock'})},ov:(T,u)=>{qOpts(T,1,L3,2,1);bigTxt('TO‘G‘RI JAVOB: 0!',170,'#22c55e',u,70)},sfx:[[0,'tada'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[4,5,11],[0,6.6,-1],46],[[3.4,5.4,9.6],[0,7.4,-1],40]],env:DAY,draw:(T,u)=>{tree(T);birds(T,{away:1,f:.2+u*.6});kid(T,{f:'shock',clap:1})},ov:(T,u)=>qNote(T,u,'QARSAKDAN QO‘RQIB...','HAMMASI UCHIB KETDI!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[-4,6.6,12],[0,5.6,-1],46],[[-3.6,6.2,10.6],[0,5.6,-1],42]],env:DAY,draw:(T,u)=>{tree(T);kid(T,{f:'happy'});C(BOBO,{x:-2.2,z:4.6,yaw:.4,scale:.85,face:'laugh',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Do‘stingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{tree(T);birds(T);kid(T)},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
