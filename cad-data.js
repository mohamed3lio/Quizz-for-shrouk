/* ============================================================
   Quizz for shrouk — مادة مختبر كاد
   الأسئلة من صور الرسومات اللي بعتها صاحب الموقع (مختبر CAD)،
   وتلات أنواع أسئلة:
     steps  أقل عدد أوامر من تاب Features لبناء الجزء + الأوامر بالترتيب
     cmd    صورة أمر / ميزة في سوليد وركس: بيعمل إيه وإمتى تستخدمه
     asm    تجميعة: تبدأ من أنهي جزء وليه
   قاعدة العدّ: الخطوة = أمر واحد في تاب Features. كل اللي بيترسم جوه
   السكتش (خطوط، دواير، Slots، Sketch Pattern، Sketch Fillet، أبعاد،
   علاقات) تابع للسكتش ومش بيتحسب لوحده.
   ============================================================ */
window.CAD_DATA = {
  title: 'مختبر كاد',
  sets: [
    { id: 'steps', name: 'أوامر الرسم (Features)', sub: '١٤ سؤال' },
    { id: 'cmd', name: 'أوامر سوليد وركس', sub: '١٢ سؤال' },
    { id: 'asm', name: 'التجميع (Assembly)', sub: 'سؤالين' },
    { id: 'tf', name: 'صح / غلط', sub: '٥ جمل' }
  ],
  questions: [
    /* ================= خطوات الرسم (أقل عدد أوامر Features) ================= */
    {
      id: "k1",
      set: "steps",
      type: "mcq",
      n: 1,
      img: "ratchet-wheel.jpg",
      q: "الرسمة دي لترس سقاطة (ratchet wheel) سمكه 0.25 بوصة وفتحته Ø0.25. إيه أقل عدد أوامر من تاب Features تبنيه بيهم؟",
      opts: ["أمر واحد: Extruded Boss/Base، والسنون والفتحة Ø0.25 مرسومين في نفس السكتش", "أمرين: Extruded Boss/Base ثم Extruded Cut للفتحة", "تلات أوامر: Extruded Boss/Base ثم Extruded Cut ثم Circular Pattern للسن", "أربع أوامر: Extruded Boss/Base ثم Hole ثم Circular Pattern ثم Fillet"],
      a: 0,
      why: "أمر واحد كفاية: Extruded Boss/Base، والسكتش فيه البروفايل الخارجي بالسنون + دايرة Ø0.25 للفتحة، والسمك 0.25 في نفس الأمر.\nإيه اللي يزوّد العدد: لو الفتحة اتعملت بعد كده بـ Extruded Cut يبقى ٢، ولو السن اتعمل واحد وبعدها Circular Pattern كأمر Features يبقى ٣. الـ Pattern اللي جوه السكتش مش أمر Features فمش بيتحسب.",
    },
    {
      id: "k2",
      set: "steps",
      type: "mcq",
      n: 2,
      img: "yoke.jpg",
      q: "ده الـ Yoke (شكل U) وسمكه 1.00 وفيه فتحتين. إيه أقل عدد أوامر Features لبناء الجزء ده؟",
      opts: ["أمر واحد: Extruded Boss/Base والفتحتين في نفس السكتش", "أمرين: Extruded Boss/Base ثم Hole للفتحتين", "تلات أوامر: Extruded Boss/Base ثم Extruded Cut ثم Fillet", "أمرين: Revolved Boss/Base ثم Extruded Cut"],
      a: 0,
      why: "أمر واحد: Extruded Boss/Base، والسكتش فيه شكل الـ U + دايرتين للفتحتين، والسمك 1.00 في الأمر نفسه.\nلو الفتحتين اتعملوا بعد كده بـ Hole Wizard (أمر واحد للاتنين) يبقى ٢، ونفس الحكاية مع Extruded Cut.\nRevolved مش أقصر هنا: شكل الـ U مش متماثل حوالين محور.",
    },
    {
      id: "k3",
      set: "steps",
      type: "mcq",
      n: 3,
      img: "arm-drawing.jpg",
      q: "ده الـ Arm: سمكه ثابت وفيه تلات فتحات Ø0.25 وركن داخلي R0.25. إيه أقل عدد أوامر Features؟",
      opts: ["أمر واحد: Extruded Boss/Base، والفتحات التلاتة وSketch Fillet جوه السكتش", "أمرين: Extruded Boss/Base ثم Extruded Cut للفتحات", "تلات أوامر: Extruded Boss/Base ثم Hole ثم Fillet", "أربع أوامر: Extruded Boss/Base ثم Extruded Cut ثم Fillet ثم Mirror"],
      a: 0,
      why: "أمر واحد: Extruded Boss/Base والسكتش فيه الحدود الخارجية + تلات دواير Ø0.25 + Sketch Fillet R0.25 على الركن الداخلي.\nلو الـ Fillet اتعمل Fillet feature بعد الـ Extrude يبقى ٢، ولو الفتحات اتعملت بـ Extruded Cut يبقى ٢، والاتنين مع بعض ٣.",
    },
    {
      id: "k4",
      set: "steps",
      type: "mcq",
      n: 4,
      img: "geneva-drawing.jpg",
      q: "قرص الـ Geneva: قطر خارجي 2.47، خمس فتحات، خمس أقواس قفل، وفتحة مركز. إيه أقل عدد أوامر Features؟",
      opts: ["أمر واحد: Extruded Boss/Base وكل الفتحات والأقواس في نفس السكتش", "أمرين: Extruded Boss/Base ثم Extruded Cut للفتحات", "تلات أوامر: Extruded Boss/Base ثم Extruded Cut ثم Circular Pattern", "أربع أوامر: Extruded Boss/Base ثم Extruded Cut ثم Hole ثم Circular Pattern"],
      a: 0,
      why: "أمر واحد كفاية: Extruded Boss/Base، والسكتش فيه الدايرة الخارجية + الفتحات الخمسة (Straight Slot وبعدها Sketch Circular Pattern) + أقواس القفل + فتحة المركز.\nلو الفتحات اتعملت بـ Extruded Cut وبعدها Circular Pattern كأمر Features يبقى ٣، ولو القوس كذلك يزيد كمان.",
    },
    {
      id: "k5",
      set: "steps",
      type: "mcq",
      n: 5,
      img: "cover-plate-drawing.jpg",
      q: "ده الـ cover plate بسمك 0.046 بوصة: فتحتين D0.201، وحواف R0.15 وR0.06، وفتحة في النص. إيه أقل عدد أوامر Features؟",
      opts: ["أمر واحد: Extruded Boss/Base وكل الحدود والفتحات في سكتش واحد", "أمرين: Extruded Boss/Base ثم Extruded Cut للفتحة الوسطانية", "تلات أوامر: Extruded Boss/Base ثم Extruded Cut ثم Fillet", "أربع أوامر: Extruded Boss/Base ثم Hole ثم Fillet ثم Extruded Cut"],
      a: 0,
      why: "أمر واحد: كل الحدود الخارجية + الفتحتين D0.201 + الفتحة الوسطانية في سكتش واحد، وبعدها Extruded Boss/Base بسمك 0.046.\nلو الفتحة الوسطانية اتعملت بعد كده بـ Extruded Cut يبقى ٢، ولو الحواف اتعملت Fillet feature يبقى ٣. الحواف جوه السكتش بـ Sketch Fillet مش أمر Features.",
    },
    {
      id: "k6",
      set: "steps",
      type: "mcq",
      n: 6,
      img: "support.jpg",
      q: "ده الـ support: صفيحة متنية على شكل L بسمك 0.125 وثنية R0.100، وفيها فتحات على الوش القايم وفتحات على القاعدة. إيه أقل عدد أوامر Features؟",
      opts: ["أمرين: Extruded Boss/Base للـ L ثم Extruded Cut واحد لكل الفتحات", "تلات أوامر: Extruded Boss/Base للـ L ثم Extruded Cut لفتحات الوش القايم ثم Extruded Cut لفتحات القاعدة", "أربع أوامر: Extruded Boss/Base للقاعدة ثم Extruded Boss/Base للوش القايم ثم أمرين فتحات", "أمر واحد: Extruded Boss/Base وكل الفتحات في السكتش"],
      a: 1,
      why: "تلات أوامر:\n١) Extruded Boss/Base ببروفايل الـ L في الـ Right Plane بسمك 0.125 (الثنية R0.100 جوه السكتش).\n٢) Extruded Cut لفتحات الوش القايم كلها في سكتش واحد (المجموعة 0.250 والفتحات D0.25 والفتحة R0.313).\n٣) Extruded Cut لفتحات القاعدة.\nليه مش أقل: محور فتحات الوش القايم عمودي على وش، ومحور فتحات القاعدة عمودي على وش تاني متعامد عليه، فمستحيل الاتنين يتحلّوا في سكتش الـ L الواحد. ولو بنيت القاعدة والوش كأمرين منفصلين يبقى ٤.",
    },
    {
      id: "k7",
      set: "steps",
      type: "mcq",
      n: 7,
      img: "crank-drawing.jpg",
      q: "ده الـ crank (الوحدة mm): الذراع سمكه 8، والطرف الكبير فيه boss سمكه 20 وقطره D30 وفتحة D20. إيه أقل عدد أوامر Features؟",
      opts: ["أمرين: Extruded Boss/Base للذراع بسمك 8 ثم Extruded Boss/Base للـ boss بسمك 20", "أمر واحد: Extruded Boss/Base بسمك 20 وكل حاجة في السكتش", "تلات أوامر: Extruded Boss/Base ثم Extruded Boss/Base ثم Extruded Cut للفتحة D20", "أربع أوامر: Extruded Boss/Base ثم Extruded Cut ثم Fillet ثم Hole"],
      a: 0,
      why: "أمرين:\n١) Extruded Boss/Base للذراع بسمك 8، والسكتش فيه الحدود الخارجية + دايرتين D10.\n٢) Extruded Boss/Base تاني للـ boss بسمك 20، والسكتش فيه حلقة D30 وفتحة D20.\nليه مش أمر واحد: أمر Extrude واحد بيدي سمك واحد بس، والجزء فيه سمكين (8 و20).\nولو الفتحة D20 اتعملت بعد الـ boss بـ Extruded Cut أو Hole يبقى ٣.",
    },
    {
      id: "k8",
      set: "steps",
      type: "mcq",
      n: 8,
      img: "ratchet-stop.jpg",
      q: "ده الـ ratchet stop بسمك 0.125: أقواس R0.56 وR0.34 وR0.188 وميل 40°. إيه أقل عدد أوامر Features؟",
      opts: ["أمر واحد: Extruded Boss/Base والبروفايل المقفول من الأقواس والخطوط", "أمرين: Extruded Boss/Base ثم Extruded Cut", "تلات أوامر: Extruded Boss/Base ثم Revolved Cut ثم Fillet", "أمرين: Revolved Boss/Base ثم Extruded Cut"],
      a: 0,
      why: "أمر واحد: بروفايل مقفول (الأقواس R0.56 وR0.34 وR0.188 + خطوط الميل 40°) وبعده Extruded Boss/Base بسمك 0.125.\nالجزء مفيهوش فتحات ولا درجات، فأي أمر زيادة مش minimal.",
    },
    {
      id: "n1",
      set: "steps",
      type: "mcq",
      n: 9,
      img: "flange.jpg",
      q: "الرسمة دي لـ flange plate: لوح 3.00 × 3.00 بسمك 0.25، وعليه boss قطره Ø1.20 وارتفاعه 0.20، وفتحة Ø0.60، وأربع فتحات Ø0.25. إيه أقل عدد أوامر Features؟",
      opts: ["أمرين: Extruded Boss/Base للوح والفتحات الأربعة في السكتش، ثم Extruded Boss/Base للـ boss والفتحة Ø0.60 في سكتشه", "أمر واحد: Extruded Boss/Base وكل حاجة في سكتش واحد", "تلات أوامر: Extruded Boss/Base ثم Extruded Boss/Base ثم Extruded Cut للفتحة", "أربع أوامر: Extruded Boss/Base ثم Extruded Cut مرتين ثم Hole"],
      a: 0,
      why: "أمرين:\n١) Extruded Boss/Base للوح 3.00×3.00 بسمك 0.25، والسكتش فيه الأربع فتحات Ø0.25.\n٢) Extruded Boss/Base للـ boss Ø1.20 بارتفاع 0.20، والسكتش فيه دايرة Ø0.60 للفتحة.\nليه مش أمر واحد: الـ boss بيزوّد سماكة على وش واحد بس، والـ Extrude الواحد بيدي سماكة واحدة لكل البروفايل. ولو الفتحة Ø0.60 اتعملت بعدين بـ Extruded Cut يبقى ٣.",
    },
    {
      id: "n2",
      set: "steps",
      type: "mcq",
      n: 10,
      img: "shaft.jpg",
      q: "ده shaft مدرّج: Ø20 × 60، ثم Ø14 × 40، ثم Ø10 × 25، وفي آخره سن M10 × 1.5. إيه أقل عدد أوامر Features؟",
      opts: ["أمرين: Revolved Boss/Base للبروفايل المدرّج بالشامفرز، ثم Thread على الطرف", "أمر واحد: Revolved Boss/Base وكل حاجة في البروفايل", "تلات أوامر: Extruded Boss/Base ثم Extruded Boss/Base ثم Chamfer", "أربع أوامر: Revolved Boss/Base ثم Chamfer ثم Thread ثم Fillet"],
      a: 0,
      why: "أمرين:\n١) Revolved Boss/Base ببروفايل نصي فيه الأقطار التلاتة والشامفرز 1×45° (الشامفر جوه البروفايل مش أمر لوحده).\n٢) Thread للسن M10 × 1.5 على طول 18 mm.\nليه مش أمر واحد: السن مش شكل دوّار في البروفايل، فلازم أمر Thread (وهو أمر في تاب Features).\nولو الشامفرز اتعملت Chamfer feature بعد الدوران يبقى ٣.",
    },
    {
      id: "n3",
      set: "steps",
      type: "mcq",
      n: 11,
      img: "clamp.jpg",
      q: "ده clamp block مقاسه 80 × 40 × 30، فيه شق عرضه 20 بطول الجزء، وفتحتين Ø10 في الوش الجانبي. إيه أقل عدد أوامر Features؟",
      opts: ["أمرين: Extruded Boss/Base والسكتش فيه الشق، ثم Extruded Cut للفتحتين", "أمر واحد: Extruded Boss/Base وكل حاجة في السكتش", "تلات أوامر: Extruded Boss/Base ثم Extruded Cut للشق ثم Extruded Cut للفتحتين", "أربع أوامر: Extruded Boss/Base ثم Extruded Cut ثم Hole ثم Mirror"],
      a: 0,
      why: "أمرين:\n١) Extruded Boss/Base ببروفايل 80×40 ناقص الشق 20 (الشق مرسوم في السكتش الأساسي)، بسمك 30.\n٢) Extruded Cut واحد للفتحتين Ø10 اللي محورها عمودي على الوش الجانبي.\nليه مش أمر واحد: محور الفتحتين عمودي على اتجاه الـ Extrude الأول، فمش ممكن يتحلّوا في نفس السكتش. ولو الشق اتعمل بعدين يبقى ٣.",
    },
    {
      id: "n4",
      set: "steps",
      type: "mcq",
      n: 12,
      img: "bracket.jpg",
      q: "ده angle bracket: قاعدة 90 × 60 بسمك 8، ووش قايم 70 × 60 بسمك 8، وجوسيت سمكه 8، وفتحتين Ø11 في القاعدة وفتحتين Ø9 في الوش القايم. إيه أقل عدد أوامر Features؟",
      opts: ["أربع أوامر: Extruded Boss/Base للـ L، ثم Extruded Boss/Base للجوسيت، ثم Extruded Cut للقاعدة، ثم Extruded Cut للوش القايم", "أمرين: Extruded Boss/Base للـ L ثم Extruded Cut لكل الفتحات", "تلات أوامر: Extruded Boss/Base للقاعدة ثم Extruded Boss/Base للوش ثم Extruded Cut للفتحات", "أمر واحد: Extruded Boss/Base وكل حاجة في سكتش واحد"],
      a: 0,
      why: "أربع أوامر:\n١) Extruded Boss/Base ببروفايل الـ L (قاعدة + وش قايم) بسمك 8.\n٢) Extruded Boss/Base للجوسيت (مثلث بسمك 8).\n٣) Extruded Cut لفتحتين Ø11 في القاعدة.\n٤) Extruded Cut لفتحتين Ø9 في الوش القايم.\nليه مش أقل: الجوسيت مش في نفس مستوى بروفايل الـ L فمحتاج أمر لوحده، والفتحات على وشين متعامدين فمحتاجين سكتشين مختلفين. ولو بنيت القاعدة والوش أمرين منفصلين يبقى ٥.",
    },
    {
      id: "n5",
      set: "steps",
      type: "mcq",
      n: 13,
      img: "pulley.jpg",
      q: "ده pulley: قطر خارجي Ø120، مجرى V بعمق 10، hub قطره Ø40 وطوله 30، تجويف Ø20، مجرى خابور عرضه 6، وأربع فتحات Ø18. إيه أقل عدد أوامر Features؟",
      opts: ["أمرين: Revolved Boss/Base للبروفايل (المجرى والـ hub والتجويف)، ثم Extruded Cut واحد لمجرى الخابور والفتحات الأربعة", "أمر واحد: Revolved Boss/Base وكل حاجة في البروفايل", "تلات أوامر: Revolved Boss/Base ثم Extruded Cut للفتحات ثم Extruded Cut لمجرى الخابور", "أربع أوامر: Revolved Boss/Base ثم Extruded Cut ثم Hole ثم Circular Pattern"],
      a: 0,
      why: "أمرين:\n١) Revolved Boss/Base ببروفايل نصي فيه مجرى الـ V والـ hub والتجويف Ø20.\n٢) Extruded Cut واحد على الوش الأمامي فيه مستطيل مجرى الخابور + أربع دواير Ø18.\nليه مش أمر واحد: محور الفتحات الأربعة ومجرى الخابور موازي لمحور الدوران، فمش ممكن يتحلّوا في البروفايل الملفوف. ولو الفتحات اتعملت Circular Pattern كأمر Features يبقى ٣.",
    },
    {
      id: "n6",
      set: "steps",
      type: "mcq",
      n: 14,
      img: "spacer.jpg",
      q: "ده spacer ring: قطر خارجي Ø60، تجويف Ø40، سمك 12، وشامفر 1×45° على الحدين. إيه أقل عدد أوامر Features؟",
      opts: ["أمر واحد: Revolved Boss/Base والبروفايل فيه الشامفرز", "أمرين: Revolved Boss/Base ثم Chamfer", "تلات أوامر: Revolved Boss/Base ثم Chamfer ثم Chamfer", "أمرين: Extruded Boss/Base ثم Extruded Cut"],
      a: 0,
      why: "أمر واحد: بروفايل مستطيل مقطوع منه التجويف Ø40 وبزوايا مشطوفة 1×45°، وبعده Revolved Boss/Base 360°.\nولو الشامفرز اتعملت Chamfer feature بعد الدوران يبقى ٢ (والـ Chamfer أمر واحد للحواف الأربعة). فالأقل فعلًا أمر واحد.",
    },

    /* ================= أوامر سوليد وركس ================= */
    {
      id: 'c1',
      set: 'cmd',
      type: 'mcq',
      n: 1,
      img: 'sw-features.jpg',
      q: 'الصورة دي من قائمة Features في مساعدة سوليد وركس. إيه الأمر اللي بيلف بروفايل (sketch) حوالي محور عشان يعمل مجسم؟',
      opts: ['Extruded Boss/Base', 'Revolved Boss/Base', 'Swept Boss/Base', 'Lofted Boss/Base'],
      a: 1,
      why: 'Revolved Boss/Base بيلف البروفايل حوالي Centerline أو محور أو حرف، والزاوية الافتراضية 360°. شرطين: البروفايل ما يعديش محور الدوران، ويكون فيه محور (Centerline في السكتش أو محور مرجعي).'
    },
    {
      id: 'c2',
      set: 'cmd',
      type: 'mcq',
      n: 2,
      img: 'sw-features.jpg',
      q: 'إيه الفرق الأساسي بين Swept Boss/Base و Lofted Boss/Base؟',
      opts: [
        'Swept بيمشي بروفايل واحد على مسار، Loft بينعمم بين بروفايلين أو أكتر',
        'Swept بيشتغل على الأسطح بس، وLoft على المجسمات',
        'الاتنين نفس الحاجة، الفرق في عدد النسخ',
        'Loft بيعمل دوران، وSwept بيعمل بثق'
      ],
      a: 0,
      why: 'Swept: بروفايل واحد + مسار (Path) بيمشي عليه، وممكن تضيف Guide Curves وتويست. Loft: بينعمم (blend) بين بروفايلين أو أكتر في مستويات مختلفة، وممكن تستخدم Centerline أو Guide Curves تتحكم في الشكل. كل واحد فيهم ليه نسخة Cut كمان: Swept Cut وLofted Cut.'
    },
    {
      id: 'c3',
      set: 'cmd',
      type: 'mcq',
      n: 3,
      img: 'geneva-drawing.jpg',
      q: 'بعد ما ترسم فتحة واحدة في قرص الـ Geneva، إيه الأمر اللي يعمل الخمس فتحات؟',
      opts: ['Linear Pattern', 'Circular Pattern', 'Mirror Entities', 'Offset Entities'],
      a: 1,
      why: 'Circular Pattern بيلف النسخ حوالين محور (أو نقطة في الـ Sketch) بزاوية متساوية — ٥ نسخ بزاوية 72°. Linear Pattern بيمشي في اتجاه واحد أو اتجاهين، والـ Mirror بينسخ في اتجاه واحد بس، والـ Offset بينسخ بمسافة ثابتة مش بزاوية.'
    },
    {
      id: 'c4',
      set: 'cmd',
      type: 'mcq',
      n: 4,
      img: 'ratchet-wheel.jpg',
      q: 'بعد ما ترسم سن واحد في ترس السقاطة، إيه الأمر اللي يعمل باقي الأسنان حوالين الترس؟',
      opts: ['Linear Pattern', 'Circular Pattern', 'Sketch Driven Pattern', 'Curve Driven Pattern'],
      a: 1,
      why: 'Circular Pattern (في الـ Sketch أو كـ Feature) بيلف السن حوالين مركز الترس بعدد الأسنان. Sketch Driven Pattern بياخد نقاط من سكتش تاني، والـ Curve Driven بيمشي على منحنى — مش مناسبين لترس.'
    },
    {
      id: 'c5',
      set: 'cmd',
      type: 'mcq',
      n: 5,
      img: 'wheel.jpg',
      q: 'مجرى الـ V اللي بزاوية 45° على وش العجلة. بعد ما تعمل جسم العجلة، إيه الأمر الأنسب يعمل المجرى ده في خطوة واحدة؟',
      opts: ['Extruded Cut', 'Revolved Cut', 'Swept Cut', 'Hole Wizard'],
      a: 1,
      why: 'Revolved Cut: ترسم نص مقطع الـ V في تاب Sketch (خطين بزاوية 45° + Centerline على محور العجلة)، وتلفهم 360°، فالمجرى بيلف حوالين العجلة كلها في أمر واحد. Extruded Cut بيمشي في اتجاه واحد ومش هيعمل مجرى دائري حوالين المحيط.'
    },
    {
      id: 'c6',
      set: 'cmd',
      type: 'mcq',
      n: 6,
      img: 'threaded-shaft.jpg',
      q: 'السنّة على العمود (0.375-16 UNC، والـ Pitch = 1/16). إزاي بتتعمل في سوليد وركس؟',
      opts: [
        'Extruded Cut على شكل مثلث',
        'Swept Cut لبروفايل السن على Helix، أو أمر Thread الجاهز',
        'Lofted Boss بين دايرتين',
        'Wrap لسكتش السن على العمود'
      ],
      a: 1,
      why: 'الطريقة: Helix (أو Spiral) بقطر العمود والـ Pitch (1/16 = 0.0625 بوصة)، وبعدين Swept Cut ببروفايل المثلث (زاوية 60°، ارتفاع H = 0.0541266) بيمشي على الـ Helix. فيه كمان أمر Thread في Features بيعمل سنّة قياسية من غير ما ترسم Helix ولا بروفايل، بس Swept Cut هو اللي بتتعلمه في المعمل.'
    },
    {
      id: 'c7',
      set: 'cmd',
      type: 'mcq',
      n: 7,
      img: 'cover-plate-drawing.jpg',
      q: 'الرسمة فيها 8×R0.15 و 6×R0.06. إيه أسرع طريقة تعمل الأركان دي كلها؟',
      opts: [
        'Sketch Fillet مرة واحدة وتختار كل الأركان',
        'Circle + Trim لكل ركن',
        'Sketch Chamfer وبعدين Fillet',
        'Offset Entities'
      ],
      a: 0,
      why: 'Sketch Fillet بيقبل تختار أكتر من ركن (أو أكتر من تقاطع) قبل ما تدوس ✓، فالثمانية R0.15 يبقوا أمر واحد، والستة R0.06 أمر تاني. لو الأركان على مجسم مش على سكتش، بتستخدم Fillet Feature.'
    },
    {
      id: 'c8',
      set: 'cmd',
      type: 'mcq',
      n: 8,
      img: 'support.jpg',
      q: 'الحرف المايل 45° في الشكل الأمامي للـ support. إزاي ترسمه في تاب Sketch؟',
      opts: [
        'Line بزاوية 45° من نقطة معروفة + Trim للجزء الزيادة',
        'Sketch Chamfer بزاوية 45°',
        'Rotate Entities',
        'Extruded Cut'
      ],
      a: 0,
      why: 'الميل هنا طويل ومحدد بزاوية 45° من نقطة معينة، مش شطف صغير عند ركن بمسافة. الطريقة الصح: Line من النقطة اللي في الرسمة بزاوية 45° (وبعدين Smart Dimension بزاوية أو Slope)، وبعدين Trim للجزء اللي بره. Sketch Chamfer بيعمل شطف بمسافة وزاوية عند ركن — مش هيوصلك لنفس الشكل.'
    },
    {
      id: 'c9',
      set: 'cmd',
      type: 'mcq',
      n: 9,
      img: 'bracket-block-drawing.jpg',
      q: 'البلوك ده فيه تجويف على شكل نجمة بجدران مايلة. إيه الأمر الأنسب يعمله؟',
      opts: [
        'Extruded Cut من سكتش النجمة مع Draft',
        'Shell',
        'Wrap',
        'Boundary Boss/Base'
      ],
      a: 0,
      why: 'Extruded Cut من سكتش النجمة على وش البلوك، ومعاه Draft angle عشان الجدران تطلع مايلة زي الرسمة. لو الميل كبير ومتغير على الارتفاع، البديل Lofted Cut بين بروفايل النجمة تحت وفوق. Shell بيعمل تجويف بسماكة ثابتة، وWrap بيلف سكتش على سطح منحني.'
    },
    {
      id: 'c10',
      set: 'cmd',
      type: 'mcq',
      n: 10,
      img: 'sw-features.jpg',
      q: 'أمر Suppress بيعمل إيه؟',
      opts: [
        'بيمسح الميزة من الملف خلاص',
        'بيوقف الميزة مؤقتًا: بتختفي من الجسم والشجرة بتبقى رمادية، وترجّعها بـ Unsuppress',
        'بيقفل الـ sketch بتاع الميزة',
        'بيحول الميزة لسطح'
      ],
      a: 1,
      why: 'Suppress بيعطّل الميزة من غير حذف، ودي طريقة تشوف بيها الشكل من غير حاجة معينة أو تسرّع الملف. Unsuppress with Dependents بيرجّع الميزة مع كل الميزات اللي متبنية عليها. الحذف حاجة تانية خالص (Delete).'
    },
    {
      id: 'c11',
      set: 'cmd',
      type: 'mcq',
      n: 11,
      img: 'sw-features.jpg',
      q: 'Instant3D بيفيدك في إيه؟',
      opts: [
        'بتسحب الوش أو المقاس في الشاشة والمجسم يتغير على طول من غير ما تفتح Sketch',
        'بيحول المجسم لسطح',
        'بيعمل تجميعة (Assembly) بسرعة',
        'بيصدر الملف PDF'
      ],
      a: 0,
      why: 'Instant3D بيخليك تسحب وش أو حرف أو مقاس في منطقة الرسم، وتعدل الأبعاد بمسطرة على الشاشة، وكمان تسحب سكتش موجود ليعمل Extrude. مفيد في التعديل السريع، بس مش بديل عن الأبعاد والعلاقات لو عايز موديل مضبوط.'
    },
    {
      id: 'c12',
      set: 'cmd',
      type: 'mcq',
      n: 12,
      img: 'transition-pipe.jpg',
      q: 'الماسورة المنحنية دي (transition pipe). إيه الأنسب لعملها مجسم واحد؟',
      opts: [
        'Swept Boss/Base: بروفايل دايرة + مسار على شكل القوس',
        'Lofted Boss/Base بين ٣ بروفايلات',
        'Extruded Boss/Base',
        'Revolved Boss/Base'
      ],
      a: 0,
      why: 'Swept Boss/Base: بروفايل الدايرة على طرف، والمسار (Path) قوس بـ R3.50، فالماسورة تطلع في أمر واحد، وتقدر تضيف Guide Curves لو القطر بيتغير. Loft ممكن بس محتاج بروفايلات كتير على طول المسار، وRevolved بيلف حوالين محور ومش هيعمل كوع.'
    },

    /* ================= التجميع ================= */
    {
      id: 'a1',
      set: 'asm',
      type: 'mcq',
      n: 1,
      img: 'threaded-shaft-assembly.jpg',
      q: 'الصورة دي تجميعة التثبيت (clamping assembly): القاعدة الخضراء، العمود الملولب، الذراع، والـ support. لو هتبدأ تعمل Assembly في سوليد وركس، تبدأ بأنهي جزء وليه؟',
      opts: [
        'بالـ support (القاعدة) لأنها الجزء الثابت اللي شايل الأسطح المرجعية والباقي كله بيتربط عليها',
        'بالعمود الملولب لأنه في نص التجميعة وباقي الأجزاء بتلف حواليه',
        'بالـ arm لأنه أكبر جزء متحرك',
        'أي جزء، الترتيب مش فارق'
      ],
      a: 0,
      why: 'أول جزء بتحطه في الـ Assembly بيثبت (Fixed) تلقائيًا وبيبقى هو المرجع: أوشهه ومحاوره هي الأسطح المرجعية (datums) اللي باقي الـ mates بتتربط بيها. القاعدة هي اللي بتحدد مكان كل حاجة: الـ support بيتثبت عليها، العمود بيدخل في فتحتها، والذراع بيتربط بالعمود والـ pin. لو بدأت بجزء متحرك، كل حاجة حواليه هتتحرك معاه ومش هتقدر تضبط الأبعاد.'
    },
    {
      id: 'a2',
      set: 'asm',
      type: 'mcq',
      n: 2,
      img: 'grip-pins-drawing.jpg',
      q: 'في تجميعة المفصلة دي (HingeB و PinA و PinB و PinC و Grip): تبدأ التجميع بأنهي جزء وليه؟',
      opts: [
        'HingeB (جسم المفصلة) لأنه الجزء اللي فيه الفتحة اللي البنز والأجزاء التانية بتدخل فيها',
        'PinB لأنه أطول بنز في المجموعة',
        'Grip لأنه أول جزء في قايمة الأجزاء',
        'مش مهم، أي جزء تبدأ بيه'
      ],
      a: 0,
      why: 'HingeB هو الـ base: الفتحة الداخلية بتاعته هي محور التجميعة، والبنز بيتعملها mate من نوع Concentric/Coincident، والـ grip بيركب على البنز. أول جزء = ثابت + شايل الأسطح المرجعية، وكل الـ mates والباقي بيتبني عليه؛ فبيبقى سهل تعدل أو تحرك الأجزاء التانية من غيره.'
    },

    /* ================= صح / غلط ================= */
    {
      id: 't1',
      set: 'tf',
      type: 'tf',
      n: 1,
      q: 'عشان تعمل Revolved Boss/Base لازم يكون فيه Centerline في السكتش أو محور (Axis) تلف حواليه.',
      a: 1,
      why: 'صح. لازم تختار Axis of Revolution، وده يا Centerline جوه السكتش، يا حرف مستقيم (Linear Edge)، يا محور مرجعي. وكمان البروفايل ما يعديش المحور.'
    },
    {
      id: 't2',
      set: 'tf',
      type: 'tf',
      n: 2,
      q: 'السكتش المفتوح (مش مقفول) ينفع تعمل بيه Extruded Boss/Base لو فعّلت خيار Thin Feature.',
      a: 1,
      why: 'صح. Extruded Boss/Base عادةً محتاج بروفايل مقفول، لكن لو شغّلت Thin Feature بيديك سماكة على خط مفتوح. Extruded Cut كمان بيقبل سكتش مفتوح في حالات كتير.'
    },
    {
      id: 't3',
      set: 'tf',
      type: 'tf',
      n: 3,
      q: 'Suppress بيمسح الميزة من الملف خلاص ومش بترجع تاني.',
      a: 0,
      why: 'غلط. الصح: Suppress بيوقف الميزة مؤقتًا (بتختفي من الجسم والشجرة بتبقى رمادية)، وترجّعها بـ Unsuppress أو Unsuppress with Dependents. اللي بيمسح خلاص هو Delete.'
    },
    {
      id: 't4',
      set: 'tf',
      type: 'tf',
      n: 4,
      q: 'Offset Entities بينسخ القطع بمسافة من الأصل وبيضيف علاقة (Relation) بين النسخة والأصل تلقائيًا.',
      a: 1,
      why: 'صح. Offset Entities بينسخ الخط أو الدايرة أو السلسلة بمسافة، وبيحط علاقة Offset مع الأصل (إلا لو شغّلت Bio-directional أو عملت Cap ends)، فأي تعديل في الأصل بيمشي على النسخة. مفيد جدًا في رسم السماكات والحلقات.'
    },
    {
      id: 't5',
      set: 'tf',
      type: 'tf',
      n: 5,
      q: 'أمر Trim Entities فيه وضع Power Trim اللي بيقص أي جزء بمجرد إنك تعدّي الماوس عليه وهو مضغوط.',
      a: 1,
      why: 'صح. Power Trim هو أول وضع في Trim Entities: تضغط وتسحب على الجزء الزيادة فيتقص على طول، وينفع كمان تمد الخطوط بيه. الأوضاع التانية: Trim to closest وTrim to entity وExtend.'
    }
  ]
};
