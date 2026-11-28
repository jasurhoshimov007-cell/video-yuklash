const S=[
 aiShot(0,(T,u)=>{head('BITTA MATNDAN',200,1,'#fff',68);head('OVOZLI VIDEO!',285,1,YE,70);emo('🎬',W2/2-90,450,130,1);emo('🔊',W2/2+90,450,110,1)},[[0,'hit'],[.2,'whoosh']]),
 aiShot(1,(T,u)=>{head('SAND.AI',170,u*1.5,CY,60);chip('🧠 MAGI-2 Preview',W2/2,290,ramp(u,.1,.3),PU,420);arrow(W2/2,340,W2/2,400,ramp(u,.3,.5));chip('🔓 OCHIQ KOD (Apache 2.0)',W2/2,450,ramp(u,.45,.65),CY,480)},[[0,'whoosh'],[.3,'pop'],[.6,'pop']]),
 aiShot(2,(T,u)=>{chip('✍️ Matn / rasm',W2/2,190,ramp(u,0,.2),PU,420);arrow(W2/2,240,W2/2,300,ramp(u,.2,.4));const s=ease(ramp(u,.35,.6));ctx.save();ctx.translate(W2/2,390);ctx.scale(s,s);pill(0,0,460,140,'#2a6aff',40);txt('🎞 10 s + 🔊',0,6,60,'#fff',0);ctx.restore()},[[0,'pop'],[.4,'ding']]),
 aiShot(3,(T,u)=>{head('HAJMI',190,u*1.5,'#fff',56);const s=ease(ramp(u,.1,.4));ctx.save();ctx.translate(W2/2,350);ctx.scale(s,s);txt('114 MLRD',0,0,110,YE,12);ctx.restore();head('parametr (MoE)',470,ramp(u,.4,.7),'#cfd8ff',36)},[[0,'whoosh'],[.4,'ding']]),
 aiShot(4,(T,u)=>{head('LEKIN...',180,u*1.5,'#ff8a8a',62);for(let i=0;i<8;i++){const a=ramp(u,.1+i*.06,.2+i*.06);emo('🖥️',W2/2-210+(i%4)*140,330+Math.floor(i/4)*110,80,a)}head('8 TA KUCHLI GPU KERAK',560,ramp(u,.6,.9),YE,44)},[[0,'pop'],[.3,'tick'],[.5,'tick'],[.7,'ding']]),
 aiShot(0,(T,u)=>{head('SIZ AI BILAN VIDEO',220,u*1.5,'#fff',52);head('YASAGANMISIZ?',300,ramp(u,.1,.4),CY,60);chip('💬 Izohda yozing',W2/2,450,ramp(u,.3,.5),PK,420)},[[0,'pop'],[.4,'pop']]),
 aiShot(4,(T,u)=>{const p=ramp(u,0,.3);ctx.save();ctx.translate(W2/2,250);ctx.scale(.7+.3*ease(p),.7+.3*ease(p));ctx.globalAlpha=p;pill(0,0,540,110,'#2aa3ef',55);txt('✈ HAR KUNI AI YANGILIK',0,4,38,'#fff',0);ctx.restore();chip('📤 Do‘stlarga ulashing',W2/2,420,ramp(u,.3,.6),PU,460)},[[0,'pop'],[.5,'ding']]),
];
boot({fovK:1,subY:.5});build(TIMINGDATA,S,{tail:1.4});
