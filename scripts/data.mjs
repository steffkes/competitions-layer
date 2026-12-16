// Prüft data/ und erzeugt aus dem Schema, was der Server nutzt: Prüfer und Typen.
//
//   node scripts/data.mjs           prüfen (so läuft es in der GitHub Action)
//   node scripts/data.mjs --write   nach Änderungen am Schema neu erzeugen
//
// Der Prüfer ist vorkompiliert (Ajv standalone) und hat keine Abhängigkeiten.
// So müssen die Seiten, die den Layer nutzen, Ajv nicht installieren.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import Ajv from "ajv";
import standaloneCode from "ajv/dist/standalone/index.js";
import { compile } from "json-schema-to-typescript";
import { isSvg, MAX_LOGO } from "../server/utils/logo.ts";

const file = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => readFileSync(file(p), "utf8");

const DATA = "data/competitions.json";
const LOGOS = "data/logos/";
const BANNER = "// Erzeugt von scripts/data.mjs aus data/competitions.schema.json – nicht von Hand ändern.\n";

const fehler = [];

// 1. Prüfer und Typen erzeugen bzw. mit den eingecheckten vergleichen
const schema = JSON.parse(read("data/competitions.schema.json"));
const ajv = new Ajv({ allErrors: true, code: { source: true, esm: true } });
const validate = ajv.compile(schema);
const generated = {
  // .ts, damit Nitro es mitbündelt; der Code selbst ist reines JavaScript
  "server/generated/validate-competitions.ts":
    BANNER + "// @ts-nocheck\n" + standaloneCode(ajv, validate) + "\n",
  // Der Titel des Schemas ist für Menschen, im Code heißt es CompetitionsData
  "server/generated/competitions.ts": await compile(
    { ...schema, title: "CompetitionsData" },
    "CompetitionsData",
    { bannerComment: BANNER, additionalProperties: false },
  ),
};
for (const [pfad, inhalt] of Object.entries(generated)) {
  if (process.argv.includes("--write")) {
    writeFileSync(file(pfad), inhalt);
    console.log(`geschrieben: ${pfad}`);
  } else {
    let alt = "";
    try { alt = read(pfad); } catch {}
    if (alt !== inhalt) fehler.push(`${pfad} passt nicht zum Schema – "node scripts/data.mjs --write" ausführen`);
  }
}

// Ajv-Meldungen, wo sie allein nichts sagen, verständlicher machen
function meldung(e) {
  switch (e.keyword) {
    case "not":
      return "date und when gleichzeitig – nur eins von beiden";
    case "additionalProperties":
      return `unbekanntes Feld "${e.params.additionalProperty}"`;
    case "enum":
      return `${e.message} (${e.params.allowedValues.join(", ")})`;
    default:
      return e.message;
  }
}

// 2. Daten gegen das Schema, danach was ein Schema nicht kann:
//    echte Kalendertage und vorhandene Logos
const data = JSON.parse(read(DATA));
const gueltig = validate(data);
const vorhanden = new Set(readdirSync(file(LOGOS)));
const benutzt = new Set();
if (!gueltig) {
  for (const e of validate.errors) fehler.push(`${DATA} ${e.instancePath || "/"}: ${meldung(e)}`);
} else {
  data.competitions.forEach((c, i) => {
    const wo = `${DATA} /competitions/${i} (${c.name.join(" ")})`;
    if (c.date) {
      // Das Schema lässt nur Tag 01–31 zu; ein zu großer rutscht in den nächsten Monat
      const [j, m, t] = c.date.split("-").map(Number);
      if (new Date(Date.UTC(j, m - 1, t)).getUTCMonth() !== m - 1) fehler.push(`${wo}: ${c.date} gibt es nicht`);
    }
    if (c.logo) {
      benutzt.add(c.logo);
      if (!vorhanden.has(c.logo)) fehler.push(`${wo}: Logo ${LOGOS}${c.logo} fehlt`);
    }
  });
}

// 3. Die Logos selbst
for (const name of vorhanden) {
  if (!isSvg(read(LOGOS + name))) fehler.push(`${LOGOS}${name}: kein SVG oder größer als ${MAX_LOGO / 1000} KB`);
  else if (gueltig && !benutzt.has(name)) console.warn(`Hinweis: ${LOGOS}${name} wird nicht verwendet`);
}

if (fehler.length) {
  console.error(fehler.map((f) => `✗ ${f}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${data.competitions.length} Veranstaltungen, ${vorhanden.size} Logos – alles gültig`);
