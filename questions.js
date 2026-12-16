/* ============================================================
   Quizz for shrouk — question bank
   Built from "Microprocessors bank test-1.pdf" (51 items, no key in
   the file). Answers and explanations derived from standard 8086
   material; the open-ended ones carry a model answer, not an
   official one. Regenerate with gen_questions.py, do not hand-edit.
   ============================================================ */
window.QUIZ_DATA = {
 "title": "ميكروبروسيسور",
 "sets": [
  {
   "id": "mcq",
   "name": "اختيار من متعدد",
   "sub": "١٨ سؤال"
  },
  {
   "id": "tf",
   "name": "صح / غلط",
   "sub": "١٦ جملة"
  },
  {
   "id": "open",
   "name": "شرح ومقارنة",
   "sub": "١٦ سؤال"
  }
 ],
 "questions": [
  {
   "id": "m1",
   "set": "mcq",
   "type": "mcq",
   "n": 1,
   "q": "A CPU with 20 address lines can address how many byte locations?",
   "opts": [
    "64 KB",
    "128 KB",
    "1 MB",
    "16 MB"
   ],
   "a": 2,
   "why": "عشرين خط عنوان معناها ٢^٢٠ = ١٠٤٨٥٧٦ موقع = ١ ميجابايت بالظبط."
  },
  {
   "id": "m2",
   "set": "mcq",
   "type": "mcq",
   "n": 2,
   "q": "For CS=2222H and IP=0016H, the physical address is:",
   "opts": [
    "22236H",
    "22220H",
    "2222H",
    "22360H"
   ],
   "a": 0,
   "why": "العنوان الفيزيائي = CS×16 + IP = 22220H + 0016H = 22236H."
  },
  {
   "id": "m3",
   "set": "mcq",
   "type": "mcq",
   "n": 3,
   "q": "The largest 8086 segment has a size of:",
   "opts": [
    "1 MB",
    "16 KB",
    "64 KB",
    "4 KB"
   ],
   "a": 2,
   "why": "الإزاحة ١٦ بت، فأكبر مسافة جوه المقطع ٢^١٦ = ٦٤ كيلوبايت."
  },
  {
   "id": "m4",
   "set": "mcq",
   "type": "mcq",
   "n": 4,
   "q": "An instruction fetch uses which default pair?",
   "opts": [
    "DS:SI",
    "SS:SP",
    "CS:IP",
    "ES:DI"
   ],
   "a": 2,
   "why": "جلب التعليمات دايمًا من CS:IP؛ CS بيحدد المقطع و IP بيحدد التعليمة الجاية."
  },
  {
   "id": "m5",
   "set": "mcq",
   "type": "mcq",
   "n": 5,
   "q": "An 8086 stack memory reference using SP defaults to:",
   "opts": [
    "CS",
    "DS",
    "SS",
    "ES"
   ],
   "a": 2,
   "why": "أي وصول للمكدس عن طريق SP أو BP بيستخدم SS افتراضيًا."
  },
  {
   "id": "m6",
   "set": "mcq",
   "type": "mcq",
   "n": 6,
   "q": "The 8086 has an external data bus width of:",
   "opts": [
    "8 bits",
    "16 bits",
    "20 bits",
    "32 bits"
   ],
   "a": 1,
   "why": "ناقل البيانات الخارجي ١٦ بت؛ ٢٠ بت دي خطوط العناوين."
  },
  {
   "id": "m7",
   "set": "mcq",
   "type": "mcq",
   "n": 7,
   "q": "What is the purpose of the 6-byte instruction queue?",
   "opts": [
    "Increase address bits",
    "Overlap fetch and execution",
    "Store data permanently",
    "Replace ALU"
   ],
   "a": 1,
   "why": "الطابور بيخلي BIU يجيب التعليمات الجاية بينما EU بتنفذ الحالية، فبيتداخل الجلب مع التنفيذ."
  },
  {
   "id": "m8",
   "set": "mcq",
   "type": "mcq",
   "n": 8,
   "q": "Which unit decodes and executes 8086 instructions?",
   "opts": [
    "BIU",
    "EU",
    "ROM",
    "I/O unit"
   ],
   "a": 1,
   "why": "EU (Execution Unit) هي اللي بتفك التعليمة وتنفذها؛ BIU بتجيب وبتجهز العناوين بس."
  },
  {
   "id": "m9",
   "set": "mcq",
   "type": "mcq",
   "n": 9,
   "q": "Which register is made from AH and AL?",
   "opts": [
    "BX",
    "AX",
    "DX",
    "CX"
   ],
   "a": 1,
   "why": "AX = AH (الجزء العالي) + AL (الجزء الواطي)."
  },
  {
   "id": "m10",
   "set": "mcq",
   "type": "mcq",
   "n": 10,
   "q": "The low-order byte of BX is:",
   "opts": [
    "BH",
    "BL",
    "CH",
    "DL"
   ],
   "a": 1,
   "why": "BL هو البايت الواطي في BX، و BH هو العالي."
  },
  {
   "id": "m11",
   "set": "mcq",
   "type": "mcq",
   "n": 11,
   "q": "Which register is the counter used by LOOP?",
   "opts": [
    "AX",
    "BX",
    "CX",
    "DX"
   ],
   "a": 2,
   "why": "LOOP بيستخدم CX كعدّاد، بينقصه كل لفة ويقفز لو مش صفر."
  },
  {
   "id": "m12",
   "set": "mcq",
   "type": "mcq",
   "n": 12,
   "q": "LOOP START initially does what to CX?",
   "opts": [
    "Adds 1",
    "Subtracts 1",
    "Clears it",
    "Copies IP"
   ],
   "a": 1,
   "why": "LOOP بينفذ DEC CX الأول وبعدين يقفز لو CX ≠ 0."
  },
  {
   "id": "m13",
   "set": "mcq",
   "type": "mcq",
   "n": 13,
   "q": "Which registers automatically change on PUSH/POP?",
   "opts": [
    "AX",
    "IP",
    "SP",
    "SI"
   ],
   "a": 2,
   "why": "PUSH بينقص SP و POP بيزيده؛ هما اللي بيتغيروا أوتوماتيك مع المكدس."
  },
  {
   "id": "m14",
   "set": "mcq",
   "type": "mcq",
   "n": 14,
   "q": "During string operations the source and destination pairs are:",
   "opts": [
    "DS:SI and ES:DI",
    "CS:IP and SS:SP",
    "DS:BX and CS:IP",
    "SS:BP and DS:SI"
   ],
   "a": 0,
   "why": "المصدر DS:SI والهدف ES:DI، ودي القاعدة الثابتة في تعليمات النصوص."
  },
  {
   "id": "m15",
   "set": "mcq",
   "type": "mcq",
   "n": 15,
   "q": "A zero result sets which flag?",
   "opts": [
    "CF",
    "ZF",
    "DF",
    "IF"
   ],
   "a": 1,
   "why": "ZF (Zero Flag) بيبقى ١ لما نتيجة العملية تساوي صفر."
  },
  {
   "id": "m16",
   "set": "mcq",
   "type": "mcq",
   "n": 16,
   "q": "A negative signed-result indication uses:",
   "opts": [
    "PF",
    "SF",
    "ZF",
    "TF"
   ],
   "a": 1,
   "why": "SF (Sign Flag) بياخد بت الإشارة، فبيبقى ١ لو النتيجة سالبة في الحساب الموقّع."
  },
  {
   "id": "m17",
   "set": "mcq",
   "type": "mcq",
   "n": 17,
   "q": "Which addressing mode does MOV BX,DX use?",
   "opts": [
    "Immediate",
    "Register",
    "Direct",
    "Register indirect"
   ],
   "a": 1,
   "why": "الطرفين مسجلين، يبقى النمط Register addressing."
  },
  {
   "id": "m18",
   "set": "mcq",
   "type": "mcq",
   "n": 18,
   "q": "Why is MOV CL,AX invalid?",
   "opts": [
    "Register size mismatch",
    "Wrong clock",
    "Invalid memory map",
    "No segment"
   ],
   "a": 0,
   "why": "CL بايت واحد و AX كلمتين؛ المعالج بيرفض نقل بأحجام مختلفة."
  },
  {
   "id": "t19",
   "set": "tf",
   "type": "tf",
   "n": 19,
   "q": "An 8086 can directly address up to 1 MB of memory.",
   "a": 1,
   "why": "٢٠ خط عنوان = ٢^٢٠ بايت = ١ ميجابايت.",
   "note": "٢٠ خط عنوان = ٢^٢٠ بايت = ١ ميجابايت."
  },
  {
   "id": "t20",
   "set": "tf",
   "type": "tf",
   "n": 20,
   "q": "Physical addresses in 8086 are always identical to 16-bit logical offsets.",
   "a": 0,
   "why": "العنوان الفيزيائي ٢٠ بت وبيتكوّن من (المقطع × ١٦ + الإزاحة)، فهو مش الإزاحة نفسها إلا لو المقطع صفر.",
   "note": "الإزاحة ١٦ بت بس، والعنوان الفيزيائي ٢٠ بت."
  },
  {
   "id": "t21",
   "set": "tf",
   "type": "tf",
   "n": 21,
   "q": "The 8086 offset has a maximum of FFFFH.",
   "a": 1,
   "why": "الإزاحة ١٦ بت، فأقصى قيمة FFFFH.",
   "note": "الإزاحة ١٦ بت، فأقصى قيمة FFFFH."
  },
  {
   "id": "t22",
   "set": "tf",
   "type": "tf",
   "n": 22,
   "q": "The segment register is shifted left four bits before adding an offset.",
   "a": 1,
   "why": "الإزاحة لليسار ٤ بت = ضرب في ١٦، وده اللي بيحوّل المقطع لعنوان أساس ٢٠ بت.",
   "note": "الإزاحة لليسار ٤ بت = ضرب في ١٦، وده اللي بيحوّل المقطع لعنوان أساس ٢٠ بت."
  },
  {
   "id": "t23",
   "set": "tf",
   "type": "tf",
   "n": 23,
   "q": "CS:IP designates the next instruction address.",
   "a": 1,
   "why": "CS مقطع الكود و IP إزاحة التعليمة الجاية.",
   "note": "CS مقطع الكود و IP إزاحة التعليمة الجاية."
  },
  {
   "id": "t24",
   "set": "tf",
   "type": "tf",
   "n": 24,
   "q": "The instruction queue of the 8086 contains at most 16 bytes.",
   "a": 0,
   "why": "طابور التعليمات في 8086 بيشيل ٦ بايت بس.",
   "note": "ستة بايت، مش ١٦."
  },
  {
   "id": "t25",
   "set": "tf",
   "type": "tf",
   "n": 25,
   "q": "The BIU and EU can work separately in the 8086.",
   "a": 1,
   "why": "BIU بتجيب و EU بتنفذ في نفس الوقت، وده اللي بيعمل الـpipelining.",
   "note": "BIU بتجيب و EU بتنفذ في نفس الوقت، وده اللي بيعمل الـpipelining."
  },
  {
   "id": "t26",
   "set": "tf",
   "type": "tf",
   "n": 26,
   "q": "AX can be accessed as two independent 8-bit halves.",
   "a": 1,
   "why": "AH و AL، وكل واحد بيتعامل معاه كمسجل ٨ بت لوحده.",
   "note": "AH و AL، وكل واحد بيتعامل معاه كمسجل ٨ بت لوحده."
  },
  {
   "id": "t27",
   "set": "tf",
   "type": "tf",
   "n": 27,
   "q": "BL contains the high-order byte of BX.",
   "a": 0,
   "why": "BL هو البايت الواطي في BX، والعالي هو BH.",
   "note": "الترتيب: BH عالي و BL واطي."
  },
  {
   "id": "t28",
   "set": "tf",
   "type": "tf",
   "n": 28,
   "q": "LOOP START modifies the flags when decrementing CX.",
   "a": 0,
   "why": "LOOP بينقص CX لكنه مش بيغيّر أي فلاج؛ عشان كده مش بتقدر تختبر ZF بعده.",
   "note": "تعليمة LOOP مالهاش تأثير على الفلاجز."
  },
  {
   "id": "t29",
   "set": "tf",
   "type": "tf",
   "n": 29,
   "q": "SP is automatically updated by PUSH or POP.",
   "a": 1,
   "why": "PUSH بينقص SP بمقدار ٢ و POP بيزيده بمقدار ٢.",
   "note": "PUSH بينقص SP بمقدار ٢ و POP بيزيده بمقدار ٢."
  },
  {
   "id": "t30",
   "set": "tf",
   "type": "tf",
   "n": 30,
   "q": "DS:DI is the standard destination string pair in the slides.",
   "a": 0,
   "why": "الهدف القياسي في تعليمات النصوص هو ES:DI؛ DS:SI هو المصدر.",
   "note": "المصدر DS:SI والهدف ES:DI."
  },
  {
   "id": "t31",
   "set": "tf",
   "type": "tf",
   "n": 31,
   "q": "Register addressing requires a memory read for each operand.",
   "a": 0,
   "why": "Register addressing بيشتغل على المسجلات بس، ومفيش أي وصول للذاكرة.",
   "note": "الطرفين جوه المعالج."
  },
  {
   "id": "t32",
   "set": "tf",
   "type": "tf",
   "n": 32,
   "q": "MOV CL,AX is a valid register addressing instruction.",
   "a": 0,
   "why": "مش صحيحة لأن الأحجام مختلفة: CL بايت و AX كلمتين، والـMOV لازم طرفين بنفس الحجم.",
   "note": "عدم تطابق الحجم."
  },
  {
   "id": "t33",
   "set": "tf",
   "type": "tf",
   "n": 33,
   "q": "Immediate addressing supplies a constant as its source operand.",
   "a": 1,
   "why": "الثابت بيبقى جزء من التعليمة نفسها، زي MOV AX,1234H.",
   "note": "الثابت بيبقى جزء من التعليمة نفسها، زي MOV AX,1234H."
  },
  {
   "id": "t34",
   "set": "tf",
   "type": "tf",
   "n": 34,
   "q": "MOV DL,[2400] and MOV DL,2400 have identical meanings.",
   "a": 0,
   "why": "MOV DL,[2400] بيقرا محتوى الذاكرة عند العنوان ٢٤٠٠، لكن MOV DL,2400 بيحط القيمة ٢٤٠٠ نفسها في DL.",
   "note": "الأقواس بتفرق بين الذاكرة والثابت."
  },
  {
   "id": "o35",
   "set": "open",
   "type": "open",
   "n": 35,
   "q": "Explain why a microcontroller is a better match for a space- and power-constrained controller.",
   "ans": "الميكروكنترولر بيحط المعالج والذاكرة (RAM و ROM) والـI/O والمؤقتات على شريحة واحدة، فعدد الأجزاء والمساحة على البورد واستهلاك القدرة بيقلوا، والمسارات بين الأجزاء بتبقى قصيرة فأقل عرضة للتشويش وأسرع. وبما إن التطبيق وظيفته ثابتة، مش محتاج قابلية التوسع اللي بتيجي من معالج منفصل مع رقاقات خارجية."
  },
  {
   "id": "o36",
   "set": "open",
   "type": "open",
   "n": 36,
   "q": "Compare the memory paths in Von Neumann and Harvard architectures.",
   "ans": "فون نيومان: مسار واحد مشترك للتعليمات والبيانات، فمش ممكن جلب تعليمة وبيانات في نفس اللحظة وده بيحد من السرعة، لكن التصميم أبسط والذاكرة مرنة. هارفارد: ذاكرتين ومسارين منفصلين، فالجلب بيحصل بالتوازي والتنفيذ أسرع في الأنظمة اللي بتشتغل في الوقت الحقيقي، بس التكلفة والتعقيد أعلى."
  },
  {
   "id": "o37",
   "set": "open",
   "type": "open",
   "n": 37,
   "q": "Trace the distinct roles of the address, data and control buses.",
   "ans": "ناقل العنوان بيحدد المكان اللي بنوصله (اتجاه واحد من المعالج)، وعرضه بيحدد أكبر ذاكرة ممكن عنونتها. ناقل البيانات بينقل المحتوى نفسه في الاتجاهين، وعرضه بيحدد حجم النقل في المرة. ناقل التحكم بيقول العملية إيه وامتى: قراءة أو كتابة، ذاكرة أو I/O، وتزامن ومقاطعات وإشارات زي READY."
  },
  {
   "id": "o38",
   "set": "open",
   "type": "open",
   "n": 38,
   "q": "Explain what segmentation means in 8086 memory organization.",
   "ans": "الذاكرة متقسمة لمقاطع كل واحد ٦٤ كيلوبايت كحد أقصى، وكل مقطع بيبدأ عند عنوان أساس من مضاعفات ١٦ (paragraph). العنوان الفيزيائي بيتحسب: المقطع × ١٦ + الإزاحة. الفايدة إن البرامج والبيانات تتحرك في الذاكرة من غير إعادة كتابة، وإننا نوصل لـ١ ميجابايت بمسجلات ١٦ بت، والمقاطع ممكن تتداخل."
  },
  {
   "id": "o39",
   "set": "open",
   "type": "open",
   "n": 39,
   "q": "Name the four 8086 segments and explain their typical purposes.",
   "ans": "CS لمقطع الكود وبيشاور مع IP على التعليمة الجاية. DS لمقطع البيانات والمتغيرات (مع SI أو DI أو BX). SS لمقطع المكدس (SP و BP) وبيستخدم في النداءات والعناوين المرجعة. ES مقطع إضافي للبيانات، وغالبًا هدف تعليمات النصوص مع DI."
  },
  {
   "id": "o40",
   "set": "open",
   "type": "open",
   "n": 40,
   "q": "Explain how IP changes following a sequential instruction fetch.",
   "ans": "بعد ما التعليمة تتجلب، IP بيتزود أوتوماتيك بمقدار طولها، فيبقى بيشاور على التعليمة اللي بعدها. في القفز والنداء والرجوع بيتحمّل IP بقيمة جديدة. المبرمج مش بيعدل IP مباشرة، التعديل بيحصل من تعليمات JMP و CALL و RET."
  },
  {
   "id": "o41",
   "set": "open",
   "type": "open",
   "n": 41,
   "q": "Explain why instruction prefetch can improve throughput.",
   "ans": "الـBIU بتجيب التعليمات مقدّمًا وتخزنها في طابور ٦ بايت، بينما الـEU بتنفذ التعليمة الحالية. فوقت الجلب بيتغطى جزئيًا أو كليًا بوقت التنفيذ، فالـEU مش بتقعد مستنية الذاكرة وعدد التعليمات المنفذة في نفس الوقت بيزيد."
  },
  {
   "id": "o42",
   "set": "open",
   "type": "open",
   "n": 42,
   "q": "Contrast the tasks of the BIU and EU.",
   "ans": "BIU مسؤولة عن توليد العناوين الفيزيائية وجلب التعليمات وقراءة وكتابة البيانات وإدارة طابور التعليمات. EU مسؤولة عن فك التعليمة وتنفيذها وعمليات الـALU وتحديث المسجلات والفلاجز. الاتنين بيشتغلوا بالتوازي وبيتواصلوا عن طريق طابور التعليمات."
  },
  {
   "id": "o43",
   "set": "open",
   "type": "open",
   "n": 43,
   "q": "Describe AX high/low bytes and its cited uses.",
   "ans": "AX عرضه ١٦ بت ومقسم AH (البايت العالي) و AL (الواطي)، وكل واحد بيتعامل معاه كمسجل ٨ بت مستقل. بيستخدم في العمليات الحسابية والمنطقية، وفي الضرب والقسمة (AX مع DX)، وفي تعليمات الإدخال والإخراج، وفي استدعاءات المقاطعات اللي فيها AH رقم الخدمة و AL أو غيره باراميترات."
  },
  {
   "id": "o44",
   "set": "open",
   "type": "open",
   "n": 44,
   "q": "What makes BX useful for memory addressing?",
   "ans": "BX من مسجلات الأساس اللي ينفع تتحط جوه الأقواس، والوصول بيها بيستخدم DS افتراضيًا، زي MOV AL,[BX] أو [BX+SI+disp]. فبتقدر تعمل وصول غير مباشر للجداول والهياكل من غير ما تغير التعليمة، وكمان BX بيتقسم BH و BL فبيشتغل ٨ بت أو ١٦ بت."
  },
  {
   "id": "o45",
   "set": "open",
   "type": "open",
   "n": 45,
   "q": "Compare a microprocessor-based system and a microcontroller in terms of their internal components and system architecture.",
   "ans": "نظام المعالج مبني على شرائح متعددة: CPU لوحده مع RAM و ROM و I/O ومؤقتات على البورد، فبيسمح بذاكرة أكبر وأداء أعلى وتوسع، بس مساحة وقدرة وتكلفة أعلى. الميكروكنترولر شريحة واحدة فيها كل المكونات دي، موجه لوظيفة محددة، أصغر وأرخص وأقل قدرة، بس ذاكرته محدودة والتوسع فيه أقل."
  },
  {
   "id": "o46",
   "set": "open",
   "type": "open",
   "n": 46,
   "q": "Compare Von Neumann and Harvard architectures in terms of program memory, data memory, and data transfer paths.",
   "ans": "فون نيومان: ذاكرة واحدة للبرنامج والبيانات ومسار نقل واحد، فالجلب والتنفيذ بيتشاركوا نفس المسار. هارفارد: ذاكرة برنامج وذاكرة بيانات منفصلتين ومسارين مستقلين، فبيجلب التعليمة والبيانات في نفس الوقت وده أسرع في التطبيقات المدمجة، بس أغلى وأعقد."
  },
  {
   "id": "o47",
   "set": "open",
   "type": "open",
   "n": 47,
   "q": "Compare the address, data and control buses in terms of information carried.",
   "ans": "ناقل العنوان بيحمل مكان الوصول (رقم الموقع) واتجاهه من المعالج للخارج. ناقل البيانات بيحمل المحتوى نفسه في الاتجاهين. ناقل التحكم بيحمل نوع العملية وتوقيتها وإشارات التزامن والمقاطعات. عرض ناقل العنوان بيحدد حجم الذاكرة، وعرض ناقل البيانات بيحدد حجم النقل في المرة."
  },
  {
   "id": "o48",
   "set": "open",
   "type": "open",
   "n": 48,
   "q": "Compare ALU and Control Unit responsibilities in an instruction execution.",
   "ans": "الـALU بتنفذ العمليات الحسابية والمنطقية على البيانات وبتحدد الفلاجز الناتجة. وحدة التحكم بتفك التعليمة وتولّد إشارات التحكم اللي بتوجه باقي الوحدات: قراءة وكتابة وتحديث المسجلات والترتيب الزمني. يعني الـALU بتعمل العملية، ووحدة التحكم بتقول إمتى وإزاي."
  },
  {
   "id": "o49",
   "set": "open",
   "type": "open",
   "n": 49,
   "q": "Compare CISC and RISC according to instruction complexity and program size/execution approach.",
   "ans": "CISC فيه تعليمات كتير ومعقدة وأحجام مختلفة، فالبرنامج بيبقى أقصر، لكن زمن تنفيذ التعليمة بيختلف وممكن تحتاج microcode. RISC فيه تعليمات قليلة بسيطة وحجم ثابت، فالبرنامج أطول، لكن كل تعليمة بتتنفذ في دورة تقريبًا والـpipelining أسهل وأسرع."
  },
  {
   "id": "o50",
   "set": "open",
   "type": "open",
   "n": 50,
   "q": "Explain the functions of the address bus, data bus, and control bus in a microprocessor-based system.",
   "ans": "ناقل العنوان بيختار الموقع اللي المعالج عايزه في الذاكرة أو الـI/O. ناقل البيانات بينقل المحتوى في الاتجاهين بين المعالج والطرف التاني. ناقل التحكم بينسق العملية ونوعها وتوقيتها. الاتنين مع بعض بيكوّنوا واجهة النظام اللي بتربط المعالج بالذاكرة والأطراف."
  }
 ]
};
