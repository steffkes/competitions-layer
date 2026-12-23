<!-- Veranstaltungsliste aller Wettkämpfe plus Herkunft und Kalender-Hinweis.
     Steht in CompetitionsFooter (Default) oder, bei Seiten mit Bild-Spalte, in
     CompetitionsLayout unter beiden Spalten über die ganze Breite. -->
<template>
  <footer class="footer p-0">
    <section class="section">
      <div class="container is-max-desktop liste-container">
        <div id="events" class="grid mb-6">
          <div
            v-for="c in competitions"
            :key="c.name.join(' ')"
            class="cell has-text-centered"
            :class="{ 'is-cancelled': c.cancelled }"
            style="justify-self: center"
          >
            <component :is="c.url ? 'a' : 'div'" :href="c.url" class="name">
              <figure class="image is-128x128">
                <img :src="c.logo" :alt="c.alt ?? 'Logo ' + c.name.join(' ')" />
              </figure>

              <span v-for="part in c.name" :key="part">{{ part }}</span>
            </component>
            <span v-if="c.label" class="tag mt-1" :class="c.tag">{{
              c.label
            }}</span>
          </div>
        </div>

        <div class="meta">
          <p class="ursprung">
            <img :src="schanzenlauf" alt="" />
            <span>
              Alles begann 2023 mit dem
              <a href="//www.schanzenlauf-oberstdorf.de"
                >Schanzenlauf Oberstdorf</a
              >.
            </span>
          </p>

          <p class="ursprung kalender">
            <img :src="firefighterCompetitions" alt="" />
            <span>
              Gelistet bei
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

const WOCHENTAG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

// "2027-02-27" -> "Sa, 27.02.27" (rein aus dem String, keine Zeitzone im Spiel)
function datum(iso) {
  const [j, m, t] = iso.split("-").map(Number);
  const tag = WOCHENTAG[new Date(Date.UTC(j, m - 1, t)).getUTCDay()];
  const zwei = (n) => String(n).padStart(2, "0");
  return `${tag}, ${zwei(t)}.${zwei(m)}.${zwei(j % 100)}`;
}

function label(c) {
  if (c.status === "cancelled") return "Abgesagt";
  if (c.date) return datum(c.date);
  return c.when ?? "";
}

const competitions = computed(() =>
  data.value.map((c) => ({
    ...c,
    logo: c.logo ?? platzhalter,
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
#events .is-cancelled img {
  filter: grayscale(1);
  opacity: 0.35;
}
#events .is-cancelled .name span {
  text-decoration: line-through;
  color: #9a9a9a;
}
/* Bulmas is-row-gap-6 wäre !important und ließe sich mobil nicht überschreiben */
#events.grid {
  row-gap: 3rem;
}
/* mobil: kompakte Liste (Logo klein, Name, Datum rechts) statt großer Kacheln */
@media screen and (max-width: 768px) {
  #events.grid {
    grid-template-columns: 1fr;
    row-gap: 0.75rem;
  }
  #events .cell {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    justify-self: stretch !important;
    text-align: left !important;
  }
  #events .name {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    column-gap: 0.25em;
    flex: 1;
    min-width: 0;
  }
  #events .name .image {
    width: 48px;
    height: 48px;
    flex: none;
    margin-right: 0.5rem;
  }
  #events .name span {
    display: inline;
  }
  #events .tag {
    flex: none;
    margin-top: 0 !important;
  }
}
/* am Desktop über die ganze Breite: Kacheln in einer Reihe statt mehrerer, braucht weniger Höhe */
@media screen and (min-width: 1024px) {
  .liste-container {
    max-width: none;
  }
}
</style>
