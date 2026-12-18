// LEGAL-WEB-IDIOMAS-1 (18-dic-2026, sí de Mario 09:39): la política de privacidad y los términos de la web en los idiomas de la app, con
// EL MISMO texto que la app (sus componentes de cada idioma). Cada idioma en su dirección: /legal/privacidad/en/, /legal/terminos/fr/…
// El castellano sigue en /legal/privacidad/ (lo pone herramientas/legal-desde-la-app.mjs). Esta pone además, en todas (también la de
// castellano), la línea de idiomas de arriba y los «hreflang» de la cabecera.
// Uso, desde motoclubes-web:  node herramientas/legal-idiomas.mjs /ruta/a/motoclubes-v2   (con sus node_modules)
// Un idioma se pone solo si la app tiene su componente (el alemán, cuando esté: PrivacidadTextoDe y TerminosTexto.de).
// Tercer argumento (opcional): solo esos idiomas, p. ej. «de» (los demás se quedan como están; la línea de idiomas cuenta los que ya hay).
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const app = path.resolve(process.argv[2] ?? "");
const SOLO = process.argv[3] ? process.argv[3].split(",") : null;
const { build } = await import(pathToFileURL(path.join(app, "node_modules/esbuild/lib/main.js")).href);

const IDIOMAS = ["es", "ca", "en", "fr", "pt", "it", "de"];
const NOMBRE = { es: "Español", ca: "Català", en: "English", fr: "Français", pt: "Português", it: "Italiano", de: "Deutsch" };
const T = {
  privacidad: { es: "Política de privacidad", ca: "Política de privacitat", en: "Privacy policy", fr: "Politique de confidentialité", pt: "Política de privacidade", it: "Informativa sulla privacy", de: "Datenschutzerklärung" },
  terminos: { es: "Términos y condiciones", ca: "Termes i condicions", en: "Terms and conditions", fr: "Conditions générales", pt: "Termos e condições", it: "Termini e condizioni", de: "Allgemeine Geschäftsbedingungen" },
  aviso: { es: "Aviso legal", ca: "Avís legal", en: "Legal notice", fr: "Mentions légales", pt: "Aviso legal", it: "Note legali", de: "Impressum" },
  cookies: { es: "Política de cookies", ca: "Política de galetes", en: "Cookie policy", fr: "Politique de cookies", pt: "Política de cookies", it: "Informativa sui cookie", de: "Cookie-Richtlinie" },
  foro: { es: "Normas del foro", ca: "Normes del fòrum", en: "Forum rules", fr: "Règles du forum", pt: "Regras do fórum", it: "Regole del forum", de: "Forenregeln" },
  enEs: { es: "", ca: " (en castellà)", en: " (in Spanish)", fr: " (en espagnol)", pt: " (em espanhol)", it: " (in spagnolo)", de: " (auf Spanisch)" },
};
// [carpeta de la web, fichero del componente en la app, nombre del componente] por idioma (el castellano no se rehace aquí).
const L = (l) => l[0].toUpperCase() + l.slice(1);
const DOCS = {
  privacidad: (l) => ["PrivacidadTexto.idiomas", `PrivacidadTexto${L(l)}`],
  terminos: (l) => [`TerminosTexto.${l}`, `TerminosTexto${L(l)}`],
};
const URL = (doc, l) => `https://www.motoclubes.es/legal/${doc}/${l === "es" ? "" : l + "/"}`;

async function render(fichero, comp) {
  const src = path.join(app, "src/components/legal", fichero + ".tsx");
  if (!fs.existsSync(src) || !fs.readFileSync(src, "utf8").includes(`export function ${comp}(`)) return null;
  const ent = path.join(app, `.legal-idioma-${comp}.tsx`), sal = path.join("/tmp", `legal-${comp}.cjs`);
  fs.writeFileSync(ent, `import {renderToStaticMarkup as r} from "react-dom/server"; import {${comp} as C} from "@/components/legal/${fichero}"; module.exports = r(<C/>);`);
  try { await build({ entryPoints: [ent], bundle: true, platform: "node", format: "cjs", outfile: sal, jsx: "automatic", tsconfig: path.join(app, "tsconfig.json"), define: { "import.meta.env": "{}" }, logLevel: "error" }); }
  finally { fs.unlinkSync(ent); }
  return (await import(pathToFileURL(sal).href + "?" + Date.now())).default;
}

const hay = { privacidad: { es: true }, terminos: { es: true } };
const textos = {};
for (const doc of Object.keys(DOCS)) for (const l of IDIOMAS.slice(1)) {
  if (SOLO && !SOLO.includes(l)) { if (fs.existsSync(`legal/${doc}/${l}/index.html`)) hay[doc][l] = true; continue; }
  const [f, c] = DOCS[doc](l);
  const h = await render(f, c);
  if (h) { hay[doc][l] = true; textos[`${doc}/${l}`] = h; }
}

