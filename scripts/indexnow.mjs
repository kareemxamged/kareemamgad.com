// Tells Bing, Yandex, Naver and Seznam which pages are new or changed. Run it by hand after a deploy: node scripts/indexnow.mjs
// The key is public by design: the engines read it from the site to see that the message came from its owner.
const site = "https://kareemamgad.com", key = "ca3fd48ceb054ff1c1d3787b57281d5a";
const urlList = [...(await (await fetch(`${site}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("The live sitemap is empty or missing. Nothing was sent.");
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: "kareemamgad.com", key, keyLocation: `${site}/${key}.txt`, urlList }) });
console.log(r.status, r.statusText, urlList.length, "pages");
