import { fileURLToPath } from "node:url";

export default defineNuxtConfig({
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
