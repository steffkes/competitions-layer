<!-- Bild-Spalte: Foto, Bildmarke als h1, Datums-Sticker.
     Bild, Logo und Verlauf aus app.config (competition.hero), Datum aus event.startDate.
     Verlauf hinter dem Logo nur, wenn der Kontrast sonst nicht reicht (hero.verlauf.mobil/desktop).
     Ohne Datum kein Sticker. Ab dem Tag nach dem Wettkampf (endDate, sonst startDate)
     bleibt er als Info stehen: grau, gerade, „Zuletzt“ statt Wochentag. -->
<script setup>
const { event } = defineProps({
  event: { type: Object, required: true },
});

const { hero } = useAppConfig().competition;

// Tage als "2027-02-27" vergleichen, "heute" in deutscher Zeit (der Server läuft in UTC)
const heute = new Date().toLocaleDateString("sv-SE", {
  timeZone: "Europe/Berlin",
});
const letzterTag = (event.endDate ?? event.startDate)?.slice(0, 10);

const vorbei = Boolean(letzterTag) && letzterTag < heute;

const sticker = event.startDate
  ? {
      weekday: new Date(event.startDate).toLocaleDateString("de-DE", {
        weekday: "long",
      }),
      date: new Date(event.startDate).toLocaleDateString("de-DE", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    }
  : null;
</script>

<template>
  <div class="hero-column" :style="{ '--hero-bild': `url(${hero.image})` }">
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

    <!-- Bildmarke + Datum: Desktop oben auf Höhe der Navigation, mobil am unteren Rand des Bilds -->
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
          vorbei
            ? 'vorbei is-shadowless has-background-light has-text-grey-dark'
            : 'has-background-primary has-text-primary-invert'
        "
      >
        <span class="is-block is-size-7 is-uppercase">{{
          vorbei ? "Zuletzt" : sticker.weekday
        }}</span>
        <span class="is-block is-size-6" :class="{ 'has-text-weight-bold': !vorbei }">{{
          sticker.date
        }}</span>
      </p>
    </div>
  </div>
</template>

<style>
.hero-column {
  position: relative;
  height: 100%;
}
.hero-image {
  background-image: var(--hero-bild);
  background-size: cover;
  background-position: 50% 50%;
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
@media screen and (min-width: 1024px) {
  /* Bildmarke vertikal mittig zur Navigation (.section oben 3rem, Navbar 3.25rem),
     Sticker-Oberkante bündig mit dem ersten Absatz darunter (+ .section 3rem) */
  .hero-brand {
    --logo-hoehe: 60px;
    --nav-mitte: calc(3rem + 3.25rem / 2);
    --inhalt-oben: calc(3rem + 3.25rem + 3rem);
    position: fixed;
    top: calc(var(--nav-mitte) - var(--logo-hoehe) / 2);
    bottom: auto;
    left: 1.5rem;
    right: auto;
    width: calc(42% - 3rem);
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: calc(var(--inhalt-oben) - var(--nav-mitte) - var(--logo-hoehe) / 2);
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
  .hero-logo {
    flex: none;
    width: auto;
  }
  .hero-logo img {
    width: auto;
    height: var(--logo-hoehe);
    max-height: none;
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