function lineaIdiomas(doc, actual) {
  return `<p class="idiomas">` + IDIOMAS.filter((l) => hay[doc][l]).map((l) => l === actual
    ? `<strong>${NOMBRE[l]}</strong>` : `<a href="/legal/${doc}/${l === "es" ? "" : l + "/"}" hreflang="${l}" lang="${l}">${NOMBRE[l]}</a>`).join(" · ") + `</p>`;
}
function alternos(doc) {
  return IDIOMAS.filter((l) => hay[doc][l]).map((l) => `<link rel="alternate" hreflang="${l}" href="${URL(doc, l)}">`).join("\n")
    + `\n<link rel="alternate" hreflang="x-default" href="${URL(doc, "es")}">`;
}
const CSS = `.idiomas{margin-top:14px;font-size:13px;color:rgba(255,255,255,0.45)}
.idiomas a{font-weight:600}
.nota{border:1px solid rgba(255,255,255,0.15);border-radius:12px;padding:12px 14px;font-size:13px;color:rgba(255,255,255,0.6)}`;

function marcar(s, doc, l) {
  // quita lo que pusiera una pasada anterior y lo vuelve a poner
  s = s.replace(/\n?[ \t]*<p class="idiomas">.*?<\/p>/s, "").replace(/\n[ \t]+\n<\/header>/, "\n</header>").replace(/\n?<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g, "");
  s = s.replace(/(<p class="version">[^<]*<\/p>)/, `$1\n  ${lineaIdiomas(doc, l)}`);
  s = s.replace(/(<link rel="canonical" href="[^"]*">)/, `$1\n${alternos(doc)}`);
  if (!s.includes(".idiomas{")) s = s.replace("</style>", CSS + "\n</style>");
  return s;
}

for (const doc of Object.keys(DOCS)) {
  const fes = `legal/${doc}/index.html`;
  const base = fs.readFileSync(fes, "utf8");
  fs.writeFileSync(fes, marcar(base, doc, "es"));
  for (const l of IDIOMAS.slice(1)) {
    if (!hay[doc][l]) continue;
    if (!textos[`${doc}/${l}`]) { const f = `legal/${doc}/${l}/index.html`; fs.writeFileSync(f, marcar(fs.readFileSync(f, "utf8"), doc, l)); continue; }
    let h = textos[`${doc}/${l}`];
    const ver = h.match(/<p class="[^"]*">MOTOCLUBes (?:·|—) ([^<]+)<\/p>/);
    if (!ver) throw new Error(`sin versión: ${doc}/${l}`);
    h = h.replace(ver[0], "").replace(/<p class="rounded-xl[^"]*">/, '<p data-nota="1">').replace(/ class="[^"]*"/g, "").replace(/<\/?div>/g, "")
      .replace('<p data-nota="1">', '<p class="nota">').replace(/(<\/(?:p|h2|ul|table|li)>|<ul>)/g, "$1\n");
    let s = base;
    const a = s.indexOf("<main>"), b = s.indexOf("</main>");
    if (a < 0 || b < 0) throw new Error(fes);
    s = s.slice(0, a) + "<main>\n" + h.trim() + "\n" + s.slice(b);
    s = s.replace('<html lang="es">', `<html lang="${l}">`)
      .replace(/<title>[^<]*<\/title>/, `<title>${T[doc][l]} — MOTOCLUBes</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${T[doc][l]} — MOTOCLUBes · MOTOCLUBES TECH S.L.U., NIF B88765003.">`)
      .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL(doc, l)}">`)
      .replace(/<h1>[^<]*<\/h1>/, `<h1>${T[doc][l]}</h1>`)
      .replace(/<p class="version">[^<]*<\/p>/, `<p class="version">MOTOCLUBes — ${ver[1].replace(/ · /g, " — ")}</p>`);
    // el pie: privacidad y términos a su idioma; aviso, cookies y foro solo están en castellano (se dice)
    const otro = doc === "privacidad" ? "terminos" : "privacidad";
    const enlace = (d) => hay[d]?.[l] ? `<a href="/legal/${d}/${l}/">${T[d][l]}</a>` : `<a href="/legal/${d}/">${T[d][l]}${T.enEs[l]}</a>`;
    s = s.replace(/<div class="otras">.*?<\/div>/s, `<div class="otras">${enlace(otro)}${enlace("aviso")}${enlace("cookies")}${enlace("foro")}</div>`)
      .replace(", España<br>", ", " + { ca: "Espanya", en: "Spain", fr: "Espagne", pt: "Espanha", it: "Spagna", de: "Spanien" }[l] + "<br>");
    fs.mkdirSync(`legal/${doc}/${l}`, { recursive: true });
    fs.writeFileSync(`legal/${doc}/${l}/index.html`, marcar(s, doc, l));
    console.log(`legal/${doc}/${l}/index.html`, ver[1], h.length);
  }
}
