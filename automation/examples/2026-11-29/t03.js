const S=[
 aiShot(0,(T,u)=>{head('HAFTANING TOP',190,1,'#fff',62);head('AI VOSITASI 🏆',275,1,YE,66);emo('📚',W2/2,450,150,1)},[[0,'hit'],[.2,'whoosh']]),
 aiShot(1,(T,u)=>{head('GOOGLE',170,u*1.5,CY,60);chip('📒 NotebookLM',W2/2,290,ramp(u,.1,.3),PU,420);chip('🆓 BEPUL',W2/2,410,ramp(u,.4,.6),'#2ecc71',300)},[[0,'whoosh'],[.3,'pop'],[.6,'ding']]),
 aiShot(2,(T,u)=>{['📕 Kitob','📄 PDF','📘 Darslik'].forEach((n,i)=>chip(n,W2/2,200+i*110,ramp(u,i*.2,.2+i*.2),[PU,CY,PK][i],340))},[[0,'pop'],[.25,'pop'],[.5,'pop']]),
 aiShot(3,(T,u)=>{chip('❓ Savol berasiz',W2/2,190,ramp(u,0,.2),PU,420);arrow(W2/2,240,W2/2,300,ramp(u,.2,.4));chip('✅ Faqat SIZNING fayldan javob',W2/2,370,ramp(u,.4,.6),CY,580)},[[0,'pop'],[.4,'pop']]),
 aiShot(4,(T,u)=>{head('AUDIO SUHBAT',200,u*1.5,YE,64);emo('🎙️',W2/2-90,380,120,ramp(u,.2,.4));emo('🎧',W2/2+90,380,120,ramp(u,.35,.55))},[[0,'whoosh'],[.4,'ding']]),
 aiShot(0,(T,u)=>{head('YO‘LDA TINGLANG',220,u*1.5,'#fff',60);emo('🚌',W2/2,390,140,ramp(u,.2,.4))},[[0,'pop'],[.4,'pop']]),
 aiShot(4,(T,u)=>{chip('🎓 Talaba do‘stingizga yuboring',W2/2,220,ramp(u,0,.3),PU,580);chip('📌 Saqlab qo‘ying',W2/2,340,ramp(u,.3,.6),CY,440)},[[0,'pop'],[.5,'ding']]),
];
boot({fovK:1,subY:.5});build(TIMINGDATA,S,{tail:1.4});
