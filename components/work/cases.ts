// One page for each project. Every line was checked against the project's own code on 2026-12-24.
export type Words = {
  name: string; title: string; description: string; h1: string; lead: string;
  facts: [string, string][]; parts: [string, string][];
};
export type Case = {
  slug: string; look: "voice" | "code" | "site" | "audit"; tone: string; shot?: string; live?: string; code?: string;
  about: Record<string, unknown>; en: Words; ar: Words;
};

export const CASES: Case[] = [
  {
    slug: "minibroker-ai", look: "voice", tone: "mint",
    about: { "@type": "CreativeWork" },
    en: {
      name: "MiniBroker AI",
      title: "MiniBroker AI: WhatsApp Assistant for Brokers | Kareem Amged",
      description: "How I built MiniBroker AI, an assistant that turns a property broker's Arabic voice note into a checked client card, with follow-ups ready each morning.",
      h1: "A voice note goes in. A client card comes out.",
      lead: "MiniBroker AI is my own product for property brokers. The broker talks after a call, in everyday Arabic. The client is on file before the next one starts.",
      facts: [["Kind", "My own product"], ["Listens to", "Egyptian and Gulf Arabic, Arabic typed in Latin letters, and English"], ["Works on", "WhatsApp and Telegram"], ["Built with", "Python, FastAPI, speech to text, two LLM providers"]],
      parts: [
        ["What the broker does", "Nothing new. After a call or a viewing, the broker sends a voice note, the way they would to a colleague. There is no form to fill in and no app to open."],
        ["What it picks out", "The client's name and number. The budget, its currency, and whether it is cash or installments. The type of property, the area, the bedrooms, and limits such as no ground floor. It also catches the next step and turns a word like \"Thursday\" into a real date. If the client says a relative is looking too, that is saved as a second lead."],
        ["When the AI gets it wrong, or goes down", "Every answer is checked against a fixed schema before it is saved, with extra checks on names and currencies. If the first AI provider fails, the request goes to a second one. If both are down, plain rules read the text, so the broker still gets a card."],
        ["The next morning", "At nine, the broker gets one message with the follow-ups of the day. Each one has the client's number and a WhatsApp message ready to send. The broker reads it, changes what they like, and sends it."],
        ["How I picked the models", "I tested three speech to text setups and several language models on real Arabic phrases, then kept the ones that understood them."],
      ],
    },
    ar: {
      name: "MiniBroker AI",
      title: "MiniBroker AI: مساعد واتساب لوسطاء العقارات | كريم أمجد",
      description: "كيف بنيت MiniBroker AI، مساعد يحوّل الرسالة الصوتية من وسيط العقارات إلى بطاقة عميل مراجَعة، ومعها متابعات جاهزة كل صباح.",
      h1: "رسالة صوتية تدخل، وبطاقة عميل تطلع.",
      lead: "MiniBroker AI منتجي الخاص لوسطاء العقارات. يتكلم الوسيط بعد المكالمة بلهجته العادية، فيكون العميل مسجلًا قبل المكالمة التالية.",
      facts: [["النوع", "منتجي الخاص"], ["يفهم", "المصرية والخليجية، والعربية المكتوبة بحروف إنجليزية، والإنجليزية"], ["يعمل على", "واتساب وتيليجرام"], ["مبني بـ", "Python وFastAPI وتحويل الصوت إلى نص ومزودين للنماذج اللغوية"]],
      parts: [
        ["الوسيط بيعمل إيه؟", "لا شيء جديد. بعد المكالمة أو المعاينة يرسل رسالة صوتية كما يرسلها إلى زميله. لا نموذج يملؤه، ولا تطبيق يفتحه."],
        ["بيلقط إيه من الكلام؟", "اسم العميل ورقمه. الميزانية وعملتها، وهل هي كاش أم أقساط. نوع العقار والمنطقة وعدد الغرف، والشروط مثل رفض الدور الأرضي. ويلتقط الخطوة التالية أيضًا، ويحوّل كلمة مثل «الخميس» إلى تاريخ فعلي. وإذا ذكر العميل أن قريبًا له يبحث كذلك، حُفظ ذلك كفرصة ثانية."],
        ["ولو الذكاء الاصطناعي غلط أو وقع؟", "كل إجابة تُراجع على قالب ثابت قبل الحفظ، مع فحص إضافي للأسماء والعملات. إذا تعطل المزود الأول، انتقل الطلب إلى الثاني. وإذا توقف الاثنان، قرأت النص قواعد عادية، فلا يبقى الوسيط بلا بطاقة."],
        ["الصبح اللي بعده", "في التاسعة صباحًا تصل الوسيط رسالة واحدة بمتابعات اليوم، ومع كل متابعة رقم العميل ورسالة واتساب جاهزة. يقرؤها، ويعدّل ما يريد، ثم يرسلها بنفسه."],
        ["اخترت النماذج إزاي؟", "جرّبت ثلاث طرق لتحويل الصوت إلى نص، وعدة نماذج لغوية، على جمل عربية حقيقية، ثم أبقيت على ما فهمها."],
      ],
    },
  },
  {
    slug: "store-audit-tool", look: "audit", tone: "sand",
    about: { "@type": "CreativeWork" },
    en: {
      name: "Store audit tool",
      title: "Store Audit Tool: Finding Faults in Shops | Kareem Amged",
      description: "A Python and Playwright tool that opens an online store on a phone screen, finds a fault, measures it again and writes the report. 13 of the first 40 stores replied.",
      h1: "It shops like a customer, then writes down what broke.",
      lead: "I built this tool to look at online stores the way a buyer sees them: on a phone, on an average connection, with no patience.",
      facts: [["Kind", "My own tool"], ["Looks at", "Loading, images, tracking tags, contact details"], ["Built with", "Python and Playwright"], ["So far", "13 of the first 40 stores wrote back"]],
      parts: [
        ["A quick look first", "A fast pass takes a few seconds for each store. It drops the ones that do not need a full visit, and any store I have already checked."],
        ["Then a real visit", "The tool opens the store in a phone-sized browser with a slowed connection. It records which tracking tags really send something, weighs the heaviest images, notes when the main picture shows up, and keeps screenshots as proof."],
        ["Measured twice", "Every visit is repeated, and the report uses the reading that is kinder to the store. If I tell an owner their page is slow, it was slow on its best run."],
        ["What happened next", "I wrote to the owners about a real fault on their own page. Sending is paced, bad addresses are dropped, and the follow-ups stop when someone replies. 13 of the first 40 stores answered."],
      ],
    },
    ar: {
      name: "أداة فحص المتاجر",
      title: "أداة فحص المتاجر الإلكترونية | كريم أمجد",
      description: "أداة بـ Python وPlaywright تفتح المتجر الإلكتروني من شاشة جوال، وتجد العطل، وتقيسه مرة ثانية، ثم تكتب التقرير. رد 13 من أول 40 متجرًا.",
      h1: "بتتسوّق زي العميل، وتكتب إيه اللي عطل.",
      lead: "بنيت هذه الأداة لأرى المتجر كما يراه المشتري: من جوال، وعلى إنترنت متوسط، ومن غير صبر.",
      facts: [["النوع", "أداتي الخاصة"], ["تفحص", "سرعة الفتح والصور وأكواد التتبّع وبيانات التواصل"], ["مبنية بـ", "Python وPlaywright"], ["حتى الآن", "رد 13 من أول 40 متجرًا"]],
      parts: [
        ["نظرة سريعة الأول", "جولة أولى تأخذ ثواني لكل متجر، فتستبعد ما لا يحتاج إلى زيارة كاملة، وأي متجر فحصته من قبل."],
        ["بعدها زيارة بجد", "تفتح الأداة المتجر في متصفح بحجم الجوال وعلى إنترنت مُبطّأ. تسجّل أي أكواد التتبّع يرسل بيانات فعلًا، وتزن أثقل الصور، وتلاحظ متى تظهر الصورة الرئيسية، وتحتفظ بلقطات من الشاشة كدليل."],
        ["كل قياس مرتين", "تتكرر كل زيارة، ويأخذ التقرير القراءة الأفضل للمتجر. فإذا قلت لصاحب المتجر إن صفحته بطيئة، فقد كانت بطيئة في أحسن محاولة."],
        ["وحصل إيه؟", "كتبت إلى أصحاب المتاجر عن عطل حقيقي في صفحاتهم. الإرسال على مهل، والعناوين الخاطئة تُحذف، والمتابعة تتوقف عند أول رد. رد 13 من أول 40 متجرًا."],
      ],
    },
  },
  {
    slug: "rezgee", look: "site", tone: "mint", shot: "rezgee", live: "https://rezgee.com", code: "https://github.com/kareemxamged/Rezgee",
    about: { "@type": "WebSite", url: "https://rezgee.com" },
    en: {
      name: "Rezgee",
      title: "Rezgee: a Matrimony Platform in Two Languages | Kareem Amged",
      description: "How I built Rezgee, an Islamic matrimony platform in Arabic and English, with family accounts, live chat, identity checks and access rules inside the database.",
      h1: "A marriage platform that reads in both directions.",
      lead: "Rezgee is an Islamic matrimony platform, live in Arabic and English. People share very private things on it, so the first question was who can see what.",
      facts: [["Kind", "Full web platform, live"], ["Languages", "Arabic and English"], ["Built with", "React, TypeScript, Supabase"], ["Code", "Public on GitHub"]],
      parts: [
        ["Who can see what", "The rules live in the database, not only on the screen. Row Level Security decides which rows each person can read, so a mistake on one page does not open somebody else's profile. The code is public, so anyone can read the rules. The repository holds 59 migration files."],
        ["Family is part of it", "A member can link a family account, and the link needs approval first. A parent can take part without sharing one password between two people."],
        ["Checks before trust", "Members can upload documents to show who they are. An admin reviews them by hand, and the profile gets a badge. Two-factor login works for members and, separately, for admins."],
        ["Plans, payments and one admin panel", "Each paid plan has its own daily limits. There are two payment gateways, and bank transfer. Users, articles, plans and newsletters are all run from one admin panel."],
      ],
    },
    ar: {
      name: "رزقي",
      title: "رزقي: منصة زواج بالعربية والإنجليزية | كريم أمجد",
      description: "كيف بنيت رزقي، منصة زواج إسلامية بالعربية والإنجليزية، فيها حسابات للأهل ومحادثة مباشرة وتوثيق للهوية وقواعد صلاحيات داخل قاعدة البيانات.",
      h1: "منصة زواج بتتقري من الناحيتين.",
      lead: "رزقي منصة زواج إسلامية تعمل الآن بالعربية والإنجليزية. يشارك الناس عليها أشياء خاصة جدًا، فكان السؤال الأول: من يرى ماذا؟",
      facts: [["النوع", "منصة ويب كاملة تعمل الآن"], ["اللغات", "العربية والإنجليزية"], ["مبنية بـ", "React وTypeScript وSupabase"], ["الكود", "منشور على GitHub"]],
      parts: [
        ["مين يشوف إيه؟", "القواعد داخل قاعدة البيانات، وليست على الشاشة فقط. هي التي تحدد الصفوف التي يقرؤها كل شخص، فلا يفتح خطأ في صفحة واحدة ملفَّ شخص آخر. والكود منشور، فيستطيع أي أحد قراءة القواعد. وفي المستودع 59 ملف ترحيل."],
        ["الأهل جزء من الموضوع", "يستطيع العضو أن يربط حسابًا للأهل، ويحتاج الربط إلى موافقة أولًا. وهكذا يشارك الأب أو الأم من غير كلمة مرور واحدة بين شخصين."],
        ["نتأكد الأول", "يرفع العضو مستندات تثبت هويته، ويراجعها مشرف بنفسه، ثم تظهر على الملف علامة توثيق. والدخول بخطوتين متاح للأعضاء، وللمشرفين بشكل منفصل."],
        ["باقات ودفع ولوحة واحدة", "لكل باقة مدفوعة حدودها اليومية. وهناك بوابتا دفع، وتحويل بنكي. أما المستخدمون والمقالات والباقات والنشرات فتُدار كلها من لوحة واحدة."],
      ],
    },
  },
  {
    slug: "sh-bakhoor", look: "site", tone: "deep", shot: "sh-bakhoor", live: "https://shbkhur.com", code: "https://github.com/kareemxamged/shbakhur",
    about: { "@type": "WebSite", url: "https://shbkhur.com" },
    en: {
      name: "SH Bakhoor & Perfumes",
      title: "SH Bakhoor: an Arabic Store in Next.js | Kareem Amged",
      description: "How I built SH Bakhoor & Perfumes, a live Arabic online store in Next.js and Supabase: orders that appear live, printable shipping labels and alerts on Telegram.",
      h1: "An incense shop, from the first click to the shipping label.",
      lead: "SH Bakhoor & Perfumes is a live store for a Saudi incense and perfume brand. I built it from scratch, in Arabic, with the owner's dashboard behind it.",
      facts: [["Kind", "Online store, live"], ["Market", "Saudi Arabia"], ["Built with", "Next.js, React, Supabase"], ["Code", "Public on GitHub"]],
      parts: [
        ["The shop", "Written and laid out from right to left from day one. Search shows results as you type, the cart takes discount codes, and the delivery fee is whatever the owner sets."],
        ["The orders", "A new order appears on the dashboard the moment it is placed, and an alert goes to Telegram. The owner can change its status, edit it, or enter a phone order by hand."],
        ["The parcel", "Every order can print an invoice and a shipping label with a barcode, sized for label paper."],
        ["The words and pictures", "Products, categories, discounts, the home page and the search titles are edited from the dashboard, so changing a banner does not need a developer."],
      ],
    },
    ar: {
      name: "SH للبخور",
      title: "متجر SH للبخور: متجر عربي بـ Next.js | كريم أمجد",
      description: "كيف بنيت متجر SH للبخور بـ Next.js وSupabase: طلبات تظهر لحظة وصولها، وبوالص شحن للطباعة، وتنبيهات تصل على تيليجرام.",
      h1: "متجر بخور، من أول ضغطة لبوليصة الشحن.",
      lead: "SH للبخور متجر يعمل الآن لعلامة سعودية. بنيته من الصفر بالعربية، ومعه لوحة التحكم التي يعمل عليها صاحبه.",
      facts: [["النوع", "متجر إلكتروني يعمل الآن"], ["السوق", "السعودية"], ["مبني بـ", "Next.js وReact وSupabase"], ["الكود", "منشور على GitHub"]],
      parts: [
        ["المتجر", "مكتوب ومرتب من اليمين إلى اليسار من أول يوم. البحث يعرض النتائج أثناء الكتابة، والسلة تقبل أكواد الخصم، ورسوم التوصيل يحددها صاحب المتجر."],
        ["الطلبات", "يظهر الطلب الجديد في اللوحة لحظة وصوله، ويصل تنبيه على تيليجرام. ويستطيع صاحب المتجر تغيير حالته أو تعديله، أو إدخال طلب جاءه بالهاتف."],
        ["الشحنة", "لكل طلب فاتورة وبوليصة شحن عليها باركود، بمقاس ورق الملصقات."],
        ["الكلام والصور", "المنتجات والأقسام والخصومات والصفحة الرئيسية وعناوين البحث تُعدّل كلها من اللوحة، فتغيير بانر لا يحتاج إلى مبرمج."],
      ],
    },
  },
  {
    slug: "hashousha-bakery", look: "site", tone: "rose", shot: "hashousha-bakery", live: "https://hshosha.com",
    about: { "@type": "WebSite", url: "https://hshosha.com" },
    en: {
      name: "Hashousha Bakery",
      title: "Hashousha Bakery: an Arabic Store in Riyadh | Kareem Amged",
      description: "How I built the online store of Hashousha, a babka bakery in Riyadh: ordering on a phone, cash on delivery, a live kitchen board and one dashboard for the owner.",
      h1: "Fresh babka, ordered from a phone.",
      lead: "Hashousha is a bakery in Riyadh that makes babka and pastries. I built its store from scratch for people ordering with one hand, and a kitchen working with two.",
      facts: [["Kind", "Online store, live"], ["City", "Riyadh"], ["Built with", "React, TypeScript, Supabase"], ["Payment", "On delivery, or by bank transfer"]],
      parts: [
        ["Ordering", "People pick their district from a list of Riyadh neighbourhoods, and the phone number is checked before the order goes in. They pay at the door by card or cash, or by bank transfer. A small bar shows how far the basket is from free delivery."],
        ["The kitchen", "A new order rings in the kitchen and appears on a board. It moves from new to preparing, ready, on the way and delivered. When something runs out, it is switched off from the same screen."],
        ["The owner", "Products, discounts, reviews, customers and orders are in one dashboard. So are the words and pictures of the shop, and the title each page shows in search."],
      ],
    },
    ar: {
      name: "مخبوزات هشوشة",
      title: "متجر هشوشة: مخبوزات في الرياض | كريم أمجد",
      description: "كيف بنيت متجر هشوشة للبابكا والمخبوزات في الرياض: طلب من الجوال، ودفع عند الاستلام، ولوحة مباشرة للمطبخ، ولوحة واحدة لصاحب المتجر.",
      h1: "بابكا طازة، بتتطلب من الموبايل.",
      lead: "هشوشة مخبز في الرياض يصنع البابكا والمخبوزات. بنيت متجره من الصفر لمن يطلب بيد واحدة، ولمطبخ يعمل بيدين.",
      facts: [["النوع", "متجر إلكتروني يعمل الآن"], ["المدينة", "الرياض"], ["مبني بـ", "React وTypeScript وSupabase"], ["الدفع", "عند الاستلام أو بتحويل بنكي"]],
      parts: [
        ["الطلب", "يختار العميل حيّه من قائمة أحياء الرياض، ويُراجَع رقم الجوال قبل إرسال الطلب. ويدفع عند الاستلام شبكة أو كاش، أو بتحويل بنكي. وشريط صغير يوضح كم بقي على التوصيل المجاني."],
        ["المطبخ", "يرنّ الطلب الجديد في المطبخ ويظهر على لوحة، ثم ينتقل من جديد إلى قيد التحضير فجاهز فجاري التوصيل فتم التوصيل. وإذا نفد صنف، أُوقف من الشاشة نفسها."],
        ["صاحب المتجر", "المنتجات والخصومات والتقييمات والعملاء والطلبات في لوحة واحدة. ومعها كلام المتجر وصوره، والعنوان الذي يظهر لكل صفحة في البحث."],
      ],
    },
  },
  {
    slug: "repopulse-ai", look: "code", tone: "deep",
    about: { "@type": "CreativeWork" },
    en: {
      name: "RepoPulse AI",
      title: "RepoPulse AI: Code Review That Hides Secrets | Kareem Amged",
      description: "How I built RepoPulse AI, a code review product that masks secrets before the model sees the code and proves with tests that customers stay apart.",
      h1: "The keys come out before the AI looks in.",
      lead: "RepoPulse AI is my own product. When code is pushed to GitHub, it cleans the change, hides the secrets, and turns what is left into a review a manager can read.",
      facts: [["Kind", "My own product"], ["Reads", "Pushes on GitHub"], ["Built with", "Python, FastAPI, Supabase, LLM APIs"], ["Tests", "81 automated tests, all passing"]],
      parts: [
        ["From a push to a review", "GitHub sends a message for each push. The signature is checked before a single line is read, and a message that arrives twice is handled once."],
        ["What is taken out first", "Lock files, minified bundles and vendor folders are dropped. They cost money to read and say nothing. Then live payment keys, GitHub tokens and private keys are replaced with a marker."],
        ["Two customers, one database", "Row Level Security is switched on and forced for every table. The tests then try to get around it. One customer asks for another's repositories, opens another's reports, or tries to give themselves a higher role. Each attempt has to fail."],
      ],
    },
    ar: {
      name: "RepoPulse AI",
      title: "RepoPulse AI: مراجعة كود تخفي المفاتيح | كريم أمجد",
      description: "كيف بنيت RepoPulse AI، منتج لمراجعة الكود يخفي المفاتيح السرية قبل أن يراها النموذج، واختبارات تثبت أن بيانات العملاء منفصلة.",
      h1: "المفاتيح تطلع، وبعدين الذكاء الاصطناعي يبص.",
      lead: "RepoPulse AI منتجي الخاص. عند رفع كود جديد على GitHub، ينظّف التعديل، ويخفي المفاتيح، ويحوّل الباقي إلى مراجعة يفهمها المدير.",
      facts: [["النوع", "منتجي الخاص"], ["يقرأ", "التعديلات المرفوعة على GitHub"], ["مبني بـ", "Python وFastAPI وSupabase ونماذج لغوية"], ["الاختبارات", "81 اختبارًا آليًا، كلها ناجحة"]],
      parts: [
        ["من رفع الكود للمراجعة", "يرسل GitHub رسالة مع كل رفع. يُراجَع توقيعها قبل قراءة سطر واحد، والرسالة التي تصل مرتين تُعالج مرة واحدة."],
        ["إيه اللي بيتشال الأول؟", "ملفات القفل والملفات المضغوطة ومجلدات المكتبات تُستبعد، فقراءتها تكلف مالًا ولا تفيد. ثم تُستبدل مفاتيح الدفع ومفاتيح GitHub والمفاتيح الخاصة بعلامة."],
        ["عميلين وقاعدة بيانات واحدة", "قواعد الصلاحيات مفعّلة وإجبارية على كل جدول، ثم تحاول الاختبارات الالتفاف عليها. عميل يطلب مستودعات عميل آخر، أو يفتح تقاريره، أو يرفع صلاحيته بنفسه. وكل محاولة يجب أن تفشل."],
      ],
    },
  },
];
