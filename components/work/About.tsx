import { MAIL, Me } from "@/components/home/scenes";
import { COPY } from "@/components/home/copy";
import Data from "@/components/home/Data";
import { aboutData, local, type Lang } from "@/lib/seo";
import Frame from "./Frame";

// The plain answers: who he is, what he builds, for whom, and how to start. People ask them, and so do AI assistants on somebody's behalf.
type Bit = string | [text: string, href: string];
const WA = "https://wa.me/201014320839";
export const ABOUT: Record<Lang, { title: string; description: string; line: string; lead: string; facts: [string, string][]; parts: [string, Bit[]][] }> = {
  en: {
    title: "Kareem Amged: AI Automation and Web Developer in Cairo",
    description: "Kareem Amged is an AI automation and web developer in Cairo. He builds Arabic WhatsApp assistants, n8n automations, ad tracking and online stores, remotely.",
    line: "An AI automation and web developer in Cairo.",
    lead: "I build assistants that understand spoken Arabic, automations that take over repeated work, tracking you can trust, and online stores. I work remotely as a contractor, and I have worked with clients since 2023.",
    facts: [["Name", "Kareem Amged, كريم أمجد in Arabic"], ["Based in", "Cairo, Egypt. Close to Gulf hours and most of Europe"], ["Works", "Remotely, as a contractor"], ["Languages", "Arabic is my first language, and I work in English"]],
    parts: [
      ["What can you build for me?", ["An assistant that listens or reads, and turns a message into a clean record. Automations between the tools your team already uses, with n8n, Zapier or plain code. Ad tracking that reports a sale from the browser and from the server. An online store, or a full web platform with accounts, payments and an admin panel."]],
      ["Who is it a good fit for?", ["Property brokers who live on WhatsApp and speak Arabic with their clients. Online stores that sell in Arabic. Small teams that copy the same data from one tool to another every day. Companies that want one developer to take a product from the first idea to a live site."]],
      ["What have you built so far?", [["MiniBroker AI", "/work/minibroker-ai"], " turns a broker's Arabic voice note into a client card. ", ["RepoPulse AI", "/work/repopulse-ai"], " reviews code after hiding its secrets. ", ["Rezgee", "/work/rezgee"], " is a live matrimony platform in Arabic and English. ", ["SH Bakhoor", "/work/sh-bakhoor"], " and ", ["Hashousha Bakery", "/work/hashousha-bakery"], " are live Saudi stores. My ", ["store audit tool", "/work/store-audit-tool"], " finds faults in online shops, and 13 of the first 40 stores I wrote to replied."]],
      ["Do you work in Arabic?", ["Yes. MiniBroker AI is tested on Egyptian and Gulf phrases, and on Arabic typed in Latin letters. The stores I build run from right to left from the first day. This site was written twice, once in each language."]],
      ["What if the AI makes a mistake?", ["I plan for it. An answer is checked against a fixed schema before it is saved. If one AI provider goes down, a second one takes the request, and plain rules stand behind both. Anything that goes out to a customer can wait for a person to approve it."]],
      ["Which tools do you use?", ["Python, FastAPI, TypeScript, Node.js, React and Next.js. PostgreSQL, Supabase and SQLite. n8n, Zapier and Clay for automation, and Playwright for testing pages. Docker, Linux, Nginx and GitHub Actions for the server side. LLM APIs from OpenAI, Anthropic, Google and Groq."]],
      ["Where did you study?", ["I have a degree in Management Information Systems from Delta University for Science and Technology, the Meta Front-End and Back-End certificates, and the React track from MCIT and DEPI. ", ["All three certificates are on the home page", "/#hire"], "."]],
      ["How do we start?", ["Send me the problem the way it is, in Arabic or English. ", ["A voice note on WhatsApp", WA], " is enough, or ", ["an email", MAIL], "."]],
    ],
  },
  ar: {
    title: "مطور أتمتة وذكاء اصطناعي في القاهرة | كريم أمجد",
    description: "كريم أمجد مطور أتمتة وذكاء اصطناعي ومواقع من القاهرة. يبني مساعدي واتساب بالعربية، وأتمتة بـ n8n، وتتبّعًا للإعلانات، ومتاجر إلكترونية، ويعمل عن بُعد.",
    line: "مطور أتمتة وذكاء اصطناعي ومواقع من القاهرة.",
    lead: "أبني مساعدين يفهمون الكلام بالعربية، وأتمتة تتولى الشغل المتكرر، وتتبّعًا يمكنك الوثوق به، ومتاجر إلكترونية. أعمل عن بُعد كمتعاقد، ومع عملاء منذ 2023.",
    facts: [["الاسم", "كريم أمجد، وبالإنجليزية Kareem Amged"], ["المكان", "القاهرة، مصر. توقيت قريب من الخليج ومعظم أوروبا"], ["طريقة العمل", "عن بُعد، كمتعاقد"], ["اللغات", "العربية لغتي الأولى، وأعمل بالإنجليزية"]],
    parts: [
      ["ممكن تبني لي إيه؟", ["مساعد يسمع أو يقرأ، ويحوّل الرسالة إلى سجل مرتب. وأتمتة تربط الأدوات التي يستخدمها فريقك، بـ n8n أو Zapier أو بالكود. وتتبّع يبلّغ عن عملية البيع من المتصفح ومن الخادم. ومتجر إلكتروني، أو منصة كاملة فيها حسابات ودفع ولوحة إدارة."]],
      ["مناسب لمين؟", ["وسطاء عقارات يعملون على واتساب ويكلمون عملاءهم بالعربية. ومتاجر إلكترونية تبيع بالعربية. وفرق صغيرة تنقل البيانات نفسها من أداة إلى أخرى كل يوم. وشركات تريد مطورًا واحدًا يأخذ المنتج من أول فكرة إلى موقع يعمل."]],
      ["بنيت إيه لحد دلوقتي؟", [["MiniBroker AI", "/work/minibroker-ai"], " يحوّل رسالة الوسيط الصوتية إلى بطاقة عميل. و", ["RepoPulse AI", "/work/repopulse-ai"], " يراجع الكود بعد إخفاء مفاتيحه. و", ["رزقي", "/work/rezgee"], " منصة زواج تعمل الآن بالعربية والإنجليزية. و", ["SH للبخور", "/work/sh-bakhoor"], " و", ["هشوشة", "/work/hashousha-bakery"], " متجران سعوديان يعملان الآن. أما ", ["أداة فحص المتاجر", "/work/store-audit-tool"], " فتجد أعطال المتاجر، وقد رد 13 من أول 40 متجرًا كتبت إليها."]],
      ["بتشتغل بالعربي؟", ["نعم. جرّبت MiniBroker AI على جمل مصرية وخليجية، وعلى عربية مكتوبة بحروف إنجليزية. والمتاجر التي أبنيها مرتبة من اليمين إلى اليسار من أول يوم. وهذا الموقع مكتوب مرتين، مرة بكل لغة."]],
      ["ولو الذكاء الاصطناعي غلط؟", ["أعمل حساب ذلك من البداية. تُراجع الإجابة على قالب ثابت قبل حفظها. وإذا توقف مزود، انتقل الطلب إلى مزود ثانٍ، وخلف الاثنين قواعد عادية. وأي شيء يصل إلى العميل يمكن أن ينتظر موافقة إنسان."]],
      ["بتستخدم أدوات إيه؟", ["Python وFastAPI وTypeScript وNode.js وReact وNext.js. وPostgreSQL وSupabase وSQLite للبيانات. وn8n وZapier وClay للأتمتة، وPlaywright لاختبار الصفحات. وDocker وLinux وNginx وGitHub Actions للخوادم. ونماذج لغوية من OpenAI وAnthropic وGoogle وGroq."]],
      ["درست إيه؟", ["بكالوريوس نظم المعلومات الإدارية من جامعة الدلتا للعلوم والتكنولوجيا، وشهادتا Meta للواجهات والخوادم، ومسار React من MCIT وDEPI. ", ["الشهادات الثلاث في الصفحة الرئيسية", "/#hire"], "."]],
      ["نبدأ إزاي؟", ["ابعت المشكلة زي ما هي، بالعربية أو الإنجليزية. ", ["رسالة صوتية على واتساب", WA], " تكفي، أو ", ["رسالة بالبريد", MAIL], "."]],
    ],
  },
};

export default function About({ lang }: { lang: Lang }) {
  const w = ABOUT[lang], c = COPY[lang], home = local(lang, "/");
  const to = (h: string) => (h.startsWith("/#") ? home + h.slice(1) : h.startsWith("/") ? local(lang, h) : h);
  return (
    <>
      <Data of={aboutData(lang, w)} />
      <Frame lang={lang} away={local(lang === "en" ? "ar" : "en", "/about")} bare>
        <article>
          <header className="w-top is-mint l-me">
            <div>
              <h1>{lang === "en" ? "Kareem Amged" : "كريم أمجد"} <span>{w.line}</span></h1>
              <p className="w-lead">{w.lead}</p>
              <p className="d-go"><a className="d-btn" href={MAIL}>{c.write}</a><a className="d-link" href={`${home}#work`}>{c.see}</a></p>
            </div>
            <Me alt={c.alt} first />
          </header>
          <dl className="w-facts">{w.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {w.parts.map(([h, p]) => <section className="w-part" key={h}><h2>{h}</h2><p>{p.map((b, i) => (typeof b === "string" ? b : <a href={to(b[1])} key={i}>{b[0]}</a>))}</p></section>)}
        </article>
      </Frame>
    </>
  );
}
