/* مكتبة التمارين: رسومات توضيحية (بداية/حركة) وخطوات الأداء */
(function(){
const ST={hd:[56,20],s:[56,31],h:[56,61],k:[57,84],f:[56,108],e:[57,46],w:[58,61]};
const P=o=>Object.assign({},ST,o);
const L2=(x1,y1,x2,y2,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--prop)" stroke-width="${w}" stroke-linecap="round"/>`;
const C2=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--prop)"/>`;
const cable=(x,y)=>p=>C2(x,y,4)+L2(x,y,p.w[0],p.w[1],1.5);

const SQB={hd:[59,44],s:[55,53],h:[40,80],k:[63,82],f:[58,108],e:[70,53],w:[85,53]};
const WALKA={hd:[57,20],s:[56,31],h:[56,61],k:[64,84],f:[70,108],k2:[50,84],f2:[44,108],e:[50,45],w:[46,58],e2:[63,45],w2:[70,56]};
const WALKB={hd:[57,20],s:[56,31],h:[56,61],k:[50,84],f:[44,108],k2:[64,84],f2:[70,108],e:[63,45],w:[70,56],e2:[50,45],w2:[46,58]};
const PLANK={hd:[91,92],s:[80,96],e:[80,108],w:[95,108],h:[52,99],k:[34,103],f:[16,107],t:[16,100]};
const HIGHP={hd:[92,77],s:[82,82],e:[82,95],w:[82,108],h:[54,89],k:[36,98],f:[18,107],t:[18,100]};
const LIEA={hd:[14,100],s:[25,104],h:[55,104],k:[77,105],f:[99,106],t:[99,99],e:[40,107],w:[54,108]};
const SEATP={hd:[50,38],s:[49,49],h:[49,80],k:[71,80],f:[73,108]};

const EX={
squat:{a:P({e:[68,33],w:[82,33]}),b:SQB,
 steps:['قف والقدمين بعرض الكتفين، وأصابع القدم للأمام أو للخارج شوي','انزل كأنك بتجلس على كرسي: ارجع بالورك للخلف واثنِ الركبتين','انزل لين يصير الفخذ تقريباً موازي للأرض، وبعدها ادفع بكعبك وارجع'],
 tip:'خلّ ظهرك مستقيم، وركبك بنفس اتجاه أصابع القدم بدون ما تدخلها للداخل.'},
squatdb:{a:P({db:1}),b:Object.assign({},SQB,{e:[56,68],w:[57,82],db:1}),
 steps:['امسك دمبلين جنبك (أو بار على أعلى ظهرك) والقدمين بعرض الكتفين','ارجع بالورك واثنِ الركبتين لين الفخذ يصير موازي للأرض','ادفع بالكعبين وارجع لوضع الوقوف'],
 tip:'ابدأ بوزن خفيف لين تتقن الحركة، وظهرك مستقيم طول الوقت.'},
lunge:{a:P({e:[64,52],w:[57,64]}),b:{hd:[55,36],s:[55,47],h:[55,76],k:[77,78],f:[78,108],k2:[44,102],f2:[24,108],e:[64,62],w:[57,74]},
 steps:['قف مستقيم واليدين على الخصر','خذ خطوة كبيرة للأمام وانزل لين الركبتين تصير بزاوية 90 تقريباً','ادفع بالرجل الأمامية وارجع، وبدّل الرجل'],
 tip:'الركبة الأمامية تكون فوق الكاحل، والجذع مستقيم.'},
lungedb:{a:P({db:1}),b:{hd:[55,36],s:[55,47],h:[55,76],k:[77,78],f:[78,108],k2:[44,102],f2:[24,108],e:[56,62],w:[56,77],db:1},
 steps:['امسك دمبل في كل يد والذراعين جنبك','خذ خطوة كبيرة للأمام وانزل لين الركبة الخلفية تقرب من الأرض','ادفع بالرجل الأمامية وارجع، وبدّل'],
 tip:'خلّ الدمبلات تتدلّى جنبك بدون ما تتمرجح.'},
bridge:{a:{hd:[16,101],s:[27,104],h:[57,104],k:[76,86],f:[88,108],e:[42,107],w:[56,108]},b:{hd:[16,101],s:[27,103],h:[54,86],k:[77,80],f:[86,108],e:[42,107],w:[56,108]},
 steps:['استلقِ على ظهرك والركبتين مثنية والقدمين على الأرض','شدّ عضلات الأرداف وارفع الورك لين يصير جسمك خط مستقيم من الكتف للركبة','اثبت ثانية فوق، وانزل ببطء'],
 tip:'ادفع بالكعبين، ولا تقوّس أسفل ظهرك زيادة.'},
wallsit:{prop:()=>L2(30,6,30,111,5),a:P({hd:[37,20],s:[37,31],h:[37,61],k:[38,84],f:[40,108],e:[38,46],w:[39,61]}),b:{hd:[37,41],s:[37,52],h:[37,80],k:[60,80],f:[60,108],e:[44,64],w:[52,76]},
 steps:['سند ظهرك على الجدار والقدمين قدّامك بخطوة','انزل لين يصير الفخذ موازي للأرض والركبتين بزاوية 90','اثبت مكانك وتنفّس بشكل طبيعي'],
 tip:'ظهرك كامل لاصق بالجدار، والركبتين فوق الكاحلين.'},
calf:{a:ST,b:{hd:[56,14],s:[56,25],h:[56,55],k:[57,78],f:[57,101],t:[64,108],e:[57,40],w:[58,55]},
 steps:['قف مستقيم، وتقدر تسند يدك على جدار للتوازن','ارتفع على أطراف أصابعك لأعلى نقطة','انزل ببطء لين الكعب يلمس الأرض'],
 tip:'حرّك ببطء وتحكّم، بدون نط.'},
pushup:{a:{hd:[90,77],s:[80,82],h:[54,93],k:[38,106],f:[22,98],t:[16,99],e:[80,95],w:[80,108]},b:{hd:[88,94],s:[78,98],h:[54,100],k:[38,106],f:[22,98],t:[16,99],e:[66,100],w:[80,108]},
 steps:['حط يديك على الأرض أعرض من الكتفين شوي، والركبتين على الأرض (أو على أطراف الأصابع إذا تقدر)','خلّ جسمك خط مستقيم من الرأس للركبة','انزل بصدرك قريب من الأرض واثنِ الكوعين، وبعدها ادفع وارجع'],
 tip:'لا تخلّي الورك ينزل أو يرتفع، شدّ بطنك.'},
incline:{prop:()=>`<rect x="84" y="88" width="30" height="23" rx="4" fill="var(--prop)"/><rect x="104" y="66" width="10" height="24" rx="3" fill="var(--prop)"/>`,
 a:{hd:[89,57],s:[80,64],h:[54,84],k:[37,96],f:[20,108],e:[83,76],w:[86,88]},b:{hd:[88,75],s:[79,80],h:[52,94],k:[35,101],f:[20,108],e:[70,84],w:[86,88]},
 steps:['حط يديك على طرف كنبة أو طاولة ثابتة','ارجع برجليك لين يصير جسمك مستقيم ومائل','انزل بصدرك للكنبة، وادفع وارجع'],
 tip:'كل ما كان السطح أعلى صار التمرين أسهل.'},
dips:{prop:()=>L2(14,80,44,80,5)+L2(16,82,16,111,4)+L2(42,82,42,111,4)+L2(14,80,14,48,4),
 a:{hd:[50,46],s:[48,57],e:[46,69],w:[44,80],h:[52,87],k:[74,88],f:[76,108]},b:{hd:[52,61],s:[50,72],e:[36,74],w:[44,80],h:[55,101],k:[76,96],f:[78,108]},
 steps:['اجلس على طرف كرسي ثابت، وحط يديك جنبك على الطرف','زحّف الورك قدّام الكرسي والرجلين قدّامك','انزل بثني الكوعين للخلف لين 90 درجة، وادفع وارجع'],
 tip:'استخدم كرسي ما يتحرك، وخلّ ظهرك قريب من الكرسي.'},
plank:{a:PLANK,b:PLANK,
 steps:['حط ساعديك على الأرض والكوع تحت الكتف','مدّ رجليك وارفع جسمك على أطراف الأصابع','خلّ جسمك خط مستقيم، شدّ بطنك واثبت'],
 tip:'لا ترفع الورك ولا تنزّله، وتنفّس بهدوء.'},
shouldertap:{a:HIGHP,b:Object.assign({},HIGHP,{e:[88,92],w:[82,86],e2:[82,95],w2:[82,108]}),
 steps:['ابدأ بوضعية الضغط واليدين تحت الكتفين','ارفع يد وحدة والمس الكتف المعاكس','رجّعها وبدّل، وحاول ما يتحرك الورك'],
 tip:'باعد رجليك شوي إذا تبي ثبات أكثر.'},
superman:{a:{hd:[97,100],s:[88,104],h:[58,104],k:[37,105],f:[16,106],t:[12,100],e:[102,104],w:[114,104]},b:{hd:[96,93],s:[87,100],h:[58,105],k:[37,101],f:[17,95],t:[13,90],e:[100,94],w:[112,88]},
 steps:['انبطح على بطنك والذراعين ممدودة قدّامك','ارفع ذراعيك وصدرك ورجليك عن الأرض مع بعض','اثبت ثانيتين، وانزل ببطء'],
 tip:'خلّ نظرك للأرض عشان رقبتك تكون مرتاحة.'},
bicycle:{a:{hd:[28,92],s:[38,99],h:[62,104],k:[58,82],f:[74,86],k2:[84,96],f2:[106,94],e:[44,86],w:[30,88]},b:{hd:[32,86],s:[42,94],h:[62,104],k:[84,96],f:[106,94],k2:[58,82],f2:[74,86],e:[52,84],w:[36,84]},
 steps:['استلقِ على ظهرك واليدين خلف الرأس بخفة','ارفع كتفيك وقرّب الركبة من الكوع المعاكس','بدّل الجهة بحركة زي الدراجة'],
 tip:'لا تسحب رقبتك بيدك، الحركة من البطن.'},
mountain:{a:HIGHP,b:Object.assign({},HIGHP,{k:[70,92],f:[58,106],t:[52,102],k2:[36,98],f2:[18,107]}),
 steps:['ابدأ بوضعية الضغط واليدين تحت الكتفين','اسحب ركبة لصدرك، وبعدها رجّعها','بدّل الرجلين بسرعة تقدر تتحكم فيها'],
 tip:'الورك ثابت ومستوي مع الكتفين.'},
legraise:{a:LIEA,b:Object.assign({},LIEA,{k:[58,82],f:[60,60],t:[67,58]}),
 steps:['استلقِ على ظهرك واليدين جنبك على الأرض','ارفع رجليك وهي ممدودة لين تصير عمودية','انزل ببطء بدون ما تلمس الأرض'],
 tip:'إذا تعب أسفل ظهرك، اثنِ ركبتيك شوي.'},
hanging:{prop:()=>L2(34,4,86,4,4)+L2(36,4,36,111,3)+L2(84,4,84,111,3),
 a:{hd:[64,24],s:[60,32],e:[60,19],w:[60,6],h:[60,62],k:[60,85],f:[60,106]},b:{hd:[64,24],s:[60,32],e:[60,19],w:[60,6],h:[58,62],k:[80,62],f:[102,62],t:[102,55]},
 steps:['تعلّق في البار واليدين بعرض الكتفين','ارفع رجليك لقدّام لين تصير موازية للأرض، أو ارفع ركبك','انزل بتحكّم بدون مرجحة'],
 tip:'للمبتدئ: ارفع الركبتين بدل الرجلين الممدودة.'},
cablecrunch:{prop:cable(60,0),a:{hd:[54,44],s:[52,54],h:[50,84],k:[50,108],f:[28,108],t:[22,108],e:[60,48],w:[57,40]},b:{hd:[79,77],s:[70,70],h:[50,84],k:[50,108],f:[28,108],t:[22,108],e:[76,60],w:[72,70]},
 steps:['اركع قدّام الكيبل وامسك الحبل جنب رأسك','اثنِ جذعك لتحت وقرّب الكوعين من الركبتين','ارجع ببطء لوضع البداية'],
 tip:'الحركة من البطن، لا تسحب بيدك.'},
jack:{a:{front:1,hd:[60,18],s:[60,29],h:[60,60],k:[55,84],f:[54,108],k2:[65,84],f2:[66,108],e:[52,44],w:[50,58],e2:[68,44],w2:[70,58]},
 b:{front:1,hd:[60,18],s:[60,29],h:[60,60],k:[49,84],f:[40,108],k2:[71,84],f2:[80,108],e:[47,18],w:[42,6],e2:[73,18],w2:[78,6]},
 steps:['قف والرجلين مضمومة واليدين جنبك','نط وافتح رجليك وارفع يديك فوق رأسك','نط وارجع لوضع البداية'],
 tip:'انزل على أطراف أصابعك بخفة.'},
highknees:{a:{hd:[57,20],s:[56,31],h:[56,61],k:[78,60],f:[78,84],k2:[56,84],f2:[56,108],e:[64,44],w:[72,36],e2:[48,44],w2:[54,56]},
 b:{hd:[57,20],s:[56,31],h:[56,61],k:[56,84],f:[56,108],k2:[78,60],f2:[78,84],e:[48,44],w:[54,56],e2:[64,44],w2:[72,36]},
 steps:['قف مستقيم','ارفع ركبة لمستوى الخصر مع تحريك الذراع المعاكس','بدّل بسرعة زي الجري في المكان'],
 tip:'شدّ بطنك وخلّ ظهرك مستقيم.'},
jumpsquat:{a:SQB,b:{hd:[56,8],s:[56,19],h:[56,49],k:[58,72],f:[56,96],t:[62,100],e:[48,32],w:[44,44]},
 steps:['انزل لوضعية السكوات','اقفز لفوق بقوة','انزل بنعومة على أطراف أصابعك وارجع للسكوات'],
 tip:'إذا ركبك تتعب، سوّ سكوات عادي بدون قفز.'},
boxing:{a:{hd:[59,21],s:[57,32],h:[55,62],k:[64,84],f:[68,108],k2:[47,84],f2:[42,108],e:[64,44],w:[70,30],e2:[58,46],w2:[66,32]},
 b:{hd:[59,21],s:[57,32],h:[55,62],k:[64,84],f:[68,108],k2:[47,84],f2:[42,108],e:[72,32],w:[90,30],e2:[58,46],w2:[66,32]},
 steps:['قف ورجل قدّام والثانية ورا، واليدين قدّام الوجه','اضرب بيد للأمام وفرّد الذراع','رجّعها لحماية الوجه وبدّل اليد'],
 tip:'حرّك جسمك مع الضربة، ولا تقفل الكوع بقوة.'},
walk:{a:WALKA,b:WALKB,
 steps:['امشِ بخطوات مريحة ومنتظمة','حرّك ذراعيك مع المشي','زِد السرعة شوي لين يصير تنفّسك أسرع وتقدر تتكلم'],
 tip:'حذاء مريح، ومويه معك.'},
treadmill:{prop:()=>L2(16,112,100,112,6)+L2(100,112,108,50,4)+L2(108,50,92,52,4),a:WALKA,b:WALKB,
 steps:['اضبط سرعة مشي مريحة وميلان من 3 إلى 6%','امشِ بدون ما تمسك المقابض','زِد الميلان تدريجياً إذا صار سهل'],
 tip:'ابدأ وانهِ بسرعة أبطأ لمدة دقيقتين.'},
bike:{prop:()=>L2(36,108,96,108,5)+L2(56,104,50,70,4)+L2(42,67,58,67,5)+L2(80,104,86,50,4)+L2(80,48,94,48,5)+`<circle cx="64" cy="92" r="7" fill="none" stroke="var(--prop)" stroke-width="3"/>`,
 a:{hd:[70,26],s:[64,36],h:[50,64],e:[76,44],w:[86,48],k:[70,62],f:[70,86],k2:[64,76],f2:[58,98]},
 b:{hd:[70,26],s:[64,36],h:[50,64],e:[76,44],w:[86,48],k:[64,76],f:[58,98],k2:[70,62],f2:[70,86]},
 steps:['اضبط الكرسي بحيث تبقى الركبة مثنية شوي تحت','دوّس بإيقاع ثابت وظهرك مستقيم','زِد المقاومة تدريجياً'],
 tip:'لا تقفل الركبة تحت.'},
elliptical:{prop:()=>L2(30,108,96,108,5)+L2(96,108,86,34,4)+L2(86,34,74,40,4),a:WALKA,b:WALKB,
 steps:['اطلع على الدواسات وامسك المقابض','حرّك رجليك ويديك مع بعض بإيقاع ثابت','زِد المقاومة إذا صار سهل'],
 tip:'قف مستقيم ولا تتكي على المقابض.'},
stretch:{a:ST,b:P({e:[58,12],w:[60,0]}),
 steps:['قف مستقيم وخذ نفس عميق','مدّ يديك لفوق واسحب جسمك لأعلى','اثبت 15 إلى 20 ثانية، وكرّر على كل عضلة اشتغلت عليها'],
 tip:'الإطالة تكون بدون ألم وبدون ارتداد.'},
bench:{prop:()=>L2(16,90,84,90,6)+L2(22,92,22,111,4)+L2(78,92,78,111,4),
 a:{hd:[16,80],s:[27,83],h:[60,83],k:[80,86],f:[84,108],e:[28,68],w:[28,52],db:1},b:{hd:[16,80],s:[27,83],h:[60,83],k:[80,86],f:[84,108],e:[38,94],w:[30,72],db:1},
 steps:['استلقِ على البنش والدمبلين فوق صدرك','انزل بالدمبلين ببطء لين يصير الكوع تحت مستوى البنش شوي','ادفع لفوق لين تفرد الذراعين'],
 tip:'القدمين ثابتة على الأرض، ولا تقوّس ظهرك.'},
latpull:{prop:p=>L2(36,76,62,76,5)+L2(50,78,50,111,4)+C2(72,66,4)+L2(56,-6,56,p.w[1],1.5)+L2(40,p.w[1],74,p.w[1],4),
 a:{hd:[51,32],s:[50,43],h:[50,73],k:[72,73],f:[74,104],e:[54,26],w:[56,10]},b:{hd:[51,32],s:[50,43],h:[50,73],k:[72,73],f:[74,104],e:[42,52],w:[58,42]},
 steps:['اجلس وثبّت ركبك تحت المسند، وامسك البار أعرض من الكتفين','اسحب البار لأعلى صدرك وقرّب لوحي الكتف','ارجعه ببطء لفوق'],
 tip:'لا تسحب البار خلف الرقبة.'},
cablerow:{prop:p=>L2(22,94,50,94,5)+L2(36,96,36,111,4)+L2(82,84,84,104,4)+C2(112,80,4)+L2(112,80,p.w[0],p.w[1],1.5),
 a:{hd:[56,54],s:[52,64],h:[38,92],k:[60,80],f:[80,94],e:[64,72],w:[76,78]},b:{hd:[44,52],s:[42,62],h:[38,92],k:[60,80],f:[80,94],e:[30,74],w:[50,78]},
 steps:['اجلس وظهرك مستقيم والقدمين على المسند','اسحب المقبض لبطنك وقرّب لوحي الكتف','ارجع ببطء والذراعين ممدودة'],
 tip:'لا تتأرجح بجسمك للخلف.'},
shoulderpress:{prop:()=>L2(38,82,62,82,5)+L2(50,84,50,111,4)+L2(38,82,36,44,5),
 a:Object.assign({},SEATP,{e:[58,60],w:[58,46],db:1}),b:Object.assign({},SEATP,{e:[56,32],w:[54,16],db:1}),
 steps:['اجلس وظهرك مسنود والدمبلين عند الكتفين','ادفعهم لفوق رأسك','انزل ببطء لمستوى الكتف'],
 tip:'شدّ بطنك ولا تقوّس ظهرك.'},
curl:{a:P({db:1}),b:P({e:[57,46],w:[70,38],db:1}),
 steps:['قف والدمبلين جنبك والكفوف لقدّام','اثنِ الكوع وارفع الدمبل لكتفك','انزل ببطء'],
 tip:'الكوع ثابت جنب جسمك، لا تتمرجح.'},
pushdown:{prop:cable(92,0),a:P({e:[58,47],w:[72,42]}),b:P({e:[58,47],w:[64,63]}),
 steps:['قف قدّام الكيبل وامسك المقبض والكوعين جنبك','ادفع لتحت لين تفرد ذراعيك','ارجع ببطء لزاوية 90'],
 tip:'الكوع ما يتحرك، الساعد بس.'},
legpress:{prop:p=>L2(16,56,34,98,5)+L2(34,98,56,98,5)+L2(40,100,40,111,4)+L2(p.f[0]-6,p.f[1]-11,p.f[0]+6,p.f[1]+11,5),
 a:{hd:[18,48],s:[24,60],h:[44,92],k:[52,68],f:[72,76],e:[34,76],w:[46,90]},b:{hd:[18,48],s:[24,60],h:[44,92],k:[64,79],f:[88,66],e:[34,76],w:[46,90]},
 steps:['اجلس وظهرك لاصق، والقدمين على المنصة بعرض الكتفين','انزل بالمنصة لين تصير الركبتين 90 درجة','ادفع بدون ما تقفل الركبة'],
 tip:'لا ترفع الورك عن الكرسي.'},
rdl:{a:P({db:1}),b:{hd:[81,51],s:[72,53],h:[44,62],k:[50,84],f:[52,108],e:[72,67],w:[72,81],db:1},
 steps:['قف والدمبلين قدّام فخذك والركبتين مثنية شوي','ارجع بالورك للخلف ونزّل الدمبلين قريب من رجليك','ارجع لفوق وشدّ الأرداف'],
 tip:'ظهرك مستقيم طول الحركة، وانزل لين تحس بشدّ خلف الفخذ.'}
};

const NAME={'سكوات بوزن الجسم':'squat','طعنات (لنجز) متبادلة':'lunge','جسر الأرداف':'bridge','سكوات على الحائط (ثبات)':'wallsit','رفع السمانة':'calf',
'ضغط (على الركب للمبتدئ)':'pushup','ديبس على كرسي':'dips','بلانك مع لمس الكتف':'shouldertap','سوبرمان على البطن':'superman','ضغط مائل على الكنبة':'incline',
'بلانك':'plank','كرنش دراجة':'bicycle','ماونتن كلايمر':'mountain','رفع الرجلين مستلقي':'legraise','جمبنج جاك':'jack','رفع الركب عالياً':'highknees',
'سكوات مع قفزة خفيفة':'jumpsquat','ملاكمة في الهواء':'boxing','سكوات بالدمبل أو البار':'squatdb','ليغ برس':'legpress','رومانيان ديدلفت بالدمبل':'rdl',
'طعنات بالدمبل':'lungedb','رفع السمانة بالجهاز':'calf','بنش برس بالدمبل':'bench','سحب أمامي (لات بول داون)':'latpull','تجديف بالكابل':'cablerow',
'ضغط أكتاف بالدمبل':'shoulderpress','بايسبس بالدمبل':'curl','ترايسبس بالكابل':'pushdown','رفع الرجلين معلّق':'hanging','كرنش بالكابل':'cablecrunch',
'سير كهربائي مائل':'treadmill','دراجة ثابتة':'bike','أوربتراك':'elliptical','مشي خفيف':'walk','مشي سريع':'walk','إطالة للجسم كامل':'stretch'};
const KEYS=[['على الحائط','wallsit'],['قفز','jumpsquat'],['سكوات بالدمبل','squatdb'],['سكوات','squat'],['قرفص','squat'],['طعنات بالدمبل','lungedb'],['طعن','lunge'],['لنج','lunge'],
['جسر','bridge'],['سمان','calf'],['ديبس','dips'],['لمس الكتف','shouldertap'],['بلانك','plank'],['سوبرمان','superman'],['كرنش بالكابل','cablecrunch'],['كرنش','bicycle'],
['ماونتن','mountain'],['متسلق','mountain'],['معلّق','hanging'],['رفع الرجل','legraise'],['جمبنج','jack'],['ركب','highknees'],['ملاكم','boxing'],['أكتاف','shoulderpress'],
['مائل','incline'],['ضغط','pushup'],['بنش','bench'],['صدر','bench'],['سحب','latpull'],['عقلة','latpull'],['تجديف','cablerow'],['بايسبس','curl'],['ترايسبس','pushdown'],
['ليغ','legpress'],['ديدلفت','rdl'],['دراج','bike'],['سير','treadmill'],['جري','treadmill'],['أوربتراك','elliptical'],['مشي','walk'],['إطالة','stretch'],['تمدد','stretch']];

function exId(name){name=String(name||'').replace(/^ختام كارديو:\s*/,'').trim();if(NAME[name])return NAME[name];for(const [k,v] of KEYS)if(name.includes(k))return v;return null}
const HAIR='#5A3A22';
function hair(p,g){if(!g)return'';const[x,y]=p.hd;if(p.front){const cap=`<path d="M${x-8} ${y} A8 8 0 0 1 ${x+8} ${y} Q${x} ${y-4} ${x-8} ${y} Z" fill="${HAIR}"/>`;
return g==='f'?cap+`<path d="M${x-8} ${y-1} Q${x-11} ${y+9} ${x-6} ${y+13}" stroke="${HAIR}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M${x+8} ${y-1} Q${x+11} ${y+9} ${x+6} ${y+13}" stroke="${HAIR}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:cap}
const cap=`<path d="M${x-7.8} ${y+1} A7.8 7.8 0 0 1 ${x+7.8} ${y-1} Q${x+1} ${y-3} ${x-7.8} ${y+1} Z" fill="${HAIR}"/>`;
return g==='f'?`<ellipse cx="${x-9}" cy="${y+3}" rx="4" ry="6.5" fill="${HAIR}"/>`+cap:cap}
function fig(p,g){const L=(a,b,c,w)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const K=p.k2||p.k,F=p.f2||p.f,E=p.e2||p.e,W=p.w2||p.w,fc=p.front?'var(--fig)':'var(--far)',nc='var(--fig)';
const toe=(f,t,side)=>t||[f[0]+(p.front?side*6:8),f[1]];
const db=w=>`<rect x="${w[0]-7}" y="${w[1]-3}" width="14" height="6" rx="2.5" fill="var(--acc)"/>`;
const gg=g;let out=L(p.h,K,fc,6)+L(K,F,fc,6)+L(F,toe(F,p.t2,1),fc,5)+L(p.s,E,fc,5)+L(E,W,fc,5)+(p.db?db(W):'');
out+=L(p.s,p.h,nc,8)+L(p.h,p.k,nc,6)+L(p.k,p.f,nc,6)+L(p.f,toe(p.f,p.t,-1),nc,5)+L(p.s,p.e,nc,5)+L(p.e,p.w,nc,5)+(p.db?db(p.w):'');
return out+`<circle cx="${p.hd[0]}" cy="${p.hd[1]}" r="7.5" fill="${nc}"/>`+hair(p,gg)}
function figSVG(id,frame,label,g){const x=EX[id];if(!x)return'';const p=x[frame]||x.b;
return`<svg viewBox="0 -8 120 124" role="img" aria-label="${label||''}">${L2(4,113,116,113,2)}${x.prop?x.prop(p):''}${fig(p,g)}</svg>`}
const JK=['hd','s','h','k','f','k2','f2','e','w','e2','w2','t','t2'];
function full(p){const q=Object.assign({},p);q.k2=q.k2||q.k;q.f2=q.f2||q.f;q.e2=q.e2||q.e;q.w2=q.w2||q.w;
q.t=q.t||[q.f[0]+(q.front?-6:8),q.f[1]];q.t2=q.t2||[q.f2[0]+(q.front?6:8),q.f2[1]];return q}
function clip(host,id,g){const x=EX[id];if(!x||!host){if(host)host.innerHTML='';return{stop(){},toggle(){return false}}}
const A=full(x.a),B=full(x.b);let raf=0,t0=0;
const draw=t=>{const p={db:A.db,front:A.front};for(const k of JK)p[k]=[Math.round((A[k][0]+(B[k][0]-A[k][0])*t)*10)/10,Math.round((A[k][1]+(B[k][1]-A[k][1])*t)*10)/10];
host.innerHTML=`<svg viewBox="0 -8 120 124" role="img" aria-label="طريقة أداء التمرين">${L2(4,113,116,113,2)}${x.prop?x.prop(p):''}${fig(p,g)}</svg>`};
const loop=now=>{if(!t0)t0=now;const ph=((now-t0)%2600)/2600;draw(0.5-0.5*Math.cos(ph*2*Math.PI));raf=requestAnimationFrame(loop)};
let reduce=false;try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
if(reduce)draw(1);else raf=requestAnimationFrame(loop);
return{stop(){cancelAnimationFrame(raf);raf=0},toggle(){if(raf){cancelAnimationFrame(raf);raf=0;return false}t0=0;raf=requestAnimationFrame(loop);return true}}}
const NAME_EN={'سكوات بوزن الجسم':'Bodyweight squat','طعنات (لنجز) متبادلة':'Alternating lunges','جسر الأرداف':'Glute bridge','سكوات على الحائط (ثبات)':'Wall sit','رفع السمانة':'Calf raises',
'ضغط (على الركب للمبتدئ)':'Push-ups (knees for beginners)','ديبس على كرسي':'Chair dips','بلانك مع لمس الكتف':'Plank shoulder taps','سوبرمان على البطن':'Superman','ضغط مائل على الكنبة':'Incline push-ups',
'بلانك':'Plank','كرنش دراجة':'Bicycle crunch','ماونتن كلايمر':'Mountain climbers','رفع الرجلين مستلقي':'Lying leg raises','جمبنج جاك':'Jumping jacks','رفع الركب عالياً':'High knees',
'سكوات مع قفزة خفيفة':'Jump squats','ملاكمة في الهواء':'Shadow boxing','سكوات بالدمبل أو البار':'Dumbbell or barbell squat','ليغ برس':'Leg press','رومانيان ديدلفت بالدمبل':'Dumbbell Romanian deadlift',
'طعنات بالدمبل':'Dumbbell lunges','رفع السمانة بالجهاز':'Machine calf raises','بنش برس بالدمبل':'Dumbbell bench press','سحب أمامي (لات بول داون)':'Lat pulldown','تجديف بالكابل':'Seated cable row',
'ضغط أكتاف بالدمبل':'Dumbbell shoulder press','بايسبس بالدمبل':'Dumbbell biceps curl','ترايسبس بالكابل':'Cable triceps pushdown','رفع الرجلين معلّق':'Hanging leg raises','كرنش بالكابل':'Cable crunch',
'سير كهربائي مائل':'Incline treadmill walk','دراجة ثابتة':'Stationary bike','أوربتراك':'Elliptical','مشي خفيف':'Easy walk','مشي سريع':'Brisk walk','إطالة للجسم كامل':'Full-body stretch'};
const EN={
squat:[['Stand with feet shoulder-width apart, toes forward or slightly out','Sit back as if onto a chair: hips back, knees bend','Lower until thighs are about parallel, then push through your heels'],'Keep your back straight and knees in line with your toes.'],
squatdb:[['Hold dumbbells at your sides (or a bar on your upper back)','Hips back and bend your knees until thighs are parallel','Drive through your heels to stand'],'Start light until the movement feels solid.'],
lunge:[['Stand tall, hands on hips','Take a big step forward and lower until both knees are near 90°','Push back with the front leg and switch sides'],'Front knee stays over the ankle, torso upright.'],
lungedb:[['Hold a dumbbell in each hand at your sides','Step forward and lower until the back knee nears the floor','Push back and switch legs'],'Let the dumbbells hang still, no swinging.'],
bridge:[['Lie on your back, knees bent, feet flat','Squeeze your glutes and lift your hips into a straight line','Hold a second at the top, then lower slowly'],'Push through your heels and don’t over-arch your lower back.'],
wallsit:[['Lean your back on a wall, feet a step forward','Slide down until thighs are parallel and knees at 90°','Hold and breathe normally'],'Whole back on the wall, knees over ankles.'],
calf:[['Stand tall; touch a wall for balance if needed','Rise onto your toes as high as you can','Lower slowly until your heels touch down'],'Move slowly and with control, no bouncing.'],
pushup:[['Hands slightly wider than shoulders, knees down (or on toes if you can)','Keep a straight line from head to knees','Lower your chest near the floor, then push back up'],'Don’t let your hips sag or pike; brace your core.'],
incline:[['Put your hands on the edge of a sturdy sofa or table','Walk your feet back until your body is straight and angled','Lower your chest to the edge, then push back up'],'The higher the surface, the easier it gets.'],
dips:[['Sit on the edge of a sturdy chair, hands beside you','Slide your hips off the front, legs ahead','Bend your elbows back to 90°, then press up'],'Use a chair that won’t move and keep your back close to it.'],
plank:[['Forearms on the floor, elbows under shoulders','Extend your legs and lift onto your toes','Hold a straight line and brace your core'],'Hips level, not too high or low. Keep breathing.'],
shouldertap:[['Start in a high plank, hands under shoulders','Lift one hand and tap the opposite shoulder','Return and switch, keeping your hips still'],'Widen your feet for more stability.'],
superman:[['Lie face down, arms reaching forward','Lift arms, chest and legs off the floor together','Hold two seconds, then lower slowly'],'Look at the floor to keep your neck relaxed.'],
bicycle:[['Lie on your back, hands lightly behind your head','Lift your shoulders and bring a knee toward the opposite elbow','Switch sides in a pedaling motion'],'Don’t pull your neck; move from your abs.'],
mountain:[['Start in a high plank, hands under shoulders','Drive one knee toward your chest, then back','Alternate legs at a pace you can control'],'Keep your hips level with your shoulders.'],
legraise:[['Lie on your back, arms by your sides','Lift straight legs until vertical','Lower slowly without touching the floor'],'If your lower back strains, bend your knees slightly.'],
hanging:[['Hang from a bar, hands shoulder-width apart','Raise your legs to parallel, or lift your knees','Lower with control, no swinging'],'Beginners: do knee raises instead of straight legs.'],
cablecrunch:[['Kneel facing the cable, rope beside your head','Curl your torso down, elbows toward knees','Return slowly'],'Move from your abs, not your arms.'],
jack:[['Stand with feet together, arms at your sides','Jump your feet out and raise your arms overhead','Jump back to the start'],'Land softly on the balls of your feet.'],
highknees:[['Stand tall','Drive one knee to hip height with the opposite arm','Switch quickly, like running in place'],'Brace your core and keep your back straight.'],
jumpsquat:[['Lower into a squat','Jump up explosively','Land softly and sink back into the squat'],'Knees complaining? Do regular squats instead.'],
boxing:[['Stagger your feet, hands up by your face','Punch forward and extend the arm','Bring it back to guard and switch'],'Rotate with the punch and don’t lock the elbow.'],
walk:[['Walk at a comfortable, steady pace','Swing your arms naturally','Speed up until you breathe faster but can still talk'],'Comfortable shoes and some water.'],
treadmill:[['Set a comfortable speed and a 3–6% incline','Walk without holding the handrails','Raise the incline gradually as it gets easy'],'Start and finish with 2 easy minutes.'],
bike:[['Set the seat so your knee stays slightly bent at the bottom','Pedal at a steady rhythm, back straight','Increase the resistance gradually'],'Don’t lock your knee at the bottom.'],
elliptical:[['Step onto the pedals and hold the handles','Move arms and legs together at a steady rhythm','Add resistance when it feels easy'],'Stand tall and don’t lean on the handles.'],
stretch:[['Stand tall and take a deep breath','Reach your arms up and lengthen your body','Hold 15–20 seconds; repeat for each muscle you worked'],'Stretch without pain or bouncing.'],
bench:[['Lie on the bench, dumbbells above your chest','Lower slowly until your elbows are just below the bench','Press up until your arms are straight'],'Feet planted; don’t arch your back.'],
latpull:[['Sit with knees under the pad, grip wider than shoulders','Pull the bar to your upper chest and squeeze your shoulder blades','Return slowly'],'Never pull the bar behind your neck.'],
cablerow:[['Sit tall with feet on the platform','Pull the handle to your stomach and squeeze your shoulder blades','Return slowly with arms straight'],'Don’t rock your body back.'],
shoulderpress:[['Sit with your back supported, dumbbells at shoulders','Press them overhead','Lower slowly to shoulder level'],'Brace your core and don’t arch your back.'],
curl:[['Stand with dumbbells at your sides, palms forward','Bend the elbow and lift to your shoulder','Lower slowly'],'Elbows stay by your sides, no swinging.'],
pushdown:[['Stand at the cable, elbows by your sides','Push down until your arms are straight','Return slowly to 90°'],'Elbows stay still; only the forearms move.'],
legpress:[['Sit with your back flat, feet shoulder-width on the platform','Lower until your knees reach 90°','Press without locking your knees'],'Keep your hips on the seat.'],
rdl:[['Stand with dumbbells in front of your thighs, knees soft','Push your hips back, sliding the weights down your legs','Stand up and squeeze your glutes'],'Flat back throughout; stop when you feel a hamstring stretch.']};
for(const k in EN)if(EX[k])EX[k].en={steps:EN[k][0],tip:EN[k][1]};
window.EXLIB={EX,NAME,NAME_EN,exId,figSVG,clip};
})();
