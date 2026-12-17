import { fileURLToPath } from "node:url";

export default defineNuxtConfig({
  // Bulma global, in eigener Kaskaden-Ebene (siehe assets/basis.css)
  css: [fileURLToPath(new URL("./assets/basis.css", import.meta.url))],
  // Projekte können Layer-Dateien direkt importieren, z. B. um eine Komponente
  // zu erweitern statt zu ersetzen:
  // import LayerPartnerGrid from "#competitions/components/PartnerGrid.vue"
  alias: {
    "#competitions": fileURLToPath(new URL("./", import.meta.url)),
  },
  nitro: {
    // data/ (Liste + Logos) wird mit eingepackt: Ersatz, wenn GitHub nicht erreichbar ist
    serverAssets: [
      {
        baseName: "competitions",
        dir: fileURLToPath(new URL("./data", import.meta.url)),
      },
    ],
  },
});
