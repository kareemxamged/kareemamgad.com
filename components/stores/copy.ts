// All copy for the /stores page, Arabic first. English mirrors the same keys.
// Rules: no prices, no client names without permission, no unverified result numbers.

export type Lang = "ar" | "en";
export type ExampleId = "ad404" | "sizes" | "rawkey" | "whatsapp" | "shift";

export const CONTACT = {
  whatsappNumber: "201014320839",
  whatsappDisplay: "+20 101 432 0839",
  email: "kareem@kareemamgad.com",
};

const ar = {
  meta: {
    title: "فحص وإصلاح صفحات إعلانات المتاجر | كريم أمجد",
    description:
      "نفحص رحلة إعلانك كاملة على الجوال: الإعلان، وصفحة المنتج، والتتبع. ونصلح ما يمنع العميل من الشراء في متاجر سلة وزد وShopify. الفحص الأول مجاني.",
  },
  nav: {
    brand: "كريم أمجد",
    section: "المتاجر",
    links: [
      { href: "#journey", label: "ماذا نفحص" },
      { href: "#examples", label: "أمثلة" },
      { href: "#design", label: "شغل التصميم" },
      { href: "#faq", label: "أسئلة" },
    ],
    switchLabel: "English",
    switchHref: "/stores/en",
    switchLang: "en",
    whatsapp: "واتساب",
  },
  hero: {
    kicker: "لمتاجر سلة وزد وShopify التي تعلن على ميتا وسناب وتيك توك",
    title: "قبل أن تصرف على إعلانات الموسم: نتأكد أن الصفحة التي يصل إليها إعلانك تعمل وتبيع.",
    sub: "نفتح إعلانك الشغال على جوال بشبكة متوسطة، ونمشي الطريق نفسه الذي يمشيه عميلك: من الإعلان، إلى صفحة المنتج، إلى التتبع. ثم نصلح ما يمنعه من الشراء.",
    primary: "اطلب فحصاً مجانياً",
    secondary: "شاهد أمثلة حقيقية",
    note: "الفحص مجاني، ولا يحتاج أي صلاحية على متجرك.",
  },
  phone: {
    checksTitle: "فحص رحلة الإعلان",
    checks: [
      "الرابط يفتح المنتج الصحيح",
      "المنتج والمقاسات متوفرة",
      "الصفحة ثابتة وهي تحمل",
      "الشراء يصل إلى ميتا",
    ],
  },
  journey: {
    title: "ماذا نفحص",
    intro:
      "عميلك لا يتعرف على متجرك من الصفحة الرئيسية. يتعرف عليه من إعلان، ثم صفحة منتج واحدة. لذلك نفحص هذا الطريق بالترتيب نفسه.",
    stations: [
      {
        name: "الإعلان",
        question: "هل يوصل الإعلان الشغال العميل إلى ما وعده به؟",
        items: [
          "الرابط يفتح المنتج الصحيح، وليس صفحة خطأ",
          "المنتج والمقاسات المعلن عنها متوفرة",
          "السعر والعرض في الصفحة مثل الإعلان",
        ],
        note: "",
      },
      {
        name: "الصفحة",
        question: "هل يرى العميل المنتج ويشتريه بسهولة من جواله؟",
        items: [
          "متى يظهر المنتج على شبكة 4G متوسطة",
          "هل تتحرك العناصر وهي تحمل",
          "هل يغطي شيء زر الشراء أو الواتساب",
          "هل يظهر نص برمجي بدل الكلام العربي",
        ],
        note: "",
      },
      {
        name: "التتبع",
        question: "هل تعرف منصة الإعلانات من اشترى فعلاً؟",
        items: [
          "أحداث المشاهدة والسلة والشراء تصل إلى ميتا وسناب وتيك توك",
          "الحدث لا يُرسل مرتين من بكسلين",
          "طلبات تابي وتمارا تُسجَّل كعمليات شراء",
        ],
        note: "جزء من التتبع يعمل من السيرفر ولا يظهر من الخارج. لذلك نراجعه من داخل Events Manager وقت الإصلاح، ولا نحكم عليه من الفحص الخارجي.",
      },
    ],
    sources:
      "نعتمد على قياسنا بظروف ثابتة، وعلى بيانات جوجل من زوار متجرك الحقيقيين (Chrome UX Report).",
  },
  services: {
    title: "ماذا نعمل",
    intro: "أربع خدمات، كلها حول الصفحة التي يدفع إعلانك ثمن كل زيارة لها.",
    items: [
      {
        key: "design",
        title: "تصميم متاجر وصفحات هبوط",
        desc: "واجهات عربية أولاً، مصممة للجوال، وخفيفة من البداية حتى لا تحتاج تسريعاً بعد الإطلاق.",
        tags: ["سلة", "زد", "Shopify", "Next.js"],
      },
      {
        key: "speed",
        title: "تسريع صفحات المنتجات",
        desc: "نخفف الصور الثقيلة، ونؤجل الفيديو والأدوات التي تحمل قبل المنتج، ونثبت العناصر التي تتحرك.",
        tags: ["الصور", "الفيديو", "الأدوات الخارجية", "CLS"],
      },
      {
        key: "tracking",
        title: "ضبط تتبع الإعلانات",
        desc: "بكسل ميتا وConversions API، وبكسلات سناب وتيك توك. نزيل الأحداث المكررة ونتأكد أن كل عملية شراء تُسجَّل مرة واحدة.",
        tags: ["Meta Pixel", "CAPI", "Snap", "TikTok"],
      },
      {
        key: "fixes",
        title: "إصلاح صفحات الإعلانات",
        desc: "روابط تفتح صفحة خطأ، ومقاسات نفدت والإعلان ما زال يصرف، ونصوص غير مترجمة، وأزرار مغطاة.",
        tags: ["404", "المخزون", "الترجمة", "الأزرار"],
      },
    ],
  },
  examples: {
    title: "أمثلة حقيقية من متاجر فحصناها",
    intro:
      "خمس مشاكل وجدناها في صفحات إعلانات شغالة في نوفمبر وديسمبر 2026. أخفينا أسماء المتاجر وشعاراتها.",
    typeReal: "لقطة حقيقية، والشعار مخفي",
    typeIllustration: "رسم توضيحي للمشكلة كما وجدناها",
    whatLabel: "ماذا يحدث",
    fixLabel: "الإصلاح",
    listLabel: "اختر مثالاً",
    items: {
      ad404: {
        niche: "متجر لحوم",
        title: "إعلان مدفوع يفتح صفحة غير موجودة",
        what: "الإعلان شغال ويصرف، لكن رابطه يشير إلى نسخة قديمة من صفحة المنتج. كل ضغطة على الإعلان تنتهي بصفحة 404.",
        fix: "تحديث رابط الإعلان، أو تحويل الرابط القديم إلى صفحة المنتج الحالية.",
        metric: "",
      },
      sizes: {
        niche: "متجر عبايات",
        title: "مقاسات نفدت في صفحة الإعلان",
        what: "العميلة تصل من الإعلان وتختار مقاسها، فيتحول زر الشراء إلى «نفدت الكمية». والإعلان ما زال يصرف على زيارات لا تستطيع الشراء.",
        fix: "تحويل الإعلان إلى موديل متوفر، أو اقتراح بديل قريب في الصفحة نفسها.",
        metric: "",
      },
      rawkey: {
        niche: "متجر ساعات",
        title: "نص برمجي ظاهر بدل الكلام العربي",
        what: "تظهر عبارة categories.sorting في الصفحة بدل كلمة عربية. يبدو الموقع معطلاً، والعميل الذي يشتري لأول مرة يقلق من هذه التفاصيل.",
        fix: "إضافة الترجمة الناقصة في إعدادات الثيم، أو إبلاغ مطور الثيم.",
        metric: "",
      },
      whatsapp: {
        niche: "متجر عطور",
        title: "زر الواتساب مغطى بشريط الشراء",
        what: "شريط «أضف للسلة» الثابت أسفل الشاشة يغطي نصف زر الواتساب. العميل المتردد الذي يريد أن يسأل قبل الشراء لا يجد الزر بسهولة.",
        fix: "رفع زر الواتساب فوق الشريط، أو جمعهما في شريط واحد.",
        metric: "",
      },
      shift: {
        niche: "متجر ملابس",
        title: "الصفحة تتحرك وهي تحمل",
        what: "صور وبنرات بلا مقاسات محجوزة تدفع المحتوى إلى الأسفل أثناء التحميل، فيضغط العميل على شيء غير الذي قصده.",
        fix: "حجز مقاسات الصور والبنرات مسبقاً حتى تبقى الصفحة ثابتة.",
        metric: "CLS 0.98 في قياسنا، و0.50 في بيانات جوجل من الزوار الحقيقيين. جوجل تعتبر أي رقم فوق 0.25 سيئاً.",
      },
    } as Record<ExampleId, { niche: string; title: string; what: string; fix: string; metric: string }>,
  },
  design: {
    title: "شغل التصميم",
    intro: "متاجر صممناها وبنيناها، أو جهزناها على سلة، بالعربي أولاً وللجوال أولاً.",
    viewDesktop: "لقطة الكمبيوتر",
    viewMobile: "لقطة الجوال",
    projects: [
      {
        key: "duphin",
        name: "دوفين للعطور",
        status: "متجر يعمل",
        live: true,
        desc: "متجر عطور على منصة سلة استلمناه من البداية إلى النهاية: التصميم وتهيئة المتجر، وربط التتبع الإعلاني مع ميتا وتيك توك وسناب شات وجوجل، وتجهيز السيو، وتحسين السرعة.",
        tags: ["منصة سلة", "تصميم وتهيئة", "Meta + TikTok + Snap", "SEO وسرعة"],
        variants: [
          {
            label: "المتجر",
            domain: "duphin.net",
            desktop: "/stores/work/duphin-desktop.webp",
            mobile: "/stores/work/duphin-mobile.webp",
          },
        ],
        links: [{ label: "زيارة المتجر", href: "https://duphin.net" }],
      },
      {
        key: "shbakhoor",
        name: "SH للبخور والعطور",
        status: "متجر يعمل",
        live: true,
        desc: "متجر بخور وعطور مبني من الصفر: واجهة عربية، وسلة ودفع إلكتروني، وإنشاء بوليصة الشحن تلقائياً، وتتبع ميتا من المتصفح والسيرفر.",
        tags: ["Next.js", "Meta Pixel + CAPI", "دفع إلكتروني", "شحن تلقائي"],
        variants: [
          {
            label: "المتجر",
            domain: "shbkhur.com",
            desktop: "/stores/work/shbakhoor-desktop.webp",
            mobile: "/stores/work/shbakhoor-mobile.webp",
          },
        ],
        links: [{ label: "زيارة المتجر", href: "https://shbkhur.com" }],
      },
      {
        key: "hshosha",
        name: "هشوشة للمخبوزات",
        status: "متجر يعمل",
        live: true,
        desc: "متجر بابكا ومخبوزات في الرياض مبني من الصفر: واجهة عربية للجوال، وطلب بالدفع عند الاستلام، ولوحة تحكم يدير منها صاحب المتجر المنتجات والخصومات والتقييمات والطلبات بنفسه.",
        tags: ["React + Vite", "Supabase", "لوحة تحكم للتاجر", "الدفع عند الاستلام"],
        variants: [
          {
            label: "المتجر",
            domain: "hshosha.com",
            desktop: "/stores/work/hshosha-desktop.webp",
            mobile: "/stores/work/hshosha-mobile.webp",
          },
        ],
        links: [{ label: "زيارة المتجر", href: "https://hshosha.com" }],
      },
    ],
  },
  method: {
    title: "كيف نعمل",
    steps: [
      {
        title: "فحص مجاني",
        body: "ترسل رابط متجرك أو إعلانك. نفتح صفحة الإعلان على جوال بشبكة متوسطة، ونقرأ بيانات جوجل من زوارك الحقيقيين.",
      },
      {
        title: "تقرير مكتوب",
        body: "صفحة واحدة بالمشاكل مرتبة من الأهم، مع لقطة لكل مشكلة وطريقة تتأكد منها بنفسك.",
      },
      {
        title: "إصلاح",
        body: "نصلح النقاط التي توافق عليها فقط، من داخل متجرك بصلاحية موظف.",
      },
      {
        title: "قياس قبل وبعد",
        body: "بالظروف نفسها: ثلاثة قياسات في كل مرة والرقم الأوسط، مع لقطات PageSpeed Insights تستطيع أن تعيدها بنفسك.",
      },
    ],
  },
  dont: {
    title: "ما لا نفعله",
    items: [
      "لا نعد بنسبة زيادة في المبيعات، ولا برقم معين في PageSpeed.",
      "لا ندير حملاتك الإعلانية ولا نعدل ميزانياتها.",
      "لا نغير الثيم أو هوية المتجر في شغل الإصلاح.",
      "لا نحذف أداة أو تطبيقاً من غير موافقتك.",
      "لا نطلب كلمة مرور حسابك. صلاحية موظف تكفي، وتلغيها بعد التسليم.",
      "إذا كانت صفحتك سليمة، نقول لك ذلك ولا نبيعك إصلاحاً لا تحتاجه.",
    ],
  },
  faq: {
    title: "أسئلة شائعة",
    items: [
      {
        q: "هل الفحص مجاني فعلاً؟",
        a: "نعم. نفحص صفحة إعلان شغالة ونرسل لك تقريراً مكتوباً، ولا يلزمك ذلك بشيء.",
      },
      {
        q: "ماذا تحتاجون مني للفحص؟",
        a: "رابط المتجر أو رابط الإعلان فقط. الفحص يتم من الخارج كما يرى المتجر أي عميل، ولا يحتاج أي صلاحية.",
      },
      {
        q: "ما الصلاحيات المطلوبة للإصلاح؟",
        a: "صلاحية موظف على المتجر في سلة أو زد أو Shopify، وصلاحية شريك على Events Manager إذا كان الشغل على التتبع. تلغيها بنفسك بعد التسليم.",
      },
      {
        q: "متى يظهر التحسن في بيانات جوجل؟",
        a: "بيانات جوجل للزوار الحقيقيين تُحسب على آخر 28 يوماً، فتتحسن تدريجياً خلال أربعة أسابيع. لذلك نسلمك في يوم التسليم نفسه قياساً قبل وبعد بظروف ثابتة.",
      },
      {
        q: "هل تضمنون زيادة المبيعات؟",
        a: "لا. نضمن أن النقاط المتفق عليها أُصلحت، ونثبت ذلك بالقياس. المبيعات تتأثر بأشياء كثيرة خارج الصفحة، مثل الإعلان نفسه والسعر والموسم.",
      },
      {
        q: "هل تعملون مع متاجر سلة وزد وShopify؟",
        a: "نعم. والفحص المجاني يعمل على أي متجر له رابط عام.",
      },
    ],
  },
  cta: {
    title: "أرسل رابط إعلانك، ونرسل لك ما وجدناه",
    body: "أرسل رابط المتجر أو رابط الإعلان على واتساب أو بالإيميل. نفحص صفحة الإعلان ونرسل لك التقرير.",
    whatsapp: "اطلب فحصاً مجانياً على واتساب",
    emailLabel: "أو راسلنا بالإيميل",
    about:
      "أنا كريم أمجد، مهندس برمجيات. عملت على عدة متاجر بخور وعطور، ومتجر جوالات، في سرعة الصفحات وتتبع الإعلانات والمبيعات.",
    prefill: "السلام عليكم، أريد فحصاً مجانياً لصفحة إعلان متجري. الرابط: ",
  },
  footer: {
    main: "الموقع الرئيسي",
    rights: "كريم أمجد",
  },
  sticky: "اطلب فحصاً مجانياً",
};

