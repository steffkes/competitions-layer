// Defaults für alle Wettkampfseiten. Jedes Projekt überschreibt in seiner
// eigenen app.config.ts nur, was anders ist; Nuxt führt beide tief zusammen.
//
// Achtung: Arrays werden dabei aneinandergehängt, nicht ersetzt. Listen
// (Partner, Navigation) stehen hier deshalb immer leer.
//
// Was zu schema.org gehört (Name, Datum, Ort, Veranstalter), steht nicht hier,
// sondern in event.js des Projekts (useEvent).
export default defineAppConfig({
  competition: {
    // Bild-Spalte links bzw. oben
    hero: {
      image: "/images/hero.jpg",
      logo: "/images/logo.svg",
    },

    // Hauptnavigation: { to, label, toEn?, labelEn?, children? }
    navigation: [],

    // Hinweis über jeder Seite: { title, text?, type? (Bulma-Klasse) } oder null
    notice: null,

    // Teilen-Vorschau (Open Graph / Twitter)
    og: {
      image: "/og.jpg",
      imageWidth: 1200,
      imageHeight: 630,
      imageAlt: "",
    },

    // Partner-Abschnitt über dem Footer, leer = Abschnitt wird nicht gezeigt
    partners: [], // { name, url, logo, size?, class? }
    partnersTitle: "Die Partner",
    partnersText: "Vielen Dank für eure sportliche Unterstützung!",
  },
});
