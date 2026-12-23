<!-- Bild-Spalte: Foto, Bildmarke als h1, Datum als Text, auf Wunsch Tabs.
     Das Logo steht immer am Text: mobil Logo links unten und Datum rechts unten im Bild,
     am Desktop (Text rechts neben dem Bild) Logo rechts oben und das Datum direkt links daneben,
     durch eine feine Linie getrennt.
     Props: event (Pflicht), hero (überschreibt einzelne Angaben aus app.config competition.hero,
     z. B. wenn eine Website mehrere Wettkämpfe hat: { image, position, tabs })
     Verlauf hinter Logo und Datum nur, wenn der Kontrast sonst nicht reicht (hero.verlauf).
     Schriftfarbe des Datums: hero.schrift "hell" oder "dunkel", je Ansicht (mobil/desktop).
     Datum aus event.startDate: ohne Angabe keins, mit "2027-05" nur „Mai 2027“. Ab dem Tag nach
     dem Wettkampf (endDate, sonst startDate) steht „Zuletzt“ statt des Wochentags. -->
<script setup>
const props = defineProps({
  event: { type: Object, required: true },
  hero: { type: Object, default: () => ({}) },
});

const { competition } = useAppConfig();
// Datum auf Seiten unter /en/… englisch ("Saturday · 27 February 2027")
const englisch = useEnglisch();
const hero = computed(() => ({ ...competition.hero, ...props.hero }));

// Das Bild ist ein CSS-Hintergrund, den der Browser sonst erst spät entdeckt:
// vorladen, damit der erste Bildschirm (vor allem mobil) schneller steht
useHead({
  link: [
    () => ({ rel: "preload", as: "image", href: hero.value.image, fetchpriority: "high" }),
  ],
});

// position: ein Wert für beide Ansichten oder { mobil, desktop }
const position = (ansicht) =>
  typeof hero.value.position === "string"
    ? hero.value.position
    : (hero.value.position?.[ansicht] ?? "50% 50%");

// Tage als "2027-02-27" vergleichen, "heute" in deutscher Zeit (der Server läuft in UTC)
const heute = new Date().toLocaleDateString("sv-SE", {
  timeZone: "Europe/Berlin",
});

const termin = computed(() => {
  const { startDate, endDate } = props.event;
  if (!startDate) return null;

  // "2027-05": erst nach Ablauf des Monats vorbei
  const letzterTag = (endDate ?? startDate).slice(0, 10);
  const vorbei = letzterTag < heute.slice(0, letzterTag.length);

  // Der Tag ist nur bekannt, wenn er im Datum steht, sonst würde aus "2027-05" der 1. Mai
  const mitTag = startDate.length >= 10;
  const mitMonat = startDate.length >= 7;
  const tag = new Date(startDate);
  const format = (optionen) =>
    tag.toLocaleDateString(englisch.value ? "en-GB" : "de-DE", optionen);

  return {
    zeile: vorbei
      ? englisch.value
        ? "Last time"
        : "Zuletzt"
      : mitTag
        ? format({ weekday: "long" })
        : null,
    datum: format({
      day: mitTag ? "numeric" : undefined,
      month: mitMonat ? "long" : undefined,
      year: "numeric",
    }),
  };
});
</script>

<template>
  <div
    class="hero-column"
    :class="{ 'mit-tabs': hero.tabs?.length }"
    :style="{
      '--hero-bild': `url(${hero.image})`,
      '--hero-position-mobil': position('mobil'),
      '--hero-position-desktop': position('desktop'),
    }"
  >
    <!-- @ mobile + tablet -->
    <div
      class="is-hidden-desktop hero-image"
      :class="{ 'mit-verlauf': hero.verlauf.mobil }"
      style="min-height: 40svh"
    ></div>

    <!-- @ desktop -->
    <div
      class="is-hidden-touch hero-image hero-image-desktop"
      :class="{ 'mit-verlauf': hero.verlauf.desktop }"
    ></div>

    <!-- Bildmarke + Datum: Desktop oben auf Höhe der Navigation, mobil am unteren Rand des Bilds (über den Tabs) -->
    <div class="hero-brand">
      <!-- das Logo (Bildmarke + Schriftzug) ist die Überschrift -->
      <h1 class="hero-logo">
        <NuxtLink to="/">
          <img :src="hero.logo" :alt="event.name" />
        </NuxtLink>
      </h1>

      <p
        v-if="termin"
        class="hero-datum"
        :class="{
          'dunkel-mobil': hero.schrift?.mobil === 'dunkel',
          'dunkel-desktop': hero.schrift?.desktop === 'dunkel',
        }"
      >
        <span v-if="termin.zeile" class="is-block is-uppercase hero-datum-zeile">{{
          termin.zeile
        }}</span>
        <span class="is-block has-text-weight-bold">{{ termin.datum }}</span>
      </p>
    </div>

    <CompetitionsTabs v-if="hero.tabs?.length" :tabs="hero.tabs" />

    <!-- Slot hero-unten aus CompetitionsLayout: positioniert sich selbst (am Desktop relativ
         zur klebenden Bild-Spalte) -->
    <slot />
  </div>
