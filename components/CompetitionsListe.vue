<!-- Veranstaltungsliste aller Wettkämpfe plus Herkunft und Kalender-Hinweis.
     Steht in CompetitionsFooter (Default) oder, bei Seiten mit Bild-Spalte, in
     CompetitionsLayout unter beiden Spalten über die ganze Breite. -->
<template>
  <footer class="footer p-0">
    <section class="section">
      <div class="container is-max-desktop liste-container">
        <!-- Desktop/Tablet: große Kacheln im Bulma-Grid -->
        <div id="events" class="grid mb-6 is-hidden-mobile">
          <div
            v-for="c in competitions"
            :key="c.key"
            class="cell has-text-centered"
            :class="{ 'is-cancelled': c.cancelled }"
            style="justify-self: center"
          >
            <component :is="c.url ? 'a' : 'div'" :href="c.url" class="name">
              <figure class="image is-128x128" :class="{ platzhalter: c.platzhalter }">
                <img :src="c.logo" :alt="c.alt" />
              </figure>

              <span v-for="part in c.name" :key="part">{{ part }}</span>
            </component>
            <span v-if="c.label" class="tag mt-1" :class="c.tag">{{
              c.label
            }}</span>
          </div>
        </div>

        <!-- Handy: kompakte Liste aus Bulma-media (Logo, Name, Datum rechts) -->
        <div class="liste-mobil is-hidden-tablet mb-5">
          <component
            :is="c.url ? 'a' : 'div'"
            v-for="c in competitions"
            :key="c.key"
            :href="c.url"
            class="media is-align-items-center mt-0 pt-0"
            :class="{ 'is-cancelled': c.cancelled }"
          >
            <figure class="media-left image is-48x48" :class="{ platzhalter: c.platzhalter }">
              <img :src="c.logo" :alt="c.alt" />
            </figure>
            <div class="media-content name">{{ c.name.join(" ") }}</div>
            <div v-if="c.label" class="media-right">
              <span class="tag" :class="c.tag">{{ c.label }}</span>
            </div>
          </component>
        </div>

        <div class="meta">
          <p class="ursprung">
            <img :src="schanzenlauf" alt="" />
            <span>
              {{ englisch ? "It all started in 2023 with the" : "Alles begann 2023 mit dem" }}
              <a href="//www.schanzenlauf-oberstdorf.de"
                >Schanzenlauf Oberstdorf</a
              >.
            </span>
          </p>

          <p class="ursprung kalender">
            <img :src="firefighterCompetitions" alt="" />
            <span>
              {{ englisch ? "Listed on" : "Gelistet bei" }}
              <a href="//firefighter-competitions.gelungen.es"
                >Firefighter Competitions</a
              >
            </span>
          </p>
        </div>
      </div>
    </section>
  </footer>
</template>

<script setup>
import platzhalter from "../assets/competitions/platzhalter.svg";
import schanzenlauf from "../assets/competitions/schanzenlauf-oberstdorf.svg";
import firefighterCompetitions from "../assets/firefighter-competitions.svg";

// Daten (inkl. Logos) kommen zur Laufzeit aus data/ im Layer-Repo, siehe
// server/utils/competitions.ts. Wie sie aussehen, legt nur diese Datei fest.
const { data } = await useFetch("/api/competitions", {
  key: "competitions",
  default: () => [],
});

// Status -> Bulma-Tag; ohne Status bleibt der Tag neutral grau
const TAG = {
  confirmed: "is-success",
  tentative: "is-info",
  cancelled: "is-danger is-light",
};

const englisch = useEnglisch();

const WOCHENTAG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const WEEKDAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2027-02-27" -> "Sa, 27.02.27", englisch "Sat, 27 Feb 27"
// (rein aus dem String, keine Zeitzone im Spiel)
function datum(iso) {
  const [j, m, t] = iso.split("-").map(Number);
  const wochentag = new Date(Date.UTC(j, m - 1, t)).getUTCDay();
  const zwei = (n) => String(n).padStart(2, "0");
  if (englisch.value) return `${WEEKDAY[wochentag]}, ${t} ${MONTH[m - 1]} ${zwei(j % 100)}`;
  return `${WOCHENTAG[wochentag]}, ${zwei(t)}.${zwei(m)}.${zwei(j % 100)}`;
}

