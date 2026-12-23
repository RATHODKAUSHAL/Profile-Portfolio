// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing also feeds
// ChatGPT and Copilot search) that every page in the sitemap is new or changed.
// Run after each production deploy:  npm run seo:indexnow
// The key is public by design: IndexNow checks it at https://<site>/<key>.txt.
const KEY = "fde0f62f4dea3703a1bbcb43d767b03e";
const site = (process.env.SITE_URL || "https://kaushalrathod.com").replace(/\/$/, "");
const host = new URL(site).host;

const sitemap = await (await fetch(`${site}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).filter((url) => new URL(url).host === host);
if (!urls.length) throw new Error(`No URLs for ${host} found in ${site}/sitemap.xml`);

const keyCheck = await fetch(`${site}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  throw new Error(`${site}/${KEY}.txt is not live yet. Deploy first, then run this again.`);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs for ${host} → HTTP ${res.status}`);
if (res.status >= 400) console.log(await res.text());
