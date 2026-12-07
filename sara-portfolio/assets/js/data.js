/* =========================================================
   بيانات موقع أعمال سارة — كل التعديلات من هذا الملف فقط
   • الحقول الفارغة "" والقوائم الفارغة [] لا تظهر في الموقع المنشور.
   • تظهر مكانها إطارات تذكير منقّطة فقط عند فتح الموقع على جهازك.
   ========================================================= */
window.PORTFOLIO = {
  name: "سارة فيصل الدوسري",
  nameEn: "Sara Faisal Al-Dosari",
  title: "العلوم والتقنية والهندسة",
  // نبذة قصيرة — مكتوبة من إنجازاتها الموثّقة، عدّليها بأسلوب سارة
  bio: "مبتكرة قطرية شابة تحب توظيف العلم والإبداع لحل مشكلات حقيقية. شريك مؤسس لمبادرة «ثروة من النفايات»، وسفيرة لنجوم العلوم وSeashore Sustainability ومركز أجيال التربوي.",
  // صورة شخصية (اختيارية): ضعي الملف في assets/ ثم اكتبي اسمه، مثال: "assets/sara.jpg"
  photo: "",

  links: {
    instagram: "https://www.instagram.com/saraaldosari.qa/",
    email: ""                  // اختياري: بريد مخصص للتواصل بإشراف الأهل
  },

  /* =========================================================
     المسارات: لكل جهة صفحة مستقلة (track.html?id=...)، والتطوع مسار مستقل
     about: تعريف قصير — stats: أرقام تكتبينها يدويًا (تُضاف للأرقام المحسوبة تلقائيًا)
     story: محطات (للمبادرة) — partners: الشركاء
     ========================================================= */
  tracks: [
    {
      id: "waste-to-wealth", kind: "org", featured: true,
      role: "شريك مؤسس", name: "مبادرة ثروة من النفايات", nameEn: "Waste to Wealth",
      logo: "assets/logos/waste-to-wealth.png", color: "#2E7D4F",
      about: "مبادرة طلابية تتصدى لمشكلة النفايات الإلكترونية في قطر: تشجّع على إعادة التدوير، وتنشر الوعي بالاستدامة البيئية، وتحوّل التفكير الاستهلاكي إلى تفكير منتج، بشعار «كل نفاية قد تكون بداية لثروة جديدة».",
      goals: ["تشجيع إعادة التدوير", "نشر الوعي بأهمية الاستدامة البيئية", "تحويل التفكير الاستهلاكي إلى تفكير منتج", "حماية البيئة القطرية", "ضمان استدامة الموارد قدر الإمكان"],
      partners: ["Seashore Sustainability", "Ooredoo", "بلدية الظعاين", "مدرسة الظعاين الابتدائية والإعدادية للبنات", "مدرسة أكاديميتي", "مركز أصدقاء البيئة"],
      // أرقام يدوية تظهر مع الإحصائيات — مثال: { label: "طالبة مستفيدة", value: "120" }
      stats: []
    },
    {
      id: "raidat", kind: "org",
      role: "رئيسة", name: "جماعة رائدات التميز", logo: "", color: "#8A1538",
      about: "جماعة طلابية في مدرسة قطر التقنية للبنات.", stats: []
    },
    {
      id: "stars-of-science", kind: "org",
      role: "سفيرة", name: "نجوم العلوم", nameEn: "Stars of Science",
      logo: "assets/logos/stars-of-science.png", color: "#1F4E9A",
      about: "برنامج تلفزيوني تعليمي من مؤسسة قطر يحتضن المبتكرين العرب. شاركت فيه سارة بابتكارها، وتمثّله اليوم سفيرةً للناشئين.", stats: []
    },
    {
      id: "seashore", kind: "org",
      role: "سفيرة", name: "Seashore Sustainability",
      logo: "assets/logos/seashore.png", color: "#1F7A80",
      about: "جهة قطرية تُعنى بالاستدامة وإعادة التدوير، داعمة لمبادرة «ثروة من النفايات».", stats: []
    },
    {
      id: "ajial", kind: "org",
      role: "سفيرة", name: "مركز أجيال التربوي",
      logo: "assets/logos/ajial.png", color: "#B5651D",
      about: "مركز تربوي يقدّم مبادرات شبابية إبداعية وتعليمية، وتشارك سارة ضمن سفرائه.", stats: []
    },
    {
      id: "dreama", kind: "org",
      role: "تعاون", name: "مركز رعاية الأيتام «دريمة»", nameEn: "Dreama",
      logo: "assets/logos/dreama.png", color: "#6B3FA0",
      about: "مركز رعاية الأيتام «دريمة» ضمن المؤسسة القطرية للعمل الاجتماعي، يُعنى برعاية الأيتام والأسر الحاضنة وتمكينهم. تعاونت معه سارة في تقديم حلقات سلسلة «في 90 ثانية».",
      stats: []
    },
    {
      id: "volunteer", kind: "path", icon: "🤝",
      role: "مسار", name: "التطوع وخدمة المجتمع", color: "#7A4E9E",
      about: "«التطوع يصنع الإنسان قبل أن يصنع الأثر» — محطات سارة في العمل التطوعي وخدمة المجتمع.",
      // مثال: { label: "ساعة تطوع", value: "150" }
      stats: []
    }
  ],

  /* المشاريع — track: يربط المشروع بصفحة جهة */
  projects: [
    {
      id: "qatar-speaks", art: "video", track: "raidat",
      title: "لو تكلّمت قطر",
      tagline: "فيلم اليوم الوطني",
      text: "فيديو وطني عُرض في المدرسة احتفاءً باليوم الوطني القطري. يجسّد مشاعر الحب والانتماء للوطن، بمشاركة طالبات المدرسة ومعلماتها، لتجتمع كلماتهن في رسالة وفاء واعتزاز بقطر.",
      note: "يُعرض الفيديو هنا بدون صوت.",
      credits: "إعداد ومونتاج: سارة فيصل الدوسري · بمشاركة طالبات الصف العاشر ومس عهود ومس نور",
      badge: "جماعة رائدات التميز · مدرسة قطر التقنية للبنات",
      tags: ["اليوم الوطني", "إعداد ومونتاج", "عمل جماعي"],
      video: "assets/video/lo-takallamat-qatar.mp4",
      poster: "assets/video/lo-takallamat-qatar.jpg",
      url: ""
    },
    {
      id: "shiraa", art: "dhow",
      title: "شراع يحكي",
      tagline: "«كل شراع يروي حكاية»",
      text: "موقع تعليمي تفاعلي عن المحامل التقليدية في قطر: أنواعها، وأجزاؤها وأدوات الغوص، وأدوار طاقم المحمل، ولعبة «أنت النوخذة»، وحكايات واختبار.",
      badge: "فعالية كتاراتك · مهرجان كتارا السادس عشر للمحامل التقليدية",
      tags: ["تراث قطر", "تعليم تفاعلي", "تصميم مواقع"],
      url: "https://shiraa-yahki.netlify.app/"
    },
    {
      id: "nabd", art: "map",
      title: "نبض قطر",
      tagline: "«وراء كل رقم… مكان وحياة»",
      text: "موقع تعليمي تفاعلي عن توزيع السكان وكثافتهم في بلديات قطر وفق تعداد 2020: مخطط للبلديات، ورسوم بيانية، ومختبر للكثافة السكانية، وتجربة «أنت المخطّط».",
      badge: "",
      tags: ["جغرافيا قطر", "قراءة البيانات", "تصميم مواقع"],
      url: ""
    }
  ],

  /* =========================================================
     الأخبار والإنجازات — تُعرض داخل الموقع مباشرة
     type: award جائزة | activity مشاركة | media ظهور إعلامي | volunteer تطوع
     tracks: الصفحات التي يظهر فيها الخبر — highlight: يظهر في «أبرز الإنجازات»
     img: صورة الخبر — gallery: صور إضافية
     press: روابط المواقع التي كتبت عن الخبر
       mention: true  = ذكرت سارة بالاسم
       mention: false = غطّت الحدث نفسه
     ========================================================= */
  items: [
    /* —— دريمة: سلسلة «في 90 ثانية» — أضيفي كل حلقة جديدة بنفس الشكل —— */
    {
      id: "dreama-90-comfort-2026", type: "media",
      title: "سلسلة «في 90 ثانية» — حلقة «دائرة الراحة»",
      sub: "بالتعاون مع مركز رعاية الأيتام «دريمة»",
      date: "2026-10",
      text: "ضمن تعاونها مع مركز دريمة، تقدّم سارة حلقات سلسلة «في 90 ثانية». في هذه الحلقة تتحدث عن الخروج من دائرة الراحة: فرصة للتعامل مع شخصيات مختلفة، والتعرّف على ثقافات متنوعة تُثري التجربة وتنمّي المهارات.",
      img: "assets/posts/dreama_90_frame.jpg", tracks: ["dreama"]
    },
    {
      id: "excellence-2023", type: "award", highlight: true,
      title: "جائزة التميز العلمي — الميدالية البلاتينية",
      sub: "فئة الطالب المتميز · المرحلة الابتدائية · الدورة السادسة عشرة",
      date: "2023-03",
      text: "فازت سارة بالميدالية البلاتينية في جائزة التميز العلمي، وتشرّفت بتكريم حضرة صاحب السمو الشيخ تميم بن حمد آل ثاني أمير البلاد المفدى في حفل يوم التميز العلمي. «كان يومًا عظيمًا لا يُنسى، سيبقى في ذاكرتي للأبد».",
      img: "assets/posts/cvaqmc2swn3.jpg", tracks: [],
      press: [
        { name: "جريدة الشرق", title: "موقع الشرق ينشر أسماء الفائزين بجائزة التميز العلمي", url: "https://al-sharq.com/article/01/03/2023/%D9%85%D9%88%D9%82%D8%B9-%D8%A7%D9%84%D8%B4%D8%B1%D9%82-%D9%8A%D9%86%D8%B4%D8%B1-%D8%A3%D8%B3%D9%85%D8%A7%D8%A1-%D8%A7%D9%84%D9%81%D8%A7%D8%A6%D8%B2%D9%8A%D9%86-%D8%A8%D8%AC%D8%A7%D8%A6%D8%B2%D8%A9-%D8%A7%D9%84%D8%AA%D9%85%D9%8A%D8%B2-%D8%A7%D9%84%D8%B9%D9%84%D9%85%D9%8A", mention: true },
        { name: "الديوان الأميري", title: "سمو الأمير يرعى حفل جائزة يوم التميز العلمي في دورتها السادسة عشرة", url: "https://www.diwan.gov.qa/briefing-room/news/activities-and-occasions/2023/march/1/hh-the-amir-honors-the-winners-of-education-excellence-day", mention: false }
      ]
    },
    {
      id: "fsc-2023", type: "award", highlight: true,
      title: "أفضل مبتكر — فئة الناشئين",
      sub: "مسابقة تحدي علوم المستقبل 2023 · الإمارات",
      date: "2023-02",
      text: "فازت سارة مع زميلتها ميرا الكعبي، عضوتي النادي العلمي القطري، بجائزة أفضل مبتكر عن مشروع «خطوة نحو الأمان»: حذاء ذكي مزوّد بحساسات ونظام تحديد مواقع، يقيس نبض القلب والحرارة ويرسلها برسائل نصية للأهل، مع تطبيق يتيح لمقدّمي الرعاية متابعة من يرتديه. «أهدي فوزي لسمو الأمير، فلا أنسى قوله: قطر تستحق الأفضل من أبنائها».",
      img: "assets/posts/cvaz9fisufq.jpg", tracks: [],
      press: [
        { name: "Gulf Times", title: "Two Qatar Scientific Club students win Best Innovator Award at Future Science Challenge", url: "https://gulf-times.com/story/656411/qu-celebrates-qatar-math-day/amp", mention: true, lang: "en" },
        { name: "Qatar Living", title: "Two Qatari students win Best Innovator award at UAE's Future Science Challenge", url: "https://www.qatarliving.com/en/article/two-qatari-students-win-best-innovator-award-uaes-future-science-challenge", mention: true, lang: "en" }
      ]
    },
    {
      id: "sos-2024", type: "media", highlight: true,
      title: "مشاركة في برنامج «نجوم العلوم»",
      sub: "حذاء ذكي لذوي التوحد · الصف السابع",
      date: "2024-10",
      text: "شاركت سارة مع زميلتها ميرا الكعبي في برنامج نجوم العلوم من مؤسسة قطر بابتكار حذاء ذكي يلبّي الاحتياجات الحسية لذوي التوحد ويراقب العلامات الحيوية مثل نبض القلب وحرارة الجسم. «قبولي في نجوم العلوم رغم صغر سني عزّز ثقتي بنفسي».",
      img: "", icon: "⭐", tracks: ["stars-of-science"],
      press: [
        { name: "The Peninsula", title: "Seventh grade girls shine in QF's Stars of Science", url: "https://thepeninsulaqatar.com/article/01/10/2024/seventh-grade-girls-shine-in-qfs-stars-of-science", mention: true, lang: "en" },
        { name: "Qatar Tribune", title: "7th grade girls shine in QF's Stars of Science", url: "https://qatar-tribune.com/article/142706/nation/7th-grade-girls-shine-in-qfs-stars-of-science", mention: true, lang: "en" }
      ]
    },
    {
      id: "wise-2025", type: "media",
      title: "ضمن متحدثي قمة WISE للابتكار في التعليم",
      sub: "مؤسسة قطر",
      date: "2025-11",
      text: "أُدرجت سارة ضمن متحدثي القمة العالمية للابتكار في التعليم (WISE) بوصفها مبتكرة قطرية شابة، مع التعريف بابتكاريها: جهاز Gluco Meter لقياس السكر عبر تحليل النَّفَس دون وخز، وحذاء STEP الذكي لدعم أطفال التوحد وكبار السن من مرضى الزهايمر.",
      img: "", icon: "🎤", tracks: [],
      press: [
        { name: "WISE — مؤسسة قطر", title: "Sara Al Dosari — صفحة المتحدثة", url: "https://wise-qatar.org/biography/sara-al-dosari/", mention: true, lang: "en" }
      ]
    },
    {
      id: "sash-2025", type: "award", highlight: true,
      title: "جائزة وشاح قطر التطوعي — شهر ديسمبر",
      sub: "وزارة الثقافة · مركز قطر التطوعي",
      date: "2025-08",
      text: "حصلت سارة على جائزة وشاح قطر التطوعي عن شهر ديسمبر تقديرًا لعطائها التطوعي، وكُرّم الفائزون في حفل بمقر وزارة الثقافة. «التطوع بالنسبة لي يصنع الإنسان قبل أن يصنع الأثر، وكل ساعة تطوع قضيتها كانت فرصة للتعلم والنمو وبذل الخير».",
      img: "assets/posts/doglm2eikq1.jpg", gallery: ["assets/posts/dogiqwhjate.jpg"],
      tracks: ["volunteer", "ajial"],
      press: [
        { name: "وكالة الأنباء القطرية (قنا)", title: "وزير الثقافة يكرم الفائزين بجائزة وشاح قطر التطوعي 2025", url: "https://qna.org.qa/ar-QA/News-Area/News/2025-8/30/%D9%88%D8%B2%D9%8A%D8%B1-%D8%A7%D9%84%D8%AB%D9%82%D8%A7%D9%81%D8%A9-%D9%8A%D9%83%D8%B1%D9%85-%D8%A7%D9%84%D9%81%D8%A7%D9%8A%D8%B2%D9%8A%D9%86-%D8%A8%D8%AC%D8%A7%D9%8A%D8%B2%D8%A9-%D9%88%D8%B4%D8%A7%D8%AD-%D9%82%D8%B7%D8%B1-%D8%A7%D9%84%D8%AA%D8%B7%D9%88%D8%B9%D9%8A-2025", mention: false },
        { name: "The Peninsula", title: "Winners of Qatar Volunteer Shield Award honoured", url: "https://thepeninsulaqatar.com/article/31/08/2025/winners-of-qatar-volunteer-shield-award-honoured", mention: false, lang: "en" }
      ]
    },
    {
      id: "qlife-2026", type: "media",
      title: "شخصية ملهمة في يوم الأرض العالمي",
      sub: "منصة Q Life",
      date: "2026-04",
      text: "احتفاءً بيوم الأرض العالمي، قدّمت منصة Q Life سارة صوتًا شابًا يقود الاستدامة في الدوحة ويلهم المجتمع للتغيير.",
      img: "assets/posts/dxb4zgqin_d.jpg", tracks: []
    },
    {
      id: "ajial-values-2026", type: "media",
      title: "برنامج «سفراء القيم» — حلقة قيمة الإحسان",
      sub: "مركز أجيال التربوي",
      date: "2026-02",
      text: "تحدّثت سارة بصفتها سفيرة لمركز أجيال التربوي عن قيمة الإحسان: أن نتقن العمل، ونُخلص النية، ونراقب الله في السر قبل العلن.",
      img: "assets/posts/dvl7f_xjamp.jpg", tracks: ["ajial"]
    },
    {
      id: "ajial-forum-2026", type: "activity",
      title: "الملتقى السنوي لأولياء الأمور",
      sub: "أكاديمية قطر الخور · مع مركز أجيال التربوي",
      date: "2026-01",
      text: "مشاركة ضمن سفراء مركز أجيال التربوي في الملتقى السنوي لأولياء الأمور، تعزيزًا لجسور التعاون بين الأسرة والمؤسسة التربوية في تنشئة جيل واثق وواعٍ بقيمه.",
      img: "assets/posts/dt71dhadq01.jpg", tracks: ["ajial"]
    },
    {
      id: "empower-2025", type: "activity",
      title: "مؤتمر إمباور الشبابي 2025",
      sub: "مشروع «مستقبل أخضر»",
      date: "2025-10",
      text: "شاركت سارة بمشروع «مستقبل أخضر» متحدثةً عن دور الذكاء الاصطناعي في حماية البيئة، وكيف يمكن للتقنية أن تكون أداة لبناء عالم أكثر استدامة.",
      img: "assets/posts/dqpiqwade_y.jpg", tracks: []
    },
    {
      id: "fec-2025", type: "volunteer",
      title: "فعالية «أسرتي.. بصمة للاستدامة»",
      sub: "مركز أصدقاء البيئة · وزارة الرياضة والشباب",
      date: "2025-10",
      text: "شاركت سارة مع المبادرين البيئيين والمتطوعين في يوم عائلي جمع بين المتعة والمعرفة لنشر الوعي البيئي، ضمن فعاليات يوم البيئة العربي.",
      img: "assets/posts/dqcgmq5il5z.jpg", gallery: ["assets/posts/dp8miqajdsh.jpg"],
      tracks: ["volunteer", "waste-to-wealth"]
    },
    {
      id: "dana-2025", type: "volunteer",
      title: "تقديم حفل مركز الدانة للفتيات 2025",
      sub: "الحفل الختامي لصيف الدانة · وزارة الرياضة والشباب",
      date: "2025-08",
      text: "تشرّفت سارة بتقديم الحفل الختامي وإدارة فقراته، في حصاد للبرامج الصيفية التي عكست دور الفتيات في الإبداع والإنجاز.",
      img: "assets/posts/dnifjpcq70j.jpg", gallery: ["assets/posts/dnlnn2ti2bh.jpg"],
      tracks: ["volunteer"]
    },
    {
      id: "doha2036-2025", type: "activity",
      title: "رسالة دعم لملف ترشح الدوحة لأولمبياد 2036",
      sub: "سفراء مركز أجيال التربوي",
      date: "2025-07",
      text: "رسالة حب ودعم من سفراء مركز أجيال التربوي لملف ترشح قطر لاستضافة دورة الألعاب الأولمبية 2036.",
      img: "assets/posts/dmncc48n_1s.jpg", tracks: ["ajial"]
    },

    /* —— مبادرة ثروة من النفايات —— */
    {
      id: "w2w-recap-2025", type: "activity",
      title: "أدوات معاد تدويرها… وأيادٍ شابة تصنع الأثر",
      sub: "مبادرة ثروة من النفايات",
      date: "2025-05",
      text: "حصاد ورش المبادرة: أدوات معاد تدويرها وأفكار شغوفة، وشكر لكل من ساهم في نشر رسالة الاستدامة.",
      img: "assets/posts/dj1zalsiuar.jpg", tracks: ["waste-to-wealth", "volunteer"]
    },
    {
      id: "w2w-daayen-2025", type: "activity",
      title: "ورشة ميدانية: من النفايات الإلكترونية إلى دوائر كهربائية",
      sub: "بالتعاون مع بلدية الظعاين ومدرسة الظعاين الابتدائية والإعدادية للبنات",
      date: "2025-05",
      text: "نفّذت المبادرة ورشة ميدانية علّمت فيها الطالبات تحويل النفايات الإلكترونية إلى دوائر كهربائية قابلة للتشغيل، بخطوات عملية تجمع التوعية البيئية بالتطبيق الفني.",
      img: "assets/posts/djrqyc_oa3a.jpg", tracks: ["waste-to-wealth", "volunteer"]
    },
    {
      id: "w2w-academyati-2025", type: "activity",
      title: "لقاء توعوي مع طلاب مدرسة أكاديميتي",
      sub: "مبادرة ثروة من النفايات",
      date: "2025-04",
      text: "لقاء لنشر الوعي بأهمية الحفاظ على النفايات الإلكترونية وإعادة استخدامها بمسؤولية، وغرس فكرة أن «كل نفاية قد تكون بداية لثروة جديدة».",
      img: "assets/posts/djcrxizarmv.jpg", tracks: ["waste-to-wealth", "volunteer"]
    },
    {
      id: "w2w-support-2024", type: "activity",
      title: "إشادة بجهود سارة وميرا بدعم سيشور وأوريدو",
      sub: "مبادرة ثروة من النفايات",
      date: "2024-10",
      text: "إشادة بعمل سارة وزميلتها ميرا ضمن المبادرة، وبدعم Seashore وOoredoo في تحويل أفكار الطالبات إلى واقع.",
      img: "assets/posts/dbjhvsxm4oh.jpg", tracks: ["waste-to-wealth", "seashore"]
    },
    {
      id: "w2w-renewable-2024", type: "activity",
      title: "نحو طاقة متجددة: فلسفة شعار المبادرة",
      sub: "أسبوع الاستدامة",
      date: "2024-10",
      text: "انطلاقًا من فكرة الطاقة المتجددة وُلدت فلسفة شعار «ثروة من النفايات».",
      img: "assets/posts/dbcqxf1usgo.jpg", tracks: ["waste-to-wealth", "seashore"]
    },
    {
      id: "w2w-launch-2024", type: "activity", milestone: "التأسيس",
      title: "انطلاق حملة «ثروة من النفايات»",
      sub: "أسبوع الاستدامة",
      date: "2024-09",
      text: "انطلقت الحملة لمواجهة مشكلة النفايات الإلكترونية المتزايدة في قطر عبر خمسة أهداف: تشجيع إعادة التدوير، ونشر الوعي بالاستدامة، وتحويل التفكير الاستهلاكي إلى تفكير منتج، وحماية البيئة القطرية، وضمان استدامة الموارد.",
      img: "assets/posts/dagek9ig5bj.jpg", tracks: ["waste-to-wealth"]
    }
  ],

  /* سطر الإفصاح عن الأدوات */
  aiNote: "صُمّمت مواقع المشاريع بمساعدة أدوات الذكاء الاصطناعي."
};
