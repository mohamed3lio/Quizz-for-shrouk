/* ============================================================
   Quizz for shrouk — مادة مختبر كاد
   الأسئلة من صور الرسومات اللي بعتها صاحب الموقع (مختبر CAD)،
   وتلات أنواع أسئلة:
     steps  أقل عدد أوامر من تاب Features لبناء الجزء + الأوامر بالترتيب
     cmd    أيقونة أمر واحد في سوليد وركس: اسم الأمر إيه + سطر بيقول بيعمل إيه
     asm    تجميعة: تبدأ من أنهي جزء وليه
   قاعدة العدّ: الخطوة = أمر واحد في تاب Features. كل اللي بيترسم جوه
   السكتش (خطوط، دواير، Slots، Sketch Pattern، Sketch Fillet، أبعاد،
   علاقات) تابع للسكتش ومش بيتحسب لوحده.
   ============================================================ */
window.CAD_DATA = {
  title: 'مختبر كاد',
  sets: [
    { id: 'steps', name: 'أوامر الرسم (Features)', sub: '١٤ سؤال' },
    { id: 'cmd', name: 'أوامر سوليد وركس', sub: '١٨ سؤال · اعرف الأمر من أيقونته' },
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

    /* ================= أوامر سوليد وركس: اعرف الأمر من أيقونته ================= */
    {
      id: 'c1',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 1,
      img: 'cmd-01.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Extruded Boss/Base',
        'Extruded Cut',
        'Revolved Boss/Base',
        'Lofted Boss/Base'
      ],
      a: 0,
      why: 'Extruded Boss/Base بتسحب سكتش مقفول لمسافة في اتجاه واحد وتضيف مادة — أول أمر في أي جزء.'
    },
    {
      id: 'c2',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 2,
      img: 'cmd-02.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Extruded Boss/Base',
        'Revolved Boss/Base',
        'Revolved Cut',
        'Swept Boss/Base'
      ],
      a: 1,
      why: 'Revolved Boss/Base بتلف بروفايل حوالي Centerline أو محور (٣٦٠° افتراضي) وتضيف مادة.'
    },
    {
      id: 'c3',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 3,
      img: 'cmd-03.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Lofted Boss/Base',
        'Revolved Boss/Base',
        'Swept Boss/Base',
        'Extruded Boss/Base'
      ],
      a: 2,
      why: 'Swept Boss/Base بتمشي بروفايل واحد على مسار (Path) — زي المواسير والياي.'
    },
    {
      id: 'c4',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 4,
      img: 'cmd-04.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Boundary Boss/Base',
        'Swept Boss/Base',
        'Extruded Boss/Base',
        'Lofted Boss/Base'
      ],
      a: 3,
      why: 'Lofted Boss/Base بتنعمم بين بروفايلين أو أكتر في مستويات مختلفة — زي القمع والمخروط.'
    },
    {
      id: 'c5',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 5,
      img: 'cmd-05.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Boundary Boss/Base',
        'Lofted Boss/Base',
        'Thicken',
        'Extruded Boss/Base'
      ],
      a: 0,
      why: 'Boundary Boss/Base بتعمل جسم من منحنيات في اتجاهين (Direction 1 و Direction 2) — تحكم أدق من الـ Loft.'
    },
    {
      id: 'c6',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 6,
      img: 'cmd-06.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Extruded Boss/Base',
        'Extruded Cut',
        'Revolved Cut',
        'Hole Wizard'
      ],
      a: 1,
      why: 'Extruded Cut بتشيل مادة: بتسحب سكتش مقفول جوه الجسم لمسافة تعمل فتحة أو تجويف.'
    },
    {
      id: 'c7',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 7,
      img: 'cmd-07.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Revolved Boss/Base',
        'Extruded Cut',
        'Revolved Cut',
        'Swept Cut'
      ],
      a: 2,
      why: 'Revolved Cut بتلف بروفايل مقطوع حوالي محور عشان تشيل حلقة أو مجرى حوالين الجسم.'
    },
    {
      id: 'c8',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 8,
      img: 'cmd-08.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Simple Hole',
        'Extruded Cut',
        'Shell',
        'Hole Wizard'
      ],
      a: 3,
      why: 'Hole Wizard بتعمل فتحات قياسية (Counterbore، Countersink، Thread) باختيار المقاس من الجداول بدل ما ترسمها.'
    },
    {
      id: 'c9',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 9,
      img: 'cmd-09.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Fillet',
        'Chamfer',
        'Shell',
        'Draft'
      ],
      a: 0,
      why: 'Fillet بتدوّر حرف أو ركن بنصف قطر R — عشان تقلل التركيز وتخلي الشكل ينفع يتصب.'
    },
    {
      id: 'c10',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 10,
      img: 'cmd-10.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Fillet',
        'Chamfer',
        'Draft',
        'Rib'
      ],
      a: 1,
      why: 'Chamfer بتشطف الحرف بمسافة وزاوية (٤٥°×1 مثلاً) — أرخص وأسرع من الـ Fillet.'
    },
    {
      id: 'c11',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 11,
      img: 'cmd-11.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Fillet',
        'Chamfer',
        'Shell',
        'Thicken'
      ],
      a: 2,
      why: 'Shell بتفرّغ الجسم من جوه وتخلي له سماكة حيطة ثابتة — زي علبة بلاستيك.'
    },
    {
      id: 'c12',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 12,
      img: 'cmd-12.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Chamfer',
        'Rib',
        'Shell',
        'Draft'
      ],
      a: 3,
      why: 'Draft بتعمل ميل على وش عشان الجزء يطلع من الإسطمبة بسهولة.'
    },
    {
      id: 'c13',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 13,
      img: 'cmd-13.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Rib',
        'Draft',
        'Fillet',
        'Extruded Boss/Base'
      ],
      a: 0,
      why: 'Rib بتضيف حيطة رفيعة بتدعّم بين وشين — من غير Extrude لوحدها.'
    },
    {
      id: 'c14',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 14,
      img: 'cmd-14.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Circular Pattern',
        'Linear Pattern',
        'Mirror',
        'Sketch Driven Pattern'
      ],
      a: 1,
      why: 'Linear Pattern بتكرر الميزة في اتجاه واحد أو اتجاهين بعدد ومسافة ثابتين.'
    },
    {
      id: 'c15',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 15,
      img: 'cmd-15.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Linear Pattern',
        'Mirror',
        'Circular Pattern',
        'Curve Driven Pattern'
      ],
      a: 2,
      why: 'Circular Pattern بتكرر الميزة حوالين محور بزاوية متساوية — زي أسنان الترس وفتحات الفلانشة.'
    },
    {
      id: 'c16',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 16,
      img: 'cmd-16.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Linear Pattern',
        'Circular Pattern',
        'Boundary Boss/Base',
        'Mirror'
      ],
      a: 3,
      why: 'Mirror بتاخد ميزة موجودة وتنسخها على الجنب التاني من مستوى أو وش مستوي.'
    },
    {
      id: 'c17',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 17,
      img: 'cmd-17.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Wrap',
        'Thicken',
        'Shell',
        'Draft'
      ],
      a: 0,
      why: 'Wrap بتلف سكتش على سطح منحني: تلزقه أو تحفره أو تسطّره على الوش.'
    },
    {
      id: 'c18',
      set: 'cmd',
      type: 'mcq',
      kind: 'icon',
      n: 18,
      img: 'cmd-18.png',
      q: 'الأيقونة دي من تاب Features في سوليد وركس. اسم الأمر إيه؟',
      opts: [
        'Wrap',
        'Thicken',
        'Shell',
        'Extruded Boss/Base'
      ],
      a: 1,
      why: 'Thicken بتحوّل سطح (Surface) لجسم صلب بسمك ثابت — بعد Boundary أو Lofted Surface.'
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
