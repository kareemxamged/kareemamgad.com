// Everything the stores portfolio says. Arabic is the original here, English follows it.
// All of it is simple formal Arabic for shop owners in the Gulf: no dialect.

const ar = {
  lang: "ar", dir: "rtl", title: "شاهد متجرك بعين عميلك | كريم أمجد",
  description: "كريم أمجد: بناء المتاجر الإلكترونية وتسريعها وإصلاح أعطالها وضبط تتبّع إعلاناتها. تصفّح متاجر تعمل الآن، وأرسل رابط صفحة من متجرك لفحصها مجانًا.",
  home: "كريم أمجد، بداية الصفحة", other: { href: "/stores/en", label: "English", lang: "en" },
  nav: [["#visit", "الزيارة"], ["#shops", "المتاجر"], ["#work", "الخدمات"], ["#how", "الخطوات"], ["#faq", "الأسئلة"], ["#check", "فحص مجاني"]],
  h1: "شاهد متجرك بعين\u00a0عميلك.",
  intro: "أنا كريم أمجد، أعمل على بناء المتاجر الإلكترونية وتسريعها وإصلاح أعطالها. تابع زيارة عميل من الإعلان إلى الطلب.",
  check: "اطلب فحصًا مجانيًا", see: "تصفّح المتاجر",
  visit: {
    h: "ما يراه العميل بعد الضغط على إعلانك", clicks: "خمس ضغطات مدفوعة على إعلانك",
    note: "المتاجر والأسعار في هذا المشهد أمثلة. أما الأعطال الخمسة فقد رصدتها في متاجر حقيقية أثناء تشغيل إعلاناتها.",
    beats: [
      { id: "gone", huge: "404", bad: ["الإعلان يعمل، والصفحة مفقودة.", "ضغط العميل على المنتج فظهرت له صفحة خطأ، وتكلفة الضغطة خُصمت من ميزانيتك."], ok: ["الآن يفتح الإعلان صفحة المنتج.", "مراجعة كل رابط في إعلاناتك، وتحويل الروابط القديمة إلى صفحات تعمل."] },
      { id: "slow", huge: "5.8", bad: ["ست ثوانٍ تقريبًا، والمنتج لم يظهر.", "جوال متوسط وشبكة عادية، وصفحة تحمّل محتواها كاملًا قبل أن تعرض شيئًا."], ok: ["الصورة والسعر والزر أولًا.", "ثم يكتمل تحميل بقية المحتوى. الهدف أقل من ثانيتين ونصف، وهو ما تعدّه Google أداءً جيدًا."] },
      { id: "jump", huge: "¼", bad: ["تحرّك الزر لحظة الضغط عليه.", "ظهر البانر متأخرًا فأزاح الصفحة ربع شاشة إلى الأسفل، وضغط العميل على عنصر آخر."], ok: ["كل عنصر في مكانه من البداية.", "مساحة البانر محجوزة قبل ظهوره، فلا يتحرك أي عنصر أثناء التصفّح."] },
      { id: "sold", huge: "0", bad: ["المنتج نفد، والإعلان مستمر.", "وصل عميل جاهز للشراء، والمقاسات كلها نافدة."], ok: ["الزائر يصل إلى منتج متوفر.", "مطابقة إعلاناتك مع المخزون، حتى لا يستمر إعلان على منتج نفد."] },
      { id: "deal", huge: "1+1", bad: ["العرض في الإعلان فقط.", "قرأ العميل «الثانية مجانًا»، ثم احتسبت السلة ثمن القطعتين."], ok: ["العرض نفسه حتى الدفع.", "الخصم مفعّل في السلة وموضّح في صفحة المنتج، فلا مفاجآت عند الدفع."] },
    ],
    last: { huge: "+1", h: "ووصلك طلب جديد.", p: "الإعلان نفسه والعميل نفسه، والمتجر بلا عوائق." },
    ui: {
      shop: "متجر للمثال", ad: "إعلان ممول", go: "تسوّق الآن", add: "أضف إلى السلة", added: "تمت الإضافة", notify: "أعلمني عند التوفر",
      lost: "عذرًا، الصفحة غير موجودة", back: "العودة إلى الرئيسية", banner: "شحن مجاني للطلبات فوق 200 ريال", guide: "دليل المقاسات", cart: "السلة", total: "الإجمالي", free: "مجانًا", pay: "إتمام الطلب", cur: "ريال",
      items: { gone: ["عطر عود", "240", "رائحة تبقى معك"], slow: ["قهوة مختصة", "68", "محمّصة هذا الأسبوع"], jump: ["ساعة جلد", "390", "هدية لا تُنسى"], sold: ["عباءة مطرّزة", "320", "مجموعة الشتاء"], deal: ["عسل سدر", "180", "اشترِ قطعة، والثانية مجانًا"] },
      owner: ["الاثنين 9 نوفمبر", "9:41", "متجرك", "طلب جديد", "عطر عود، 240 ريال", "مدفوع. المصدر: إعلان Snapchat", "الآن"],
    },
  },
  proof: {
    h: "قبل وبعد، بقياس Google.", p: "الصفحة نفسها والأداة نفسها، PageSpeed Insights من Google. اختر المتجر، ثم انتقل بين الجوال والكمبيوتر.",
    pick: "المتجر", device: "الجهاز", on: ["الجوال", "الكمبيوتر"], was: "قبل", now: "بعد", of: "من 100",
    rows: ["أول ما يظهر", "المحتوى الأساسي", "وقت التجمّد", "حركة الصفحة"], sec: "ث", ms: "م.ث",
    report: ["التقرير الأصلي قبل", "التقرير الأصلي بعد"], sample: "أرقام للشكل فقط، حتى تصل التقارير الأصلية", faster: "المحتوى الأساسي على {d} يظهر أسرع بـ {n} ثانية.",
  },
  shops: {
    part: ["متاجر تعمل الآن", "عملت عليها، وهي متاحة للزوار اليوم. تصفّح أي متجر منها من جوالك، واحكم بنفسك."], open: "زيارة المتجر", on: ["على اللابتوب", "على الجوال"],
    list: [
      ["hs", "مخبوزات هشوشة", "https://hshosha.com", "متجر في الرياض، بُني من الصفر. يطلب العميل من جواله ويدفع عند الاستلام، ويدير صاحب المتجر المنتجات والخصومات والتقييمات والطلبات من لوحة واحدة.", "hashousha-bakery"],
      ["sh", "SH للبخور والعطور", "https://shbkhur.com", "متجر بُني من الصفر. دفع إلكتروني، وبوالص شحن تصدر آليًا، ولوحة تظهر فيها الطلبات الجديدة لحظة وصولها.", "sh-bakhoor"],
      ["du", "دوفين للعطور", "https://duphin.net", "متجر على منصة سلة. شمل العمل التصميم والإعداد وتتبّع الإعلانات وتحسين السرعة والظهور في البحث.", "duphin-perfumes"],
    ],
  },
  under: {
    h: "خلف صورة المنتج عمل كثير.", p: "يرى عميلك الطبقة الأولى فقط، ولا ينتبه أحد إلى الثلاث الأخرى إلا عند تعطّلها. والعمل يشمل الطبقات الأربع.",
    layers: [
      ["التصميم", "صفحة منتج واضحة من أول شاشة: الصورة والسعر والزر. تصميم متجرك بالكامل، أو تطوير تصميمه الحالي."],
      ["السرعة", "صور بحجمها الصحيح، وأدوات خارجية أقل، ومساحة محجوزة لكل عنصر. ويتم القياس على جوال متوسط، لا على جهاز قوي."],
      ["التتبّع", "ضبط التتبّع ليصل كل طلب إلى Google وMeta وTikTok وSnapchat مرة واحدة، فتعرف أي إعلان يحقق المبيعات."],
      ["الإدارة", "عند بناء متجرك من الصفر: لوحة واحدة للمنتجات والخصومات والطلبات. وتصدر بوالص الشحن آليًا، كما في متجر SH للبخور."],
    ],
    names: ["صورة المنتج", "الخط", "زر الشراء", "أدوات خارجية"], rows: [["طلب 1042", "جديد"], ["طلب 1041", "في الطريق"], ["طلب 1040", "وصل"]],
  },
  track: {
    h: "طلب واحد. أي منصة سجّلته؟", p: "على هذه الأرقام يعتمد توزيع ميزانيتك الإعلانية. نفّذ طلبًا تجريبيًا، ولاحظ المنصة التي لم يصلها، ثم أصلح الكود. وتتبّع الإعلانات في متجر دوفين للعطور من تنفيذي.",
    shop: "الطلبات في المتجر", go: "نفّذ طلبًا تجريبيًا", names: ["Google Analytics", "Meta", "TikTok", "Snapchat"], fix: "أصلح الكود", cut: "عطّله",
    start: "أحد هذه الأكواد معطّل.", missed: "لم يصله هذا الطلب.", all: "وصل الطلب إلى المنصات الأربع. أما الطلبات التي لم تُسجَّل من قبل فلا يمكن استعادتها.", fixed: "تم الإصلاح. نفّذ طلبًا آخر.", broke: "الكود معطّل. نفّذ طلبًا ولاحظ الفرق.", foot: "الأرقام للتوضيح فقط.",
  },
  how: "خطوات العمل",
  habits: [
    ["أفحص صفحة من متجرك مجانًا.", "يكفي رابط صفحة تعلن عنها، ويتم الفحص على الجوال كما يفتحها عميلك."],
    ["أعرض عليك العطل بصورته.", "تقرير مكتوب يوضّح مكان العطل، وما يراه العميل، وطريقة إصلاحه."],
    ["أنفّذ الإصلاح بعد موافقتك.", "بصلاحية موظف محددة من إعدادات متجرك، ويمكنك إلغاؤها بعد التسليم."],
    ["يُعاد القياس بعد الإصلاح.", "بالأداة نفسها، على الجوال والكمبيوتر، ويصلك التقريران: قبل وبعد."],
  ],
  stuck: {
    h: "ما الذي يعطّل متجرك؟", p: "اختر الأقرب إلى حالتك، وأضف رابط الصفحة. تُكتب الرسالة تلقائيًا، ويمكنك تعديلها.", link: "رابط صفحة من متجرك", label: "رسالتك", go: "إرسال عبر واتساب", mail: "أو بالبريد", first: "نقطة البداية:", tail: "الرابط",
    list: [
      ["الإعلان مستمر، والطلبات قليلة.", "السلام عليكم كريم. إعلاناتنا مستمرة والطلبات قليلة. هل يمكنك فحص الصفحة التي نعلن عنها؟", "فتح رابط الإعلان نفسه من جوال، وإكمال الخطوات حتى السلة."],
      ["المتجر بطيء على الجوال.", "السلام عليكم كريم. متجرنا بطيء على الجوال. هل يمكنك معرفة السبب؟", "قياس الصفحة ثلاث مرات، وتحديد أثقل عنصر فيها."],
      ["أرقام الإعلانات لا تطابق الطلبات.", "السلام عليكم كريم. أرقام الإعلانات لا تطابق طلبات المتجر. هل يمكنك مراجعة التتبّع؟", "تنفيذ طلب تجريبي، ومعرفة المنصات التي وصلها."],
      ["تصميم المتجر قديم.", "السلام عليكم كريم. نرغب في تصميم جديد لمتجرنا. هل يمكنك الاطلاع عليه واقتراح ما يناسبه؟", "صفحة المنتج أولًا، فهي التي يصل إليها أغلب زوار الإعلان."],
      ["أحتاج متجرًا من الصفر.", "السلام عليكم كريم. نرغب في إنشاء متجر إلكتروني من الصفر. هل يمكننا مناقشة التفاصيل؟", "معرفة منتجاتك وعملائك، ثم اقتراح الأنسب: سلة أو زد أو بناء خاص."],
      ["توجد مشكلة، ولا أعرف سببها.", "السلام عليكم كريم. توجد مشكلة في متجرنا ولا نعرف سببها. هل يمكنك فحصه؟", "تجربة شراء من البداية، وتسجيل أول عائق يظهر فيها."],
    ],
  },
  faq: {
    h: "إجابات واضحة قبل أن نبدأ.",
    list: [
      ["هل الفحص مجاني فعلًا؟", "نعم، لصفحة واحدة تختارها أنت. يصلك تقرير بنتيجة الفحص دون أي التزام بعده، وإذا كانت الصفحة سليمة فسيوضّح التقرير ذلك."],
      ["هل تحتاج كلمة مرور متجري؟", "لا. يحتاج الفحص إلى الرابط فقط. وعند الإصلاح تضيفني موظفًا بصلاحية محددة من إعدادات متجرك، ويمكنك إلغاؤها متى شئت."],
      ["هل تضمن زيادة المبيعات؟", "لا، ولا أقدّم وعودًا بنسبة محددة، فالمبيعات تتأثر بالسعر والمنتج والإعلان أيضًا. ما ألتزم به هو صفحة تعمل، وقياس قبل العمل وبعده."],
      ["متجري على سلة أو زد أو Shopify، هل تناسبني الخدمة؟", "نعم. الفحص متاح لأي متجر له رابط، والإصلاح في حدود ما تسمح به كل منصة، مع توضيح هذه الحدود قبل البدء."],
      ["متى تتغيّر أرقام Google؟", "القياس المباشر يتغيّر فورًا. أما أرقام الزوار الحقيقيين فتجمعها Google على مدى آخر 28 يومًا، لذلك تحتاج إلى وقت أطول."],
      ["هل تدير الحملات الإعلانية؟", "لا. دوري هو التأكد من سلامة الصفحة والتتبّع خلف الحملة، ويستمر مدير إعلاناتك في عمله."],
    ],
  },
  chart: "ما يريد عميلك أن يقرأه في متجرك", lines: [["السعر"], ["صورة", "واضحة"], ["متوفر", "المقاس", "اللون"], ["موعد التوصيل", "رسوم الشحن", "الدفع"], ["الاستبدال والاسترجاع", "تقييمات العملاء", "رقم للتواصل"]],
  end: "أرسل الرابط، والفحص الأول مجاني.", endp: "يصلك الرد بنتيجة الفحص، بالعربية أو الإنجليزية.", wa: "واتساب", hello: "السلام عليكم كريم، أرغب في فحص مجاني لصفحة من متجري. الرابط: ",
};

