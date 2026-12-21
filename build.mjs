import { build } from "esbuild";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createServer } from "node:http";

async function render(entry, style, title, description) {
const result = await build({
  entryPoints: [entry],
  bundle: true,
  minify: true,
  write: false,
  loader: { ".webp": "dataurl", ".jpg": "dataurl", ".pdf": "base64" },
  legalComments: "inline",
});
const css = readFileSync(style, "utf8");
const script = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<style>${css}</style></head><body><div id="root"></div><script>${script}</script></body></html>`;
}
const page = await render("src/main.tsx", "src/style.css",
  "Rahul Rajendran · Product Engineer &amp; Proprietor",
  "Rahul Rajendran is a product engineer and proprietor of Ritera Publishing. Explore his work in software, product design and AR.");
const ritera = await render("src/CaseStudy.tsx", "src/case.css",
  "Ritera Author Workspace · Rahul Rajendran",
  "How I rebuilt the Ritera author portal to make sales, royalties and payouts easier to follow.");
const ask = await render("src/AskStudy.tsx", "src/ask.css",
  "Ask Rahul · Rahul Rajendran",
  "How I built and evaluated a résumé assistant with Python, MiniLM, FAISS and Groq.");
mkdirSync("dist/work/ask-rahul", { recursive: true });
writeFileSync("dist/work/ask-rahul/index.html", ask);
mkdirSync("dist/work/ritera", { recursive: true });
writeFileSync("dist/work/ritera/index.html", ritera);
writeFileSync("dist/index.html", page);
const studies = new Map();
for (const [slug, name] of [["infinity-gst", "LedgerFlow"], ["trackpwd", "TrackPWD"]]) {
  const html = await render("src/LegacyStudy.tsx", "src/legacy.css", name + " · Rahul Rajendran", name + " case study by Rahul Rajendran");
  const route = "/work/" + slug;
  studies.set(route, html);
  mkdirSync("dist" + route, {recursive:true});
  writeFileSync("dist" + route + "/index.html", html);
}
if (process.argv.includes("--serve")) {
  createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    const path = req.url.split("?")[0];
    const route = path.replace(/\/(index\.html)?$/, "");
    res.end(route === "/work/ritera" ? ritera : route === "/work/ask-rahul" ? ask : studies.get(route) ?? page);
  }).listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
}