// "when" ist freier deutscher Text aus den Daten ("Sommer '27"). Die Daten bekommen
// bewusst kein zweites Feld (andere Seiten prüfen sie gegen das Schema), daher hier
// die üblichen Wörter; Unbekanntes bleibt, wie es ist.
const WANN_EN = [
  ["Auch wieder", "Back in"],
  ["Irgendwann", "Sometime in"],
  ["Frühjahr", "Spring"],
  ["Frühling", "Spring"],
  ["Sommer", "Summer"],
  ["Herbst", "Autumn"],
];
function wannEnglisch(text) {
  return WANN_EN.reduce((t, [de, en]) => t.replace(de, en), text);
}

function label(c) {
  if (c.status === "cancelled") return englisch.value ? "Cancelled" : "Abgesagt";
  if (c.date) return datum(c.date);
  if (!c.when) return "";
  return englisch.value ? wannEnglisch(c.when) : c.when;
}

const competitions = computed(() =>
  data.value.map((c) => ({
    ...c,
    key: c.name.join(" "),
    alt: c.alt ?? "Logo " + c.name.join(" "),
    logo: c.logo ?? platzhalter,
    platzhalter: !c.logo,
    cancelled: c.status === "cancelled",
    tag: TAG[c.status] ?? "",
    label: label(c),
  })),
);
</script>

<style scoped>
#events .name span {
  display: block;
}
.meta {
  border-top: 1px solid #e5e5e5;
  padding-top: 1.5rem;
  font-size: 0.8rem;
  line-height: 1.6;
  color: #9a9a9a;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 2rem;
  align-items: start;
}
@media screen and (max-width: 768px) {
  .meta {
    grid-template-columns: 1fr;
  }
}
.meta a {
  color: #6a6a6a;
  text-decoration: underline;
  text-decoration-color: #d0d0d0;
  text-underline-offset: 2px;
}
.meta a:hover {
  color: #363636;
}
.ursprung {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}
.ursprung img {
  flex: none;
  width: 20px;
  height: 20px;
  filter: grayscale(1);
  opacity: 0.6;
}
.kalender {
  justify-content: flex-end;
}
@media screen and (max-width: 768px) {
  .kalender {
    justify-content: flex-start;
  }
}
/* ohne Logo: leerer Kreis, durchsichtig mit 1 px sehr heller Linie (wirkt wie ein leichter Schatten) */
.platzhalter {
  border-radius: 50%;
  outline: 1px solid rgba(0, 0, 0, 0.07);
  outline-offset: -1px;
}
.platzhalter img {
  visibility: hidden;
}
.is-cancelled img {
  filter: grayscale(1);
  opacity: 0.35;
}
.is-cancelled .name,
.is-cancelled .name span {
  text-decoration: line-through;
  color: #9a9a9a;
}
/* mobil: Bulmas media ohne Trennlinie. media-spacing bleibt (Abstand Logo/Name/Datum),
   den vertikalen Teil davon nehmen mt-0/pt-0 im Markup weg; Zeilenabstand kommt nur
   aus block-spacing, wie die alte kompakte Liste */
.liste-mobil .media {
  --bulma-media-border-size: 0;
  --bulma-block-spacing: 0.75rem;
}
/* Bulmas is-row-gap-6 bringt kein passendes 3rem */
#events.grid {
  row-gap: 3rem;
}
/* am Desktop über die ganze Breite: Kacheln in einer Reihe statt mehrerer, braucht weniger Höhe */
@media screen and (min-width: 1024px) {
  .liste-container {
    max-width: none;
  }
}
/* ab 1408 px ist die Grundschrift 18 px: Spaltenbreite in px festhalten, sonst
   rutscht bei 1440 px die letzte Kachel in eine zweite Reihe */
@media screen and (min-width: 1408px) {
  #events.grid {
    --bulma-grid-column-min: 144px;
  }
}
</style>
