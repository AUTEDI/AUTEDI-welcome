// 랜딩 본문을 dist/index.html 에 미리 넣음 → 자바스크립트를 실행하지 않는 검색 로봇도 내용을 읽음
import { readFile, rm, writeFile } from "node:fs/promises";
import { build } from "vite";

const OUT = new URL("../node_modules/.prerender/", import.meta.url);
const HTML = new URL("../dist/index.html", import.meta.url);
const EMPTY_ROOT = '<div id="root"></div>';

await build({
  logLevel: "warn",
  build: { ssr: "src/entry-server.jsx", outDir: "node_modules/.prerender", emptyOutDir: true, copyPublicDir: false },
});
const { render } = await import(new URL("entry-server.js", OUT));

const html = await readFile(HTML, "utf8");
if (!html.includes(EMPTY_ROOT)) throw new Error(`dist/index.html 에 ${EMPTY_ROOT} 가 없어 본문을 넣지 못함`);
await writeFile(HTML, html.replace(EMPTY_ROOT, () => `<div id="root">${render()}</div>`));
await rm(OUT, { recursive: true, force: true });
console.log("본문을 dist/index.html 에 넣음");
