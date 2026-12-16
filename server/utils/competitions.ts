// Daten und Logos der Veranstaltungen liegen in data/ in diesem Repository.
// Die Seiten laden sie zur Laufzeit von GitHub, ein Push aktualisiert also
// jeden Footer ohne neuen Deploy. Wie etwas aussieht (Farben, "Abgesagt",
// Datumsformat), legt allein CompetitionsFooter.vue fest.
//
// Die alte competitions.json im Wurzelverzeichnis lesen nur noch Seiten,
// die vor dieser Umstellung gebaut wurden. Sie kann weg, sobald alle neu
// deployt sind.
import bundled from "../../data/competitions.json";
// Das Schema ist die einzige Quelle für Regeln und Typen, hier wird nichts
// nachgebaut. Prüfer und Typen erzeugt scripts/data.mjs daraus.
import schema from "../../data/competitions.schema.json";
import validateRaw from "../generated/validate-competitions";
import type { Competition, CompetitionsData } from "../generated/competitions";
import { isSvg } from "./logo";

export type { Competition };

const validate = validateRaw as {
  (data: unknown): data is CompetitionsData;
  errors?: { instancePath: string; message?: string }[] | null;
};

const BASE =
  "https://raw.githubusercontent.com/steffkes/competitions-layer/main/data";

const DAY = 60 * 60 * 24;

// Für den Routen-Parameter der Logo-Route, dieselbe Regel wie für "logo" in den Daten
const LOGO_NAME = new RegExp(schema.definitions.competition.properties.logo.pattern);

function competitionsFrom(data: unknown): Competition[] {
  if (!validate(data)) {
    const e = validate.errors?.[0];
    throw new Error(`invalid data/competitions.json: ${e?.instancePath || "/"} ${e?.message}`);
  }
  return data.competitions;
}

// Nur Erfolge werden gespeichert (einen Tag). Ein Fehler wirft, dann bleibt
// eine ältere gespeicherte Fassung stehen und der nächste Aufruf versucht es neu.
const fetchList = defineCachedFunction(
  async () => {
    const data = await $fetch<unknown>(`${BASE}/competitions.json`, {
      parseResponse: JSON.parse,
      timeout: 3000,
    });
    return competitionsFrom(data);
  },
  { name: "competitions-v2", getKey: () => "list", maxAge: DAY, swr: true },
);

export async function loadCompetitions(): Promise<Competition[]> {
  try {
    return await fetchList();
  } catch (error) {
    console.warn("[competitions] using bundled list:", (error as Error).message);
    return competitionsFrom(bundled);
  }
}

const fetchLogo = defineCachedFunction(
  async (name: string) => {
    const svg = await $fetch<string>(`${BASE}/logos/${name}`, {
      responseType: "text",
      timeout: 3000,
    });
    if (!isSvg(svg)) throw new Error(`invalid logo ${name}`);
    return svg;
  },
  { name: "competitions-v2-logo", getKey: (name: string) => name, maxAge: DAY, swr: true },
);

export async function loadLogo(name: string): Promise<string | null> {
  if (!LOGO_NAME.test(name)) return null;
  try {
    return await fetchLogo(name);
  } catch (error) {
    console.warn("[competitions] using bundled logo:", (error as Error).message);
    const raw = await useStorage("assets:competitions").getItemRaw(`logos:${name}`);
    const svg = raw == null ? null : typeof raw === "string" ? raw : new TextDecoder().decode(raw);
    return isSvg(svg) ? svg : null;
  }
}