export type StoresCopy = typeof ar;

const en: StoresCopy = {
  meta: {
    title: "Ad landing page checks and fixes for online stores | Kareem Amged",
    description:
      "We check your whole ad journey on a phone: the ad, the product page and tracking. Then we fix what stops customers from buying on Salla, Zid and Shopify stores. The first check is free.",
  },
  nav: {
    brand: "Kareem Amged",
    section: "Stores",
    links: [
      { href: "#journey", label: "What we check" },
      { href: "#examples", label: "Examples" },
      { href: "#design", label: "Design work" },
      { href: "#faq", label: "FAQ" },
    ],
    switchLabel: "العربية",
    switchHref: "/stores",
    switchLang: "ar",
    whatsapp: "WhatsApp",
  },
  hero: {
    kicker: "For Salla, Zid and Shopify stores running ads on Meta, Snapchat and TikTok",
    title: "Before you spend on this season's ads: we make sure the page your ad lands on works and sells.",
    sub: "We open your live ad on a phone over an average connection and walk the same path your customer takes: from the ad, to the product page, to tracking. Then we fix whatever stops them from buying.",
    primary: "Request a free check",
    secondary: "See real examples",
    note: "The check is free and needs no access to your store.",
  },
  phone: {
    checksTitle: "Ad journey check",
    checks: [
      "The link opens the right product",
      "Product and sizes are in stock",
      "The page stays still while loading",
      "Purchases reach Meta",
    ],
  },
  journey: {
    title: "What we check",
    intro:
      "Your customer doesn't meet your store through the homepage. They meet it through an ad, then a single product page. So we check that path in the same order.",
    stations: [
      {
        name: "The ad",
        question: "Does the live ad take the customer to what it promised?",
        items: [
          "The link opens the right product, not an error page",
          "The advertised product and sizes are in stock",
          "Price and offer on the page match the ad",
        ],
        note: "",
      },
      {
        name: "The page",
        question: "Can the customer see the product and buy it easily on their phone?",
        items: [
          "When the product appears on an average 4G connection",
          "Whether elements jump around while loading",
          "Whether anything covers the buy or WhatsApp button",
          "Whether code text shows instead of Arabic copy",
        ],
        note: "",
      },
      {
        name: "Tracking",
        question: "Does the ad platform know who actually bought?",
        items: [
          "View, add-to-cart and purchase events reach Meta, Snapchat and TikTok",
          "No event is sent twice from two pixels",
          "Tabby and Tamara orders are recorded as purchases",
        ],
        note: "Part of tracking runs on the server and can't be seen from outside. So we review it inside Events Manager during a fix, and never judge it from the outside check.",
      },
    ],
    sources:
      "We rely on our own measurements under fixed conditions, and on Google's data from your real visitors (Chrome UX Report).",
  },
  services: {
    title: "What we do",
    intro: "Four services, all about the page your ad pays for on every visit.",
    items: [
      {
        key: "design",
        title: "Store and landing page design",
        desc: "Arabic-first storefronts designed for mobile, and light from day one so they don't need speeding up after launch.",
        tags: ["Salla", "Zid", "Shopify", "Next.js"],
      },
      {
        key: "speed",
        title: "Product page speed",
        desc: "We slim heavy images, defer the videos and tools that load before the product, and pin down elements that jump around.",
        tags: ["Images", "Video", "Third-party tools", "CLS"],
      },
      {
        key: "tracking",
        title: "Ad tracking setup",
        desc: "Meta Pixel and Conversions API, plus Snapchat and TikTok pixels. We remove duplicate events and make sure each purchase is recorded once.",
        tags: ["Meta Pixel", "CAPI", "Snap", "TikTok"],
      },
      {
        key: "fixes",
        title: "Ad landing page fixes",
        desc: "Links that open an error page, sizes sold out while the ad keeps spending, untranslated text, and covered buttons.",
        tags: ["404", "Stock", "Translation", "Buttons"],
      },
    ],
  },
  examples: {
    title: "Real examples from stores we checked",
    intro:
      "Five problems we found on live ad pages in November and December 2026. Store names and logos are hidden.",
    typeReal: "Real screenshot, logo hidden",
    typeIllustration: "Illustration of the problem as we found it",
    whatLabel: "What happens",
    fixLabel: "The fix",
    listLabel: "Pick an example",
    items: {
      ad404: {
        niche: "Meat store",
        title: "A paid ad that opens a missing page",
        what: "The ad is live and spending, but its link points to an old version of the product page. Every click on the ad ends on a 404 page.",
        fix: "Update the ad link, or redirect the old link to the current product page.",
        metric: "",
      },
      sizes: {
        niche: "Abaya store",
        title: "Sold-out sizes on the ad page",
        what: "The customer arrives from the ad and picks her size, and the buy button turns into “Sold out”. The ad keeps spending on visits that can't buy.",
        fix: "Point the ad to an in-stock model, or suggest a close alternative on the same page.",
        metric: "",
      },
      rawkey: {
        niche: "Watch store",
        title: "Code text showing instead of Arabic",
        what: "The phrase categories.sorting appears on the page instead of an Arabic word. The site looks broken, and first-time buyers worry about details like this.",
        fix: "Add the missing translation in the theme settings, or report it to the theme developer.",
        metric: "",
      },
      whatsapp: {
        niche: "Perfume store",
        title: "WhatsApp button covered by the buy bar",
        what: "The sticky “Add to cart” bar at the bottom covers half of the WhatsApp button. A hesitant customer who wants to ask before buying can't find it easily.",
        fix: "Move the WhatsApp button above the bar, or merge both into one bar.",
        metric: "",
      },
      shift: {
        niche: "Clothing store",
        title: "The page jumps while it loads",
        what: "Images and banners without reserved space push the content down while loading, so the customer taps something they didn't mean to.",
        fix: "Reserve the size of images and banners in advance so the page stays still.",
        metric: "CLS 0.98 in our measurement and 0.50 in Google's real-visitor data. Google rates anything above 0.25 as poor.",
      },
    },
  },
  design: {
    title: "Design work",
    intro: "Stores we designed and built, or set up on Salla, Arabic-first and mobile-first.",
    viewDesktop: "Desktop screenshot",
    viewMobile: "Mobile screenshot",
    projects: [
      {
        key: "duphin",
        name: "Duphin Perfumes",
        status: "Live store",
        live: true,
        desc: "A perfume store on Salla that we took on from start to finish: design and store setup, ad tracking with Meta, TikTok, Snapchat and Google, SEO setup, and speed work.",
        tags: ["Salla", "Design and setup", "Meta + TikTok + Snap", "SEO and speed"],
        variants: [
          {
            label: "Store",
            domain: "duphin.net",
            desktop: "/stores/work/duphin-desktop.webp",
            mobile: "/stores/work/duphin-mobile.webp",
          },
        ],
        links: [{ label: "Visit the store", href: "https://duphin.net" }],
      },
      {
        key: "shbakhoor",
        name: "SH Bakhoor & Perfumes",
        status: "Live store",
        live: true,
        desc: "An incense and perfume store built from scratch: Arabic storefront, cart and online payment, automatic shipping labels, and Meta tracking from both browser and server.",
        tags: ["Next.js", "Meta Pixel + CAPI", "Online payment", "Auto shipping"],
        variants: [
          {
            label: "Store",
            domain: "shbkhur.com",
            desktop: "/stores/work/shbakhoor-desktop.webp",
            mobile: "/stores/work/shbakhoor-mobile.webp",
          },
        ],
        links: [{ label: "Visit the store", href: "https://shbkhur.com" }],
      },
      {
        key: "hshosha",
        name: "Hashousha Bakery",
        status: "Live store",
        live: true,
        desc: "A babka and pastry store in Riyadh built from scratch: a mobile-first Arabic storefront, cash-on-delivery ordering, and a dashboard where the owner manages products, discounts, reviews and orders without a developer.",
        tags: ["React + Vite", "Supabase", "Merchant dashboard", "Cash on delivery"],
        variants: [
          {
            label: "Store",
            domain: "hshosha.com",
            desktop: "/stores/work/hshosha-desktop.webp",
            mobile: "/stores/work/hshosha-mobile.webp",
          },
        ],
        links: [{ label: "Visit the store", href: "https://hshosha.com" }],
      },
    ],
  },
  method: {
    title: "How we work",
    steps: [
      {
        title: "Free check",
        body: "You send your store or ad link. We open the ad page on a phone over an average connection and read Google's data from your real visitors.",
      },
      {
        title: "Written report",
        body: "One page with the problems ranked by importance, a screenshot for each, and a way to verify it yourself.",
      },
      {
        title: "Fix",
        body: "We fix only the points you approve, inside your store with staff access.",
      },
      {
        title: "Before and after",
        body: "Under the same conditions: three runs each time and the median, plus PageSpeed Insights screenshots you can rerun yourself.",
      },
    ],
  },
  dont: {
    title: "What we don't do",
    items: [
      "We don't promise a sales increase or a specific PageSpeed score.",
      "We don't run your ad campaigns or change their budgets.",
      "We don't change your theme or brand identity when fixing.",
      "We don't remove any tool or app without your approval.",
      "We don't ask for your account password. Staff access is enough, and you revoke it after delivery.",
      "If your page is healthy, we tell you so and don't sell you a fix you don't need.",
    ],
  },
  faq: {
    title: "Common questions",
    items: [
      {
        q: "Is the check really free?",
        a: "Yes. We check a live ad page and send you a written report. It doesn't commit you to anything.",
      },
      {
        q: "What do you need from me for the check?",
        a: "Just your store link or ad link. The check runs from the outside, the way any customer sees your store, and needs no access.",
      },
      {
        q: "What access do you need for a fix?",
        a: "Staff access to your store on Salla, Zid or Shopify, and partner access in Events Manager if the work involves tracking. You revoke it yourself after delivery.",
      },
      {
        q: "When will Google's data show the improvement?",
        a: "Google's real-visitor data covers the last 28 days, so it improves gradually over four weeks. That's why we hand you a before-and-after measurement on delivery day, under fixed conditions.",
      },
      {
        q: "Do you guarantee more sales?",
        a: "No. We guarantee that the agreed points are fixed, and we prove it with measurements. Sales depend on many things outside the page, like the ad itself, the price and the season.",
      },
      {
        q: "Do you work with Salla, Zid and Shopify stores?",
        a: "Yes. And the free check works on any store with a public link.",
      },
    ],
  },
  cta: {
    title: "Send us your ad link, and we'll send you what we find",
    body: "Send your store or ad link on WhatsApp or by email. We check the ad page and send you the report.",
    whatsapp: "Request a free check on WhatsApp",
    emailLabel: "Or email us",
    about:
      "I'm Kareem Amged, a software engineer. I've worked on several incense and perfume stores and a mobile phone store, on page speed, ad tracking and sales.",
    prefill: "Hello, I'd like a free check of my store's ad page. Link: ",
  },
  footer: {
    main: "Main site",
    rights: "Kareem Amged",
  },
  sticky: "Request a free check",
};

export const copy: Record<Lang, StoresCopy> = { ar, en };

export function whatsappHref(lang: Lang) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(copy[lang].cta.prefill)}`;
}
