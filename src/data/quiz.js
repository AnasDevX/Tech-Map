// اختبار "اكتشف مسارك": 10 أسئلة عن الاهتمامات وطبيعة العمل
// كل خيار: text, trait (صفة تُستخدم في شرح سبب الترشيح), w (أوزان المسارات)

export const quiz = [
  {
    q: 'أي نشاط يجذبك أكثر في وقت فراغك؟',
    options: [
      { text: 'تصميم شيء جميل أو ترتيب صفحة بشكل أنيق', trait: 'تهتم بالشكل وتجربة الاستخدام', w: { 'ui-ux': 3, frontend: 2, mobile: 1 } },
      { text: 'حل الألغاز والمسائل المنطقية', trait: 'تستمتع بحل المشكلات المنطقية', w: { 'software-engineering': 2, backend: 2, cybersecurity: 1, ai: 1 } },
      { text: 'تتبع الأرقام والإحصاءات (رياضة، أسعار، متابعين)', trait: 'تنجذب للأرقام والأنماط', w: { 'data-analytics': 3, 'data-science': 2, 'machine-learning': 1 } },
      { text: 'تفكيك الأجهزة أو تركيب القطع الإلكترونية', trait: 'تحب العمل مع الأجهزة والعتاد', w: { iot: 3, networking: 2 } },
    ],
  },
  {
    q: 'لو طُلب منك تحسين خدمة تستخدمها، من أين تبدأ؟',
    options: [
      { text: 'أسأل المستخدمين ماذا يزعجهم', trait: 'تبدأ من احتياج الناس', w: { 'ui-ux': 3, 'software-testing': 1 } },
      { text: 'أنظر في البيانات لأعرف أين المشكلة', trait: 'تعتمد على البيانات في القرار', w: { 'data-analytics': 3, 'data-science': 2 } },
      { text: 'أبحث عن الخطوات المتكررة وأجعلها تلقائية', trait: 'تكره التكرار وتحب الأتمتة', w: { automation: 3, devops: 2, 'ai-agents': 1 } },
      { text: 'أتأكد أنها آمنة ولا تسرّب البيانات', trait: 'تفكر في المخاطر والحماية', w: { cybersecurity: 3, cloud: 1 } },
    ],
  },
  {
    q: 'أي نتيجة تشعرك بالإنجاز أكثر؟',
    options: [
      { text: 'شاشة أو تطبيق يستخدمه الناس فعلًا', trait: 'تريد أن ترى أثر عملك مباشرة', w: { frontend: 2, mobile: 3, fullstack: 2 } },
      { text: 'نظام يعمل بثبات خلف الكواليس لآلاف المستخدمين', trait: 'تقدّر الأنظمة الموثوقة', w: { backend: 3, devops: 2, cloud: 2 } },
      { text: 'نموذج ذكي يتنبأ أو يفهم الصور والنصوص', trait: 'متحمس للأنظمة الذكية', w: { ai: 3, 'machine-learning': 2, 'deep-learning': 2, 'computer-vision': 1 } },
      { text: 'لعبة ممتعة يلعبها أصدقائي', trait: 'تحب الإبداع والترفيه', w: { 'game-dev': 4 } },
    ],
  },
  {
    q: 'ما علاقتك بالرياضيات؟',
    options: [
      { text: 'أحبها وأستمتع بها', trait: 'مرتاح مع الرياضيات', w: { 'machine-learning': 2, 'deep-learning': 3, 'data-science': 2, ai: 2 } },
      { text: 'مقبولة إذا كان لها تطبيق واضح', trait: 'تتقبل الرياضيات التطبيقية', w: { 'data-analytics': 1, 'computer-vision': 1, 'game-dev': 1, backend: 1 } },
      { text: 'أفضّل تجنبها قدر الإمكان', trait: 'تفضل العمل العملي على النظري', w: { 'ui-ux': 2, frontend: 2, 'software-testing': 1, automation: 1, networking: 1 } },
    ],
  },
  {
    q: 'كيف تفضل أن يكون يوم عملك؟',
    options: [
      { text: 'تركيز عميق على كتابة الكود', trait: 'تحب التركيز العميق في البرمجة', w: { backend: 2, 'software-engineering': 2, 'game-dev': 1, 'data-engineering': 1 } },
      { text: 'تحليل وتحقيق واكتشاف ما خفي', trait: 'تمتلك عقلية المحقق', w: { cybersecurity: 3, 'data-analytics': 1, 'software-testing': 2 } },
      { text: 'تواصل مع الناس وفهم احتياجاتهم', trait: 'اجتماعي وتحب الفهم والتواصل', w: { 'ui-ux': 3, 'data-analytics': 1, automation: 1 } },
      { text: 'تجربة أدوات وتقنيات جديدة باستمرار', trait: 'فضولي تجاه التقنيات الجديدة', w: { 'generative-ai': 3, 'ai-agents': 2, 'vibe-coding': 2 } },
    ],
  },
  {
    q: 'أي سؤال يثير فضولك أكثر؟',
    options: [
      { text: 'كيف يصل الإنترنت إلى جوالي؟', trait: 'تتساءل كيف تتصل الأنظمة', w: { networking: 3, cloud: 2, iot: 1 } },
      { text: 'كيف يكتب المساعد الذكي إجابات تشبه البشر؟', trait: 'تتساءل عن عقل الآلة', w: { 'generative-ai': 3, ai: 2, 'deep-learning': 1 } },
      { text: 'كيف يُخترق حساب شخص ما؟', trait: 'تتساءل عن الهجمات والثغرات', w: { cybersecurity: 4 } },
      { text: 'كيف تُبنى التطبيقات التي أستخدمها يوميًا؟', trait: 'تتساءل كيف تُبنى البرمجيات', w: { fullstack: 2, mobile: 2, frontend: 1, 'software-engineering': 1 } },
    ],
  },
  {
    q: 'لو كان لديك مشروع تخرج، أي فكرة تختار؟',
    options: [
      { text: 'نظام يحلل صور الأشعة أو الكاميرات', trait: 'تهتم بتطبيقات الرؤية الذكية', w: { 'computer-vision': 4, 'deep-learning': 2 } },
      { text: 'منصة إلكترونية متكاملة لخدمة الطلاب', trait: 'تحب بناء منتجات متكاملة', w: { fullstack: 3, backend: 1, frontend: 1 } },
      { text: 'لوحة معلومات تكشف أنماطًا في بيانات حقيقية', trait: 'تحب استخراج المعنى من البيانات', w: { 'data-analytics': 3, 'data-science': 2, 'data-engineering': 1 } },
      { text: 'جهاز ذكي يراقب المنزل أو المزرعة', trait: 'تحب ربط البرمجة بالعالم المادي', w: { iot: 4, networking: 1 } },
    ],
  },
  {
    q: 'ما الذي يزعجك أكثر في التطبيقات؟',
    options: [
      { text: 'التصميم المربك وصعوبة إيجاد الأزرار', trait: 'تلاحظ مشكلات الاستخدام', w: { 'ui-ux': 3, frontend: 2 } },
      { text: 'الأخطاء والتعليق المفاجئ', trait: 'تهتم بالجودة والاستقرار', w: { 'software-testing': 3, 'software-engineering': 1, devops: 1 } },
      { text: 'البطء وانقطاع الخدمة', trait: 'تهتم بالأداء والتوافر', w: { devops: 2, cloud: 2, backend: 2 } },
      { text: 'المهام التي تحتاج خطوات يدوية كثيرة', trait: 'ترى فرص الأتمتة في كل مكان', w: { automation: 3, 'ai-agents': 2 } },
    ],
  },
  {
    q: 'كيف تتعلم شيئًا جديدًا عادةً؟',
    options: [
      { text: 'أجرب مباشرة وأتعلم من الأخطاء', trait: 'تتعلم بالتجربة السريعة', w: { 'vibe-coding': 2, frontend: 1, 'game-dev': 1, automation: 1 } },
      { text: 'أفهم النظرية أولًا ثم أطبق', trait: 'تحب الفهم العميق قبل التطبيق', w: { 'machine-learning': 2, 'deep-learning': 1, 'software-engineering': 2, networking: 1 } },
      { text: 'أتبع خطوات منظمة ومنهجًا واضحًا', trait: 'تحب المنهجية والتنظيم', w: { cloud: 2, networking: 1, 'software-testing': 1, 'data-engineering': 1 } },
    ],
  },
  {
    q: 'أي بيئة عمل تتخيل نفسك فيها؟',
    options: [
      { text: 'شركة ناشئة تبني منتجًا جديدًا بسرعة', trait: 'تحب الحركة السريعة وبناء المنتجات', w: { fullstack: 2, mobile: 2, 'vibe-coding': 2, 'generative-ai': 1 } },
      { text: 'جهة حكومية أو بنك يحمي أنظمة حساسة', trait: 'تقدّر الاستقرار والمسؤولية', w: { cybersecurity: 2, cloud: 1, networking: 2, 'data-engineering': 1 } },
      { text: 'فريق بحث أو مختبر ذكاء اصطناعي', trait: 'يجذبك البحث والابتكار', w: { 'deep-learning': 2, ai: 2, 'computer-vision': 1, 'machine-learning': 1 } },
      { text: 'فريق منتج يتعاون فيه المصمم والمطور', trait: 'تحب العمل بين التصميم والتقنية', w: { 'ui-ux': 2, frontend: 2, 'software-testing': 1 } },
    ],
  },
];
