import { renderSVG } from "uqr";

// QR-Code zur Startseite der Adresse, unter der die Seite gerade läuft. So stimmt er auch,
// wenn ein Projekt mehrere Adressen hat (z. B. nullserie.eskalation-frankfurt.de).
// CompetitionsLayout bindet ihn ein.
export default defineEventHandler((event) => {
  const url = new URL(getRequestURL(event).origin);
  url.searchParams.set("utm_source", "website");
  setResponseHeader(event, "Content-Type", "image/svg+xml");
  return renderSVG(url.toString(), { ecc: "M", border: 4 });
});
