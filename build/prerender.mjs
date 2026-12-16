import { build } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import react from "@vitejs/plugin-react";

await build({
  configFile:false,
  plugins:[react()],
  publicDir:false,
  build:{ssr:"app/page.tsx",outDir:".vinext/static-export",emptyOutDir:false,
         rollupOptions:{output:{entryFileNames:"home.mjs"}}}
});
const { default: Home } = await import("../.vinext/static-export/home.mjs");
const file = "public_html/index.html";
const html = await readFile(file,"utf8");
const markup = renderToString(createElement(Home));
if(!html.includes('<div id="root"></div>') || !markup.includes("<h1")) throw Error("Falha na pré-renderização");
await writeFile(file,html.replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>'));