export type Words = typeof ar;

const en: Words = {
  lang: "en", dir: "ltr", title: "Be Your Own Customer | Kareem Amged, Online Stores",
  description: "I'm Kareem Amged. I build online stores, speed them up, fix what breaks and set up their ad tracking. See live shops, then send me one page of yours for a free check.",
  home: "Kareem Amged, top of the page", other: { href: "/stores", label: "العربية", lang: "ar" },
  nav: [["#visit", "The visit"], ["#shops", "Shops"], ["#work", "What I do"], ["#how", "How it goes"], ["#faq", "Questions"], ["#check", "Check my store"]],
  h1: "Be your own customer.",
  intro: "I'm Kareem Amged. I build online stores, speed them up and fix what breaks. Scroll with me through one customer's visit, from the ad to the order.",
  check: "Check a page of mine", see: "See the shops",
  visit: {
    h: "What a customer sees after tapping your ad", clicks: "Five taps, all paid for",
    note: "The shops and prices in this scene are examples. The five faults are not: I met each one in a real shop that was advertising.",
    beats: [
      { id: "gone", huge: "404", bad: ["The ad is running. The page is gone.", "They tapped the product and got an error page. The tap still came out of your budget."], ok: ["Now it opens the product.", "I open every link in your ads, and send old links to pages that exist."] },
      { id: "slow", huge: "5.8", bad: ["Almost six seconds, and no product yet.", "An average phone on an average connection, and a page that loads everything before it shows anything."], ok: ["Picture, price and button first.", "The rest waits its turn. The goal is under two and a half seconds, which Google calls good."] },
      { id: "jump", huge: "¼", bad: ["They reached for the button. It ran.", "A late banner pushed the page down a quarter of a screen, and they tapped something else."], ok: ["Everything stays where it was.", "The banner's place is kept before it arrives, so nothing moves under a finger."] },
      { id: "sold", huge: "0", bad: ["Sold out, and the ad keeps spending.", "Someone arrived ready to buy and found every size gone."], ok: ["They land on something in stock.", "I check your ads against your stock, so no ad points at a product that ran out."] },
      { id: "deal", huge: "1+1", bad: ["The offer lives in the ad only.", "They read \"second one free\". Then the cart charged for both."], ok: ["Same offer, all the way to paying.", "The discount works in the cart and is written on the product page. No surprises at the end."] },
    ],
    last: { huge: "+1", h: "And you get an order.", p: "Same ad, same customer, and a shop with nothing in the way." },
    ui: {
      shop: "Example shop", ad: "Sponsored", go: "Shop now", add: "Add to cart", added: "Added", notify: "Notify me",
      lost: "Sorry, this page does not exist", back: "Back to home", banner: "Free shipping over $50", guide: "Size guide", cart: "Cart", total: "Total", free: "Free", pay: "Check out", cur: "$",
      items: { gone: ["Oud perfume", "64", "A scent that stays"], slow: ["Specialty coffee", "18", "Roasted this week"], jump: ["Leather watch", "104", "A gift to remember"], sold: ["Embroidered abaya", "85", "Winter collection"], deal: ["Sidr honey", "48", "Buy one, get one free"] },
      owner: ["Monday, November 9", "9:41", "Your store", "New order", "Oud perfume, $64", "Paid. Came from: Snapchat ad", "now"],
    },
  },
  proof: {
    h: "Before and after. Google keeps score.", p: "Same page, same tool, Google's PageSpeed Insights. Pick a shop, and switch between phone and computer.",
    pick: "Shop", device: "Device", on: ["Phone", "Computer"], was: "Before", now: "After", of: "out of 100",
    rows: ["First view", "Main content", "Frozen for", "Page jumps"], sec: "s", ms: "ms",
    report: ["Original report, before", "Original report, after"], sample: "Numbers for layout only, until the original reports arrive", faster: "On a {d}, the main content shows {n} seconds sooner.",
  },
  shops: {
    part: ["Open right now", "I worked on these, and they are open to the public today. Walk into any of them on your phone and judge for yourself."], open: "Enter the shop", on: ["on a laptop", "on a phone"],
    list: [
      ["hs", "Hashousha Bakery", "https://hshosha.com", "Riyadh. Built from scratch. People order on their phone and pay at the door. The owner runs products, discounts, reviews and orders from one dashboard.", "hashousha-bakery"],
      ["sh", "SH Bakhoor & Perfumes", "https://shbkhur.com", "Built from scratch. Online payment, automatic shipping labels, and a dashboard where new orders show up live.", "sh-bakhoor"],
      ["du", "Duphin Perfumes", "https://duphin.net", "A Salla store. I did the design, the setup, the ad tracking, the SEO and the speed work.", "duphin-perfumes"],
    ],
  },
  under: {
    h: "There is a lot under the picture.", p: "Your customer sees the first layer only. Nobody notices the other three until one breaks. I work on all four.",
    layers: [
      ["The look", "A product page that makes sense on the first screen: picture, price, button. I design a whole store, or improve the one you have."],
      ["The speed", "Images at the right size, fewer outside tools, and a kept place for everything. Measured on an average phone, not a fast laptop."],
      ["The tracking", "Set up so each order reaches Google, Meta, TikTok and Snapchat once. Then you know which ad sells."],
      ["The running", "In a store I build for you: one dashboard for products, discounts and orders. Shipping labels are made automatically, as in SH Bakhoor."],
    ],
    names: ["Product picture", "Font", "Buy button", "Outside tools"], rows: [["Order 1042", "New"], ["Order 1041", "On its way"], ["Order 1040", "Delivered"]],
  },
  track: {
    h: "One order. Which ad heard about it?", p: "You decide where the budget goes from these numbers. Place a test order, see which platform misses it, then fix it. On Duphin Perfumes I set up the ad tracking myself.",
    shop: "Orders in the shop", go: "Place a test order", names: ["Google Analytics", "Meta", "TikTok", "Snapchat"], fix: "Fix the tag", cut: "Break it",
    start: "One of these tags is broken.", missed: "missed that order.", all: "All four heard it. The orders missed before are gone for good.", fixed: "Tag fixed. Place another order.", broke: "Tag broken. Place an order and watch.", foot: "Example numbers.",
  },
  how: "How it goes",
  habits: [
    ["I check one page, free.", "Send a link you advertise. I open it on a phone, the way your customer does."],
    ["I show you the fault.", "A written report with pictures: where it is, what the customer sees, how to fix it."],
    ["I fix what you approve.", "Through a staff account with limited access, which you remove yourself when I'm done."],
    ["I measure it again.", "Same test before and after, on phone and computer. You keep both reports."],
  ],
  stuck: {
    h: "What is holding your store back?", p: "Pick the closest one and paste a link. The message writes itself, and you can change it.", link: "A page from your store", label: "Your message", go: "Send it on WhatsApp", mail: "or by email", first: "Where I'd start", tail: "Link",
    list: [
      ["The ads spend. No orders.", "Hi Kareem. Our ads are spending but orders are low. Can you check the page we advertise?", "I'd open the ad link itself on a phone and go all the way to the cart."],
      ["The store is slow on phones.", "Hi Kareem. Our store is slow on phones. Can you find out why?", "I'd measure the page three times and look for the heaviest thing on it."],
      ["Ad numbers and orders disagree.", "Hi Kareem. Our ad numbers don't match the orders in the store. Can you check the tracking?", "I'd place a test order and watch which platform hears about it."],
      ["The store looks old.", "Hi Kareem. We want a new design for our store. Can you take a look and suggest something?", "I'd start with the product page. That's where most ad visitors land."],
      ["I need a store from scratch.", "Hi Kareem. I need an online store from scratch. Can we talk about it?", "I'd ask what you sell and to whom, then suggest a platform or a custom build."],
      ["Something is off. No idea what.", "Hi Kareem. Something is wrong with our store and we don't know what. Here is the link.", "I'd shop it as a customer and write down the first thing that stopped me."],
    ],
  },
  faq: {
    h: "Straight answers first.",
    list: [
      ["Is the check really free?", "Yes, for one page you choose. You get a report of what I found and owe nothing after it. If the page is fine, I'll say so."],
      ["Do you need my store password?", "No. The check needs the link only. For fixes, you add me as a staff member with limited access and remove me whenever you like."],
      ["Do you guarantee more sales?", "No, and I won't quote you a percentage. Price, product and ads count too. What I promise is a page that works, measured before and after."],
      ["I'm on Shopify, Salla or Zid. Does this fit?", "Yes. The check works on any store with a link. Fixes stay within what each platform allows, and I tell you those limits before we start."],
      ["When will Google's numbers change?", "A direct test changes at once. Numbers from real visitors are collected by Google over the last 28 days, so they take their time."],
      ["Do you run the ad campaigns?", "No. I make sure the page and the tracking behind the campaign work, and whoever runs your ads carries on."],
    ],
  },
  chart: "What your customer wants to read in your store", lines: [["Price"], ["Clear", "photo"], ["In stock", "Size", "Colour"], ["Delivery date", "Shipping cost", "Payment"], ["Returns", "Customer reviews", "A number to call"]],
  end: "Send the link. The first check is free.", endp: "Then I write back with what I found, in Arabic or English.", wa: "WhatsApp", hello: "Hi Kareem, I'd like a free check of a page from my store. Link: ",
};

export const WORDS = { ar, en };
