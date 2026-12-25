# competitions-layer

Gemeinsame Basis der Wettkampfseiten von [Gelungenes](https://www.gelungen.es), als
[Nuxt-Layer](https://nuxt.com/docs/getting-started/layers) (Nuxt 3, Bulma 1). Er liefert:

- **Gerüst:** Bild-Spalte, Navigation, Hinweis, Partner, Footer, Meta-Angaben und JSON-LD (`CompetitionsLayout`)
- **Bausteine** für Seiten, in `components/`
- **Veranstaltungsliste** im Footer jeder Seite, zentral gepflegt in `data/`

Ein Projekt liefert Inhalte, Bilder und Farben. Als Beispiel dient die Website von Eskalation Frankfurt.

## Welcher Branch?

| Branch | Inhalt | Für wen |
|---|---|---|
| `main` | nur Footer und Veranstaltungsliste | Seiten mit eigenem Layout |
| `competitions-template` | zusätzlich Gerüst, Navigation und Bausteine | neue Seiten und Seiten, die umgestellt werden |

Diese README beschreibt `competitions-template`.

**Ausnahme `data/`:** Alle Seiten laden die Veranstaltungsliste zur Laufzeit von `main`, egal welchen Branch sie einbinden.

## Einbinden

### 1. `nuxt.config.ts`

```ts
import { existsSync } from "node:fs";

// Liegt der Layer lokal in layers/, lädt Nuxt ihn von selbst. Dann nicht
// zusätzlich von GitHub holen, sonst ist alles doppelt registriert.
const devLayer = existsSync(new URL("./layers/dev-competitions", import.meta.url));

export default defineNuxtConfig({
  extends: devLayer
    ? []
    : [["github:steffkes/competitions-layer#competitions-template", { install: true }]],
});
```

`install: true` installiert die Abhängigkeiten des Layers mit. `bulma` muss in der `package.json` des
Projekts stehen, der Layer lädt es, bringt es aber nicht mit.

### 2. Was das Projekt mitbringen muss

| Datei | Wofür |
|---|---|
| `event.js` | Daten des Wettkampfs nach schema.org (siehe unten) |
| `composables/useEvent.js` | gibt `{ event, subline }` zurück, das Standard-Layout ruft es auf |
| `app.config.ts` | alles, was von den Vorgaben des Layers abweicht |
| `app.vue` | `<NuxtLayout><NuxtPage /></NuxtLayout>` |
| `public/images/hero.jpg`, `public/images/logo.svg` | Bild-Spalte, Pfade änderbar über `competition.hero` |
| `public/og.jpg` | Vorschaubild beim Teilen, 1200 × 630, Aufbau siehe [Vorschaubild](#vorschaubild-ogjpg), Pfad änderbar über `competition.og` |
| `public/favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Icons, Pfade fest |

Den QR-Code zur Seite (`/qr-code.svg`) liefert der Layer. Eine eigene Route oder Datei im Projekt weglassen.

Das Kontaktbild im Footer bringt der Layer mit. Für ein anderes legt das Projekt ein eigenes
`public/images/stefan.jpg` an, das hat Vorrang.

```js
// event.js – geht komplett als JSON-LD auf jede Seite, also nur öffentliche Angaben
export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  name: "Beispiellauf Musterstadt",
  url: "https://www.example.org", // ohne Schrägstrich am Ende, Pfade werden angehängt
  description: "Ein Satz für Suche und Teilen-Vorschau.",
  startDate: "2027-05-08", // optional: ohne Angabe kein Datum im Bild, nach dem Wettkampf steht „Zuletzt“ davor
  organizer: {
    "@type": "Person",
    name: "Vorname Nachname",
    email: "mailto:kontakt@example.org", // Pflicht, sonst bricht der Footer ab
    telephone: "+49 …", // optional: ohne Nummer kein Kontakt-QR-Code
  },
};

// Zeile für den Teilen-Titel, gehört nicht zu schema.org
export const subline = "Untertitel";
```

```js
// composables/useEvent.js
import { event, subline } from "../event";
export const useEvent = async () => ({ event, subline });
```

### 3. `app.config.ts`

Alle Einstellungen stehen mit Vorgabe und Erklärung in der [`app.config.ts`](app.config.ts) des Layers.
Das Projekt trägt nur ein, was anders ist:

```ts
export default defineAppConfig({
  competition: {
    navigation: [
      { to: "/", label: "Start" },
      { label: "Wettkampf", children: [{ to: "/wettkampf/regeln", label: "Regeln" }] },
    ],
    partners: [{ name: "Partner", url: "https://www.example.org", logo: "/partner/logo.svg" }],
  },
});
```

### 4. Farben

Über Bulmas Variablen, in einem `<style>` ohne `scoped`, z. B. in `app.vue`:

```css
:root {
  --bulma-primary-h: 40deg;
  --bulma-primary-s: 63%;
  --bulma-primary-l: 61%;
}
```

**Eine Akzentfarbe, sonst nichts:** Die drei Werte oben sind die einzige Stelle, an der die Akzentfarbe
steht. Alle weiteren Töne werden daraus abgeleitet, nie als fester Wert in Seiten oder Komponenten
(Stefans Regel, Dez 2026). Bewährt hat sich (Eskalation Frankfurt, `layouts/default.vue`):

```css
:root {
  --akzent: hsl(var(--bulma-primary-h) var(--bulma-primary-s) var(--bulma-primary-l));
  --akzent-hover: hsl(var(--bulma-primary-h) var(--bulma-primary-s) calc(var(--bulma-primary-l) - 9%));
  --akzent-text: hsl(var(--bulma-primary-h) var(--bulma-primary-s) 34%); /* Schrift auf hellem Grund */
}
@media (prefers-color-scheme: dark) {
  :root { --akzent-text: var(--akzent); }
}
/* Transparenz: hsl(var(--bulma-primary-h) var(--bulma-primary-s) var(--bulma-primary-l) / 0.12) */
```

#### Verlauf im Hero

Der dunkle Verlauf hinter Logo und Datum ist eine Hilfe, kein Stilmittel. Er wird nur gebraucht, wenn das Foto an der
Stelle nicht dunkel genug ist und das Logo sonst zu wenig Kontrast hat. Handy und Desktop getrennt entscheiden,
das Logo liegt dort auf verschiedenen Stellen des Fotos (mobil unten links, Desktop oben rechts):

```ts
competition: { hero: { verlauf: { desktop: false } } } // Vorgabe: beide true
```

- **Ohne Verlauf**, wenn das weiße Logo auch auf den hellen Stellen dahinter mindestens etwa 3:1 Kontrast hat,
  oder wenn das Logo seinen eigenen Grund mitbringt (z. B. die weiße Scheibe des Münsterturmlaufs).
- **Mit Verlauf** in allen anderen Fällen, besonders bei hellem Himmel oder unruhigem Motiv.
- **Leichter oder in Himmelfarbe:** Wirkt das Schwarz auf blauem Himmel wie ein grauer Schleier, in der `app.vue`
  `background` auf `:root .hero-column .hero-image.mit-verlauf.is-hidden-touch::after` setzen
  (Beispiel: schachmatt-ulm). Auch dann gilt etwa 3:1.
- Bei jedem neuen Hero-Bild neu prüfen, bei verschiedenen Breiten: Der Ausschnitt wandert mit.

#### Ausschnitt, Datum und Tabs im Hero

Das Datum steht als weißer Text beim Logo: mobil rechts unten gegenüber dem Logo, am Desktop links daneben mit
feiner Linie. Das ist bei allen Seiten gleich und nicht einstellbar.

- **Ausschnitt:** `competition.hero.position`, ein Wert für alles (`"43% 60%"`) oder getrennt
  (`{ mobil: "50% 20%", desktop: "50% 0%" }`). Kein eigenes CSS dafür.
- **Datum:** aus `event.startDate`. Steht der Tag noch nicht fest, `"2027-05"` eintragen, im Bild steht dann
  „Mai 2027“.
- **Schrift:** Auf hellen Fotos ohne Verlauf (Beispiel: Münsterturmlauf) `competition.hero.schrift` auf `"dunkel"`
  setzen, je Ansicht (`{ desktop: "dunkel" }`).
- **Mehrere Wettkämpfe auf einer Website** (Beispiel: Fire Trail Allgäu): `competition.hero.tabs` mit
  `{ label, to }` je Wettkampf. Bild und Ausschnitt je Wettkampf gibt das Layout mit:
  `<CompetitionsLayout :event="event" :hero="{ image: '/ort/hero.jpg', position: '40% 60%' }">`

### 5. Eine Seite

```vue
<script setup>
useSeoMeta({ title: "Regeln" }); // der Name des Wettkampfs wird angehängt
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Regeln">Worum es hier geht.</PageIntro>
    </div>
  </section>
</template>
```

Gibt es die Seite auch auf Englisch, bekommen beide Fassungen dieselbe Angabe. Die Navigation zeigt dann den
Sprachumschalter: `definePageMeta({ sprachen: { de: "/regeln", en: "/en/rules" } })`

### 6. Gabelseite

Startseite einer Reihe, die nur auf ihre Wettkämpfe verteilt (Beispiel: Eskalation). Das Layout `gabel` bringt
Meta-Angaben und Footer mit, ohne Bild-Spalte und Navigation. `hero.jpg` und die Route `/qr-code.svg` braucht
es nicht. Ohne `logo` steht der Name als Text oben.

```vue
<script setup>
definePageMeta({ layout: "gabel" });
const { event, subline } = await useEvent();
const ziele = [
  { titel: "Musterstadt", text: "Turm", url: "https://www.example.org", bild: "/images/musterstadt.jpg" },
];
</script>

<template>
  <CompetitionsGabel :event="event" :subline="subline" :ziele="ziele" logo="/images/logo.svg" />
</template>
```

In der `error.vue` dann ebenfalls `<NuxtLayout name="gabel">`, sonst greift das Standard-Layout.

## Vorschaubild (`og.jpg`)

Das Bild, das beim Teilen eines Links erscheint (WhatsApp, Instagram, Facebook …). Es ist die mobile Bild-Spalte
aus `CompetitionsHero` im Querformat: Foto, Logo unten links, Datums-Sticker unten rechts. Vorbild ist das
`og.jpg` von Eskalation Frankfurt.

| | Vorgabe |
|---|---|
| **Format** | 1200 × 630 px, JPG, Qualität etwa 85 %, unter 200 KB, Pfad `public/og.jpg` |
| **Foto** | Das Bild der Bild-Spalte (`competition.hero.image`) oder ein Foto der Strecke, formatfüllend beschnitten. Das Motiv liegt in der Mitte oder oben, die unteren Ecken bleiben ruhig. |
| **Verlauf** | Nur wenn nötig, siehe [Verlauf im Hero](#verlauf-im-hero). Schatten aus der Ecke unten links, damit das weiße Logo steht, wie in `CompetitionsHero` mobil: `radial-gradient(ellipse 75% 40% at 0% 100%, rgb(0 0 0 / 0.7), rgb(0 0 0 / 0.35) 45%, transparent 100%)` |
| **Logo** | `competition.hero.logo` (Bildmarke und Schriftzug, weiß), unten links, Abstand je etwa 58 px zum linken und unteren Rand, etwa 460 px breit (höchstens 135 px hoch). Leichter Schatten wie auf der Seite: `drop-shadow(0 2px 8px rgb(0 0 0 / 0.35))` |
| **Sticker** | Nur im Vorschaubild, die Seite zeigt das Datum als Text. Fläche in `--bulma-primary`, Schrift in `--bulma-primary-invert`, zentriert. Oben der Wochentag in Großbuchstaben, klein; darunter das Datum fett, z. B. „27. Februar 2027“. Beides aus `event.startDate`, auf Deutsch. Etwa 300 × 110 px, leicht abgerundet, um **−4°** gedreht (gegen den Uhrzeigersinn). Immer in der Primärfarbe und mit Wochentag, auch wenn die Seite nach dem Termin „Zuletzt“ zeigt: Das Bild ist statisch. Erst ein dynamisch erzeugtes Vorschaubild könnte den Zustand „Zuletzt“ übernehmen. |
| **Lage Sticker** | Unten rechts, Abstand etwa 40 px rechts und 50 px unten. Unterkante etwa auf Höhe der Unterkante des Logos. |
| **Schrift** | Die der Seite (Bulma-Standard, Systemschrift). Sonst kein Text im Bild, Name und Beschreibung zeigt die Vorschau ohnehin daneben. |
| **Ohne Datum** | Ohne `startDate` kein Sticker, auch die Seite zeigt dann kein Datum. |
| **Variante Ort** | Für Unterseiten eines Wettkampfs mit mehreren Orten (Beispiel Fire Trail Allgäu, `nesselwang/og.jpg`): statt des Stickers unten rechts der Ortsname, weiß, fett, etwa 50 px hoch, rechtsbündig mit etwa 60 px Abstand zum Rand. Darunter optional eine Zeile zum Ort (z. B. „Alpspitzbahn“), normal, etwa 30 px. Unterkante auf Höhe der Unterkante des Logos. Ist der Grund dort hell, derselbe Verlauf gespiegelt aus der Ecke unten rechts. Das Bild liegt unter dem Pfad der Unterseite, z. B. `public/nesselwang/og.jpg`. |

**So entsteht es:** eine HTML-Seite mit genau 1200 × 630 px bauen, mit Foto, Verlauf, Logo und Sticker wie oben,
und als JPG abfotografieren (Headless Chrome, Playwright o. Ä.). So stimmen Farben und Schrift mit der Seite überein.
Die Hilfsseite gehört nicht ins Repo, nur das fertige `og.jpg`.

**Danach prüfen:** Bild in Originalgröße und klein (etwa 400 px breit) ansehen, Datum gegen `event.js` abgleichen.
Messenger halten alte Vorschauen lange fest, ein neues Bild greift oft erst nach Tagen oder mit neuem Dateinamen
(dann `competition.og.image` anpassen).

## Anpassen, von leicht zu schwer

1. **Einstellung** in der `app.config.ts` des Projekts.
2. **Slot:** eigenes `layouts/default.vue`, darin `<CompetitionsLayout :event="event" :subline="subline">`
   und nur die Slots füllen, die anders sind. Der Seiteninhalt kommt als `<slot />` hinein.
   Die Liste der Slots steht oben in `components/CompetitionsLayout.vue`.
3. **Ersetzen:** Eine Datei mit gleichem Namen in `components/` des Projekts gewinnt gegen die des Layers.
   Zum Erweitern lässt sich das Original importieren:
   `import LayerPartnerGrid from "#competitions/components/PartnerGrid.vue"`

Hilft eine Änderung auch anderen Wettkämpfen, gehört sie als Prop oder Einstellung in den Layer. Die Vorgabe
bleibt dabei so, dass sich für bestehende Seiten nichts ändert.

## Lokal am Layer arbeiten

Im Ordner des Projekts:

```bash
git clone -b competitions-template https://github.com/steffkes/competitions-layer.git layers/dev-competitions
```

Danach die Abhängigkeiten im Layer installieren (`npm ci` in `layers/dev-competitions`). Läuft das Projekt über
Docker Compose mit dem Dienst `app` und dem Projekt unter `/app`:

```bash
docker compose run --rm --no-deps -w /app/layers/dev-competitions app npm ci
```

- `layers/` ist ein eigenes Git-Repo und wird **nie** im Projekt committet.
- Nach neuen Dateien oder Änderungen an der Konfiguration des Layers den Dev-Server neu starten.
- **Erst den Layer pushen, dann das Projekt.** Der Deploy holt den Layer von GitHub, nicht aus `layers/`.
- Ein Push auf den Layer baut die Seiten nicht neu. Änderungen am Code kommen mit ihrem nächsten Deploy an.

## Veranstaltungsliste pflegen

Die Liste steht in `data/competitions.json`, die Logos liegen in `data/logos/` (SVG, höchstens 100 KB).
Welche Felder es gibt, erklärt `data/competitions.schema.json`.

- **Die Änderung muss auf `main`.** Dann erscheint sie ohne Deploy auf allen Seiten, wegen des Caches nach
  bis zu etwa einem Tag. Ist GitHub nicht erreichbar oder die Liste ungültig, zeigt die Seite die Kopie aus
  ihrem letzten Build.
- Vor dem Commit prüfen (macht auch die GitHub Action): `node scripts/data.mjs`
- Nach Änderungen am Schema: `node scripts/data.mjs --write`. `server/generated/` nie von Hand ändern.
- Die `competitions.json` im Wurzelverzeichnis ist die alte Fassung für Seiten, die noch nicht neu gebaut
  wurden. Dort nichts Neues eintragen.

## Für Claude: Layer in ein Projekt integrieren

**Vorher lesen:** die `CLAUDE.md` des Projekts, falls es eine gibt, die `app.config.ts` des Layers und die
Kommentare oben in `components/*.vue`. Fehlt der Kommentar, stehen die Props in `defineProps`.
Eine Liste der Komponenten gibt es hier absichtlich nicht, sie wäre sofort veraltet.

**Bestehende Seite umstellen:**

1. `git status` im Projekt ansehen. Fremde offene Änderungen nicht anfassen und nicht mitcommitten.
2. Branch in `nuxt.config.ts` umstellen und die Tabelle unter „Was das Projekt mitbringen muss“ abgleichen.
   Eine eigene Route `/qr-code.svg` und das Paket `qrcode` entfernen, beides kommt aus dem Layer.
3. `@import url("bulma")` aus Layouts und `app.vue` entfernen. Der Layer lädt Bulma in einer eigenen
   Kaskaden-Ebene, ein zweiter Import ohne Ebene überschreibt die Styles.
4. `layouts/default.vue` des Projekts mit `CompetitionsLayout` vergleichen. Was gleich ist, fliegt raus.
   Was abweicht, wird Einstellung oder Slot. Bleibt nichts übrig, die Datei löschen, dann greift das
   Layout des Layers.
5. Navigation, Partner und Hinweis in die `app.config.ts` übernehmen.
6. Gleichnamige Komponenten im Projekt (oft `FaktenLeiste`, `ImageSection`, `MarkIt`, `PartnerGrid`, `QuoteElement`)
   verdecken die des Layers. Erst vergleichen, dann löschen, wenn nichts Eigenes verloren geht.
7. Meta-Angaben und JSON-LD setzt das Gerüst. Doppelte aus dem Projekt entfernen.
8. Eigenes CSS auf Bulma umbauen. Alles, was Bulma sein kann, ist Bulma (grid, level, image, button, Text- und
   Farb-Helfer …). Feste Akzentfarben durch `--bulma-primary` ersetzen. Übrig bleibt nur, was Bulma nicht hat.
9. Wiederkehrende oder in sich geschlossene Bausteine in Komponenten ziehen. Erst nachsehen, ob es sie im Layer oder
   in einer Schwesterseite schon gibt. Offene Punkte dazu stehen in der [`TODO.md`](TODO.md).
10. Hat das Projekt keine `CLAUDE.md`, eine anlegen, mit diesen Grundregeln: Komponente vor Eigenbau, Bulma vor
    eigenem CSS, Daten an einer Stelle, Texte nach Styleguide. Dazu den Verweis aufs Vorschaubild: „`og.jpg` nach
    den Vorgaben im README des Layers, Abschnitt Vorschaubild“. Die Regeln einer Schwesterseite gelten sonst nicht
    automatisch. Vorlage ist die `CLAUDE.md` von Eskalation Frankfurt.
11. Im Browser prüfen: Handy, etwa 1024 px und breiter, hell und dunkel, Dropdowns, Footer, `/qr-code.svg`,
   Konsole ohne Fehler. Danach mit der bisherigen Live-Seite vergleichen.

**Stolperfallen:**

- **Arrays in `app.config` werden aneinandergehängt, nicht ersetzt.** Listen bleiben im Layer deshalb leer.
- Name, Datum, Ort und Veranstalter gehören in `event.js`, nicht in `app.config`.
- Liegt `layers/dev-competitions` im Projekt, gilt lokal dessen Stand und nicht der von GitHub.
  Zuerst dort Branch und Stand prüfen.

**Regeln für Änderungen am Layer:**

- Der Layer steckt in mehreren Seiten. Nichts Wettkampf-Spezifisches fest einbauen, sondern über
  Einstellung, Prop oder Slot lösen.
- Bulma vor eigenem CSS. Eigenes CSS nur, wo Bulma nichts hat.
- Neue Komponenten beschreiben sich im Kommentar ganz oben: wofür sie da sind und welche Props sie nehmen.
  Wer eine Komponente ändert, hält ihn aktuell.
- Das Repo ist öffentlich: keine Schlüssel, keine Daten von Teilnehmenden, nichts Unveröffentlichtes.
- Committen und pushen nur, wenn die Person es verlangt. Dateien einzeln mit `git add` hinzufügen.
