<!-- Bild-Spalte: Foto, Bildmarke als h1, Datums-Sticker, auf Wunsch Tabs.
     Das Logo steht immer am Text, das Datum gegenüber: mobil Logo links und Datum rechts,
     am Desktop (Text rechts neben dem Bild) Logo rechts und Datum links.
     Props: event (Pflicht), hero (überschreibt einzelne Angaben aus app.config competition.hero,
     z. B. wenn eine Website mehrere Wettkämpfe hat: { image, position, tabs })
     Verlauf hinter dem Logo nur, wenn der Kontrast sonst nicht reicht (hero.verlauf.mobil/desktop).
     Sticker aus event.startDate: ohne Datum keiner, mit "2027-05" nur „Mai 2027“. Ab dem Tag nach
     dem Wettkampf (endDate, sonst startDate) bleibt er als Info stehen: grau, gerade, „Zuletzt“
     statt Wochentag. -->
<script setup>
const props = defineProps({
  event: { type: Object, required: true },
  hero: { type: Object, default: () => ({}) },
});

const { competition } = useAppConfig();
const hero = computed(() => ({ ...competition.hero, ...props.hero }));

// position: ein Wert für beide Ansichten oder { mobil, desktop }
const position = (ansicht) =>
  typeof hero.value.position === "string"
    ? hero.value.position
    : (hero.value.position?.[ansicht] ?? "50% 50%");

// Tage als "2027-02-27" vergleichen, "heute" in deutscher Zeit (der Server läuft in UTC)
const heute = new Date().toLocaleDateString("sv-SE", {
  timeZone: "Europe/Berlin",
});

const sticker = computed(() => {
  const { startDate, endDate } = props.event;
  if (!startDate) return null;

  // "2027-05": erst nach Ablauf des Monats vorbei
  const letzterTag = (endDate ?? startDate).slice(0, 10);
  const vorbei = letzterTag < heute.slice(0, letzterTag.length);

  // Der Tag ist nur bekannt, wenn er im Datum steht, sonst würde aus "2027-05" der 1. Mai
  const mitTag = startDate.length >= 10;
  const mitMonat = startDate.length >= 7;
  const datum = new Date(startDate);
  const format = (optionen) => datum.toLocaleDateString("de-DE", optionen);

  return {
    vorbei,
    zeile: vorbei ? "Zuletzt" : mitTag ? format({ weekday: "long" }) : null,
    date: format({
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
      style="min-height: 50vh"
    ></div>

    <!-- @ desktop -->
    <div
      class="is-hidden-touch hero-image"
      :class="{ 'mit-verlauf': hero.verlauf.desktop }"
      style="position: fixed; width: 42%; height: 100%"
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
        v-if="sticker"
        class="sticker box has-text-centered px-4 py-2"
        :class="
          sticker.vorbei
            ? 'vorbei is-shadowless has-background-light has-text-grey-dark'
            : 'has-background-primary has-text-primary-invert'
        "
      >
        <span v-if="sticker.zeile" class="is-block is-size-7 is-uppercase">{{
          sticker.zeile
        }}</span>
        <span
          class="is-block is-size-6"
          :class="{ 'has-text-weight-bold': !sticker.vorbei }"
          >{{ sticker.date }}</span
        >
      </p>
    </div>

    <CompetitionsTabs v-if="hero.tabs?.length" :tabs="hero.tabs" />
  </div>
</template>

<style>
.hero-column {
  --hero-position: var(--hero-position-mobil);
  position: relative;
  height: 100%;
}
.hero-image {
  background-image: var(--hero-bild);
  background-size: cover;
  background-position: var(--hero-position);
}
/* mobil: weicher Schatten aus der Ecke unten links (Bildmarke) */
.hero-image.is-hidden-desktop {
  position: relative;
}
.hero-image.mit-verlauf.is-hidden-desktop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 75% 40% at 0% 100%,
    rgb(0 0 0 / 0.7),
    rgb(0 0 0 / 0.35) 45%,
    transparent 100%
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
/* feste Breite statt width: auto, sonst verschwinden SVGs ohne width/height */
.hero-logo {
  flex: 0 1 220px;
  min-width: 0;
}
.hero-logo img {
  display: block;
  width: 100%;
  max-height: 110px;
  object-fit: contain;
  object-position: left bottom;
  filter: drop-shadow(0 2px 8px rgb(0 0 0 / 0.35));
}
/* mit Tabs (2.625rem hoch): Logo und Datum rücken darüber. Das Logo lässt immer Platz fürs
   Datum, damit es beim Wechsel gleich groß bleibt, auch wenn ein Wettkampf noch keins hat. */
@media screen and (max-width: 1023px) {
  .mit-tabs .hero-brand {
    bottom: calc(1.5rem + 2.625rem);
  }
  .mit-tabs .hero-logo {
    flex: none;
    width: clamp(6rem, 100vw - 14.5rem, 220px);
  }
}
@media screen and (min-width: 1024px) {
  .hero-column {
    --hero-position: var(--hero-position-desktop);
    --logo-hoehe: 60px;
    --nav-mitte: calc(3rem + 3.25rem / 2);
    /* Höhe des ersten Absatzes neben dem Bild (+ .section 3rem), dort beginnen die Tabs */
    --inhalt-oben: calc(3rem + 3.25rem + 3rem);
  }
  /* Bildmarke vertikal mittig zur Navigation (.section oben 3rem, Navbar 3.25rem), rechts am
     Text. Das Datum steht links gegenüber auf gleicher Höhe. */
  .hero-brand {
    position: fixed;
    top: calc(var(--nav-mitte) - var(--logo-hoehe) / 2);
    bottom: auto;
    left: 1.5rem;
    right: auto;
    width: calc(42% - 3rem);
    flex-direction: row-reverse;
    align-items: center;
  }
  /* weicher Schatten aus der Ecke oben rechts, damit die weiße Bildmarke steht */
  .hero-image.mit-verlauf.is-hidden-touch::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse 75% 40% at 100% 0%,
      rgb(0 0 0 / 0.7),
      rgb(0 0 0 / 0.35) 45%,
      transparent 100%
    );
    pointer-events: none;
  }
  /* sehr breite Logos geben nach, wenn es neben dem Datum eng wird */
  .hero-logo {
    flex: 0 1 auto;
    width: auto;
  }
  .hero-logo img {
    width: auto;
    max-width: 100%;
    height: var(--logo-hoehe);
    max-height: none;
    object-position: right center;
  }
}
.sticker.box {
  flex: none;
  margin: 0;
  line-height: 1.15;
  white-space: nowrap;
  transform: rotate(-4deg);
}
/* Termin vorbei: nur noch Info, keine Werbung */
.sticker.vorbei {
  transform: none;
  opacity: 0.75;
}
</style>
