<template>
  <footer class="footer p-0 kontakt-footer">
    <section class="section pb-0">
      <div class="container is-max-desktop">
        <div class="columns is-mobile">
          <div class="column is-4-mobile is-2-tablet foto-spalte">
            <img src="/images/stefan.jpg" alt="Bild Stefan Matheis" />
          </div>
          <div class="column">
            <p>Fragen? Anregungen? Presse. Sponsoring.</p>
            <p class="mt-4">
              <strong>Stefan Matheis</strong><br />
              <a :href="'mailto:' + mailAddress" class="kontakt"
                ><span>✉️</span
                ><span
                  ><span class="nowrap">{{ mailLocal }}@</span><wbr /><span
                    class="nowrap"
                    >{{ mailDomain }}</span
                  ></span
                ></a
              ><br />
              <a href="tel:004916097048114" class="kontakt"
                ><span>📞</span><span>+49 160 970 48 114</span></a
              >
            </p>
          </div>
          <!-- Am Desktop kann man weder anrufen noch speichern: Kontakt fürs Handy.
               Auf Touch-Geräten lassen sich Mail und Telefon direkt antippen. -->
          <div v-if="kontaktQr" class="column is-narrow is-hidden-touch">
            <figure class="kontakt-qr">
              <img
                :src="kontaktQr"
                :alt="`QR-Code: ${event.organizer.name} als Kontakt speichern`"
                class="is-block ml-auto"
                width="96"
                height="96"
              />
              <figcaption class="has-text-grey has-text-right is-size-7">
                Kontakt speichern
              </figcaption>
            </figure>
          </div>
        </div>

        <p v-if="$slots.default" class="is-size-6 has-text-grey-light">
          <slot />
        </p>
      </div>
    </section>

    <div class="section py-0">
      <div class="container is-max-desktop absender">
        <p>
          {{ eventName }} ist ein Format von
          <a href="https://www.gelungen.es" class="gelungenes-wortmarke"
            >Gelungenes</a
          >.
        </p>
        <a :href="IMPRINT">Impressum</a>
      </div>
    </div>
  </footer>

  <footer class="footer p-0">
    <section class="section">
      <div class="container is-max-desktop">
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
            <span v-if="c.label" class="tag mt-1" :class="c.tag">{{ c.label }}</span>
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
import { renderSVG } from "uqr";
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

// Das Impressum wird zentral bei Gelungenes gepflegt und gilt für alle Seiten.
const IMPRINT = "https://www.gelungen.es/impressum";

const { mail, event, name } = defineProps(["event", "mail", "name"]);

// "<Eventname> ist ein Format von Gelungenes" (siehe DACHMARKE.md)
const eventName = computed(() => name ?? event?.name ?? "Diese Veranstaltung");

const mailAddress = computed(() =>
  (event?.organizer.email ?? mail).replace("mailto:", ""),
);
// vCard 3.0 direkt im QR-Code: die Handy-Kamera bietet "Kontakt hinzufügen" an,
// ohne Internet und ohne Download. Bewusst knapp, damit der Code grob bleibt.
const vcardText = (s) => s.replace(/[\\,;]/g, "\\$&");
const kontaktQr = computed(() => {
  const person = event?.organizer;
  if (!person?.telephone) return null;
  const teile = person.name.split(" ");
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${vcardText(teile.pop())};${vcardText(teile.join(" "))};;;`,
    `FN:${vcardText(person.name)}`,
    `ORG:${vcardText(eventName.value)}`,
    `TEL;TYPE=CELL:${person.telephone}`,
    `EMAIL:${mailAddress.value}`,
    event.url && `URL:${event.url}`,
    "END:VCARD",
  ];
  const svg = renderSVG(vcard.filter(Boolean).join("\r\n"));
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
});

const mailLocal = computed(() => mailAddress.value.split("@")[0]);
const mailDomain = computed(() => mailAddress.value.split("@")[1]);
</script>

<style scoped>
.kontakt-footer {
  background: transparent;
}
/* zurückhaltend, beim Zeigen voll da: Bulma hat keine Deckkraft-Helfer */
.kontakt-qr {
  opacity: 0.25;
  transition: opacity 0.2s;
}
.kontakt-qr:hover {
  opacity: 1;
}
.kontakt {
  display: inline-flex;
  gap: 0.4em;
}
/* sehr schmale Handys (unter 375 px): Foto kleiner, sonst ragt die Mail-Domain über den Rand */
@media screen and (max-width: 374px) {
  .foto-spalte {
    flex: none;
    width: 25%;
  }
}
.nowrap {
  white-space: nowrap;
}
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
.absender {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: baseline;
  gap: 0.25rem 1.5rem;
  padding: 1.5rem 0 0.25rem;
  color: #b5b5b5;
}
.absender p {
  text-align: right;
}
.absender a {
  color: #9a9a9a;
}
.absender a:hover {
  color: #363636;
}
.kalender {
  justify-content: flex-end;
}
@media screen and (max-width: 768px) {
  .kalender {
    justify-content: flex-start;
  }
}
.gelungenes-wortmarke {
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none !important;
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
</style>
