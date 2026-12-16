// Erzeugt von scripts/data.mjs aus data/competitions.schema.json – nicht von Hand ändern.

/**
 * Nur Daten. Wie etwas aussieht (Farben, "Abgesagt", Datumsformat), legt components/CompetitionsFooter.vue fest.
 */
export interface CompetitionsData {
  $schema?: string;
  /**
   * In der Reihenfolge, in der der Footer sie zeigt.
   *
   * @minItems 1
   */
  competitions: [Competition, ...Competition[]];
}
export interface Competition {
  /**
   * Name, eine Zeile pro Eintrag, z. B. ["Eskalation", "Frankfurt"].
   *
   * @minItems 1
   */
  name: [string, ...string[]];
  /**
   * Link zur Seite, z. B. "//www.eskalation-frankfurt.de". Ohne url ist der Eintrag nicht klickbar.
   */
  url?: string;
  /**
   * Dateiname in data/logos. Ohne Logo zeigt der Footer den Platzhalter.
   */
  logo?: string;
  /**
   * Alt-Text fürs Logo, sonst "Logo <Name>".
   */
  alt?: string;
  /**
   * Datum der Veranstaltung, JJJJ-MM-TT. Der Footer zeigt daraus "Sa, 27.02.27".
   */
  date?: string;
  /**
   * Freier Text, solange es kein Datum gibt, z. B. "Sommer '27".
   */
  when?: string;
  /**
   * confirmed = bestätigt (grün), tentative = vorläufig (blau), cancelled = abgesagt. Ohne Status: neutral grau.
   */
  status?: "confirmed" | "tentative" | "cancelled";
}