</template>

<style>
.hero-column {
  --hero-position: var(--hero-position-mobil);
  --logo-hoehe: 64px;
  position: relative;
  height: 100%;
}
.hero-image {
  background-image: var(--hero-bild);
  background-size: cover;
  background-position: var(--hero-position);
}
/* mobil: weicher Schatten am unteren Rand, hinter Bildmarke und Datum */
.hero-image.is-hidden-desktop {
  position: relative;
}
.hero-image.mit-verlauf.is-hidden-desktop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgb(0 0 0 / 0.6),
    rgb(0 0 0 / 0.45) 5rem,
    transparent 10rem
  );
  pointer-events: none;
}
.hero-brand {
  position: absolute;
  left: 1.5rem;
  right: 1.5rem;
  bottom: 1.5rem;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  z-index: 10;
}
/* gleiche Höhe an allen Seiten, sehr breite Logos geben neben dem Datum nach */
.hero-logo {
  flex: 0 1 auto;
  min-width: 0;
}
.hero-logo img {
  display: block;
  width: auto;
  max-width: 100%;
  height: var(--logo-hoehe);
  max-height: none;
  object-fit: contain;
  object-position: left bottom;
  filter: drop-shadow(0 2px 8px rgb(0 0 0 / 0.35));
}
/* rechts und unten bündig: Die Grundlinie sitzt auf der Unterkante des Logos,
   deshalb der negative Abstand (Platz unter der Grundlinie) */
.hero-datum {
  flex: none;
  margin-bottom: -0.28em;
  color: #fff;
  line-height: 1.3;
  text-align: right;
  text-shadow:
    0 1px 3px rgb(0 0 0 / 0.7),
    0 0 12px rgb(0 0 0 / 0.5);
  white-space: nowrap;
}
.hero-datum-zeile {
  font-size: 0.8125rem;
  font-weight: 500;
}
@media screen and (max-width: 1023px) {
  .hero-datum.dunkel-mobil {
    color: #1f1f1f;
    text-shadow: none;
  }
  /* mit Tabs (2.625rem hoch): Logo und Datum rücken darüber */
  .mit-tabs .hero-brand {
    bottom: calc(1.5rem + 2.625rem);
  }
}
@media screen and (min-width: 1024px) {
  /* Die Bild-Spalte klebt oben, solange daneben Inhalt kommt. Darunter läuft die
     Veranstaltungsliste über die ganze Breite: dort scrollt das Bild mit weg.
     42vw statt Spaltenbreite (41,67 %), wie bisher beim fixierten Bild (ImageSection rechnet damit). */
  .hero-column {
    position: sticky;
    top: 0;
    width: 42vw;
    height: 100vh;
    --hero-position: var(--hero-position-desktop);
    --logo-hoehe: 60px;
    --nav-mitte: calc(3rem + 3.25rem / 2);
    /* Höhe des ersten Absatzes neben dem Bild (+ .section 3rem), dort beginnen die Tabs */
    --inhalt-oben: calc(3rem + 3.25rem + 3rem);
  }
  /* Bildmarke vertikal mittig zur Navigation (.section oben 3rem, Navbar 3.25rem), rechts am
     Text. Das Datum steht direkt links daneben, mittig zum Logo. */
  .hero-image-desktop {
    position: absolute;
    inset: 0;
  }
  .hero-brand {
    position: absolute;
    top: calc(var(--nav-mitte) - var(--logo-hoehe) / 2);
    bottom: auto;
    left: 1.5rem;
    right: auto;
    width: calc(100% - 3rem);
    flex-direction: row-reverse;
    align-items: center;
    justify-content: flex-start;
    gap: 1.125rem;
  }
  /* weicher Schatten am oberen Rand, damit Bildmarke und Datum stehen */
  .hero-image.mit-verlauf.is-hidden-touch::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgb(0 0 0 / 0.75),
      rgb(0 0 0 / 0.6) 90px,
      transparent 240px
    );
    pointer-events: none;
  }
  .hero-logo img {
    object-position: right center;
  }
  .hero-datum {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 44px;
    margin-bottom: 0;
    padding-right: 1.125rem;
    border-right: 1px solid currentColor;
    text-shadow: 0 1px 6px rgb(0 0 0 / 0.5);
  }
  .hero-datum.dunkel-desktop {
    color: #1f1f1f;
    text-shadow: none;
  }
}
</style>
