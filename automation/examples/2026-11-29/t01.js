const S=[
 aiShot(0,(T,u)=>{head('KICHIK QUTI...',200,1,'#fff',68);head('ICHIDA AI!',285,1,YE,80);emo('🖥️',W2/2,460,170,1);emo('🧠',W2/2+120,400,80,ramp(u,.2,.4))},[[0,'hit'],[.2,'whoosh']]),
 aiShot(1,(T,u)=>{head('NVIDIA',170,u*1.5,'#76d64a',70);chip('💻 RTX SPARK',W2/2,290,ramp(u,.1,.3),PU,420);chip('🛒 SOTUVDA!',W2/2,410,ramp(u,.4,.6),CY,360)},[[0,'whoosh'],[.3,'pop'],[.6,'ding']]),
 aiShot(2,(T,u)=>{['ASUS','DELL','MSI'].forEach((n,i)=>chip(n,W2/2,200+i*110,ramp(u,i*.2,.2+i*.2),[PU,CY,PK][i],300))},[[0,'pop'],[.25,'pop'],[.5,'pop']]),
 aiShot(3,(T,u)=>{head('XOTIRA',190,u*1.5,'#fff',56);const s=ease(ramp(u,.1,.4));ctx.save();ctx.translate(W2/2,350);ctx.scale(s,s);txt('128 GB',0,0,120,YE,12);ctx.restore();head('gacha umumiy xotira',470,ramp(u,.4,.7),'#cfd8ff',36)},[[0,'whoosh'],[.4,'ding']]),
 aiShot(4,(T,u)=>{chip('🤖 AI agentlar',W2/2,190,ramp(u,0,.2),PU,420);arrow(W2/2,240,W2/2,300,ramp(u,.2,.4));chip('🏠 Uyda, internetsiz',W2/2,370,ramp(u,.4,.6),CY,460)},[[0,'pop'],[.4,'pop']]),
 aiShot(0,(T,u)=>{head('NARXI',180,u*1.5,'#ff8a8a',62);const s=ease(ramp(u,.1,.4));ctx.save();ctx.translate(W2/2,340);ctx.scale(s,s);txt('~$4 400',0,0,110,YE,12);ctx.restore();head('dan boshlanadi',460,ramp(u,.4,.7),'#cfd8ff',36)},[[0,'pop'],[.4,'ding']]),
 aiShot(1,(T,u)=>{head('SIZ OLARMIDINGIZ?',240,u*1.5,'#fff',56);chip('💬 Izohda yozing',W2/2,400,ramp(u,.3,.5),PK,420)},[[0,'pop'],[.4,'pop']]),
 aiShot(4,(T,u)=>{const p=ramp(u,0,.3);ctx.save();ctx.translate(W2/2,250);ctx.scale(.7+.3*ease(p),.7+.3*ease(p));ctx.globalAlpha=p;pill(0,0,540,110,'#2aa3ef',55);txt('✈ HAR KUNI AI YANGILIK',0,4,38,'#fff',0);ctx.restore();chip('📤 Do‘stlarga ulashing',W2/2,420,ramp(u,.3,.6),PU,460)},[[0,'pop'],[.5,'ding']]),
];
boot({fovK:1,subY:.5});build(TIMINGDATA,S,{tail:1.4});
