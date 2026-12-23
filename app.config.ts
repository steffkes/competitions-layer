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
      // Bildausschnitt (background-position): ein Wert oder { mobil, desktop }
      position: "50% 50%",
      // Dunkler Verlauf hinter Logo und Datum. Nur, wenn das Foto dort nicht dunkel genug ist:
      // README, Abschnitt „Verlauf im Hero“
      verlauf: { mobil: true, desktop: true },
      // Schrift des Datums: "hell" (weiß) oder "dunkel" für helle Fotos ohne Verlauf
      schrift: { mobil: "hell", desktop: "hell" },
      // Umschalter zwischen Wettkämpfen derselben Website: { label, to }, leer = keine Tabs
      tabs: [],
    },

    // Hauptnavigation: { to, label, toEn?, labelEn?, children? }
    navigation: [],

    // Hinweis über jeder Seite: { title, text?, type? (Bulma-Klasse) } oder null
    notice: null,

    // Was auf der Seite „Allgemeine Bedingungen“ gilt (<AllgemeineBedingungen>)
    bedingungen: {
      atemschutz: "ohne", // "ohne" | "mit" | "beides"
      team: false, // Teamwertung: Abstand, niemanden tragen
      g26OhnePA: false, // G 26.3 auch ohne PA Pflicht
      musik: true, // Kopfhörer erlaubt
      ausfallOhneErstattung: true, // höhere Gewalt: Startgebühr wird einbehalten
    },

    // Teilen-Vorschau (Open Graph / Twitter). Wie das Bild aussieht und entsteht:
    // README, Abschnitt „Vorschaubild“
    og: {
      image: "/og.jpg",
      imageWidth: 1200,
      imageHeight: 630,
      imageAlt: "",
    },

    // Partner-Abschnitt über dem Footer, leer = Abschnitt wird nicht gezeigt
    partners: [], // { name, url, logo, size?, class? }
    partnersOhneLogo: [], // Namen, stehen als Text unter den Logos: „und …“
    partnersTitle: "Die Partner",
    partnersText: "Vielen Dank für eure sportliche Unterstützung!",
    // dasselbe auf Seiten unter /en/…
    partnersTitleEn: "Our partners",
    partnersTextEn: "Many thanks for your sporting support!",
  },
});
