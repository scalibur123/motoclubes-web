// Pone en la web las páginas legales con EL MISMO texto que lleva la app (castellano). Uso, desde motoclubes-web:
//   node herramientas/legal-desde-la-app.mjs /ruta/a/motoclubes-v2     (con sus node_modules)
// PRIVACIDAD-17-1 · TERMINOS-3-1 (17-dic-2026): antes se copiaba a mano y la web se quedaba atrás (privacidad 1.5, cookies 1.1).
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const app = path.resolve(process.argv[2] ?? "");
const { build } = await import(pathToFileURL(path.join(app, "node_modules/esbuild/lib/main.js")).href);
const DOCS = [["privacidad", "PrivacidadTexto"], ["terminos", "TerminosTexto"], ["cookies", "CookiesTexto"]];
for (const [dir, comp] of DOCS) {
  const ent = path.join(app, `.legal-${dir}.tsx`), sal = path.join("/tmp", `legal-${dir}.cjs`);
  fs.writeFileSync(ent, `import {renderToStaticMarkup as r} from "react-dom/server"; import {${comp} as C} from "@/components/legal/${comp}"; module.exports = r(<C/>);`);
  try { await build({ entryPoints: [ent], bundle: true, platform: "node", format: "cjs", outfile: sal, jsx: "automatic", tsconfig: path.join(app, "tsconfig.json"), define: { "import.meta.env": "{}" }, logLevel: "error" }); }
  finally { fs.unlinkSync(ent); }
  let h = (await import(pathToFileURL(sal).href + "?" + Date.now())).default;
  const ver = h.match(/MOTOCLUBes (?:·|—) (Versión [^<]+)<\/p>/); if (!ver) throw new Error("sin versión: " + dir);
  h = h.replace(/<p class="[^"]*">MOTOCLUBes (?:·|—) Versión [^<]+<\/p>/, "").replace(/ class="[^"]*"/g, "").replace(/<\/?div>/g, "");
  h = h.replace(/<p>(Contacto: admin@motoclubes\.es[^<]*)<\/p>\s*$/, '<p class="contacto">$1</p>').replace(/(<\/(?:p|h2|ul|table|li)>|<ul>)/g, "$1\n");
  const f = `legal/${dir}/index.html`; let s = fs.readFileSync(f, "utf8");
  const a = s.indexOf("<main>"), b = s.indexOf("</main>"); if (a < 0 || b < 0) throw new Error(f);
  s = s.slice(0, a) + "<main>\n" + h.trim() + "\n" + s.slice(b);
  s = s.replace(/<p class="version">[^<]*<\/p>/, `<p class="version">MOTOCLUBes — ${ver[1].replace(" · ", " — ")}</p>`);
  fs.writeFileSync(f, s); console.log(f, ver[1], h.length);
}
