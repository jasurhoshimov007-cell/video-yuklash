const S=[
 aiShot(0,(T,u)=>{head('MODEL TAYYOR...',200,1,'#fff',66);head('LEKIN CHIQMADI!',285,1,'#ff6a6a',70);emo('⏸️',W2/2,470,170,1)},[[0,'hit'],[.2,'whoosh']]),
 aiShot(1,(T,u)=>{head('ANTHROPIC',170,u*1.5,'#ffb07a',66);chip('📅 YANVARGA SURILDI',W2/2,300,ramp(u,.2,.45),PU,460)},[[0,'whoosh'],[.4,'ding']]),
 aiShot(2,(T,u)=>{head('SABAB',180,u*1.5,'#fff',60);chip('🛡️ XAVFSIZLIK TEKSHIRUVI',W2/2,310,ramp(u,.2,.45),CY,520)},[[0,'pop'],[.4,'pop']]),
 aiShot(3,(T,u)=>{const s=ease(ramp(u,.1,.4));ctx.save();ctx.translate(W2/2,280);ctx.scale(s,s);txt('100+',0,0,130,YE,12);ctx.restore();head('XODIM XAVFSIZLIKKA',420,ramp(u,.4,.7),'#cfd8ff',40)},[[0,'whoosh'],[.4,'ding']]),
 aiShot(4,(T,u)=>{chip('1️⃣ ISHONCHLI',W2/2,210,ramp(u,0,.25),CY,380);chip('2️⃣ TEZ',W2/2,340,ramp(u,.35,.6),PK,300)},[[0,'pop'],[.4,'pop']]),
 aiShot(0,(T,u)=>{head('XULOSA',190,u*1.5,'#fff',60);chip('💪 KUCHLI AI SHOSHILMAYDI',W2/2,330,ramp(u,.2,.45),PU,520)},[[0,'pop'],[.4,'ding']]),
 aiShot(1,(T,u)=>{head('TEZLIKMI',210,u*1.5,'#ff8a8a',58);head('YOKI XAVFSIZLIKMI?',290,ramp(u,.2,.4),YE,52);chip('💬 Izohda yozing',W2/2,430,ramp(u,.4,.6),PK,420)},[[0,'pop'],[.4,'pop']]),
 aiShot(4,(T,u)=>{const p=ramp(u,0,.3);ctx.save();ctx.translate(W2/2,250);ctx.scale(.7+.3*ease(p),.7+.3*ease(p));ctx.globalAlpha=p;pill(0,0,540,110,'#2aa3ef',55);txt('🔔 KANALGA OBUNA',0,4,40,'#fff',0);ctx.restore();chip('📤 Do‘stlarga ulashing',W2/2,420,ramp(u,.3,.6),PU,460)},[[0,'pop'],[.5,'ding']]),
];
boot({fovK:1,subY:.5});build(TIMINGDATA,S,{tail:1.4});
