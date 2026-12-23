<template>
  <footer class="footer p-0 kontakt-footer">
    <section class="section pb-0">
      <div class="container is-max-desktop">
        <div class="columns is-mobile">
          <div class="column is-4-mobile is-2-tablet foto-spalte">
            <img src="/images/stefan.jpg" :alt="englisch ? 'Photo of Stefan Matheis' : 'Bild Stefan Matheis'" />
          </div>
          <div class="column">
            <p v-if="englisch">Questions? Ideas? Press. Sponsorship.</p>
            <p v-else>Fragen? Anregungen? Presse. Sponsoring.</p>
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
                :alt="
                  englisch
                    ? `QR code: save ${event.organizer.name} as a contact`
                    : `QR-Code: ${event.organizer.name} als Kontakt speichern`
                "
                class="is-block ml-auto"
                width="96"
                height="96"
              />
              <figcaption class="has-text-grey has-text-right is-size-7">
                {{ englisch ? "Save contact" : "Kontakt speichern" }}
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
          {{ eventName }} {{ englisch ? "is a format by" : "ist ein Format von" }}
          <a href="https://www.gelungen.es" class="gelungenes-wortmarke"
            >Gelungenes</a
          >.
        </p>
        <a :href="IMPRINT">{{ englisch ? "Legal notice" : "Impressum" }}</a>
      </div>
    </div>
  </footer>

  <!-- Seiten mit Bild-Spalte (CompetitionsLayout) setzen die Liste selbst unter beide Spalten -->
  <CompetitionsListe v-if="liste" />
</template>

<script setup>
import { renderSVG } from "uqr";

// Das Impressum wird zentral bei Gelungenes gepflegt und gilt für alle Seiten.
const IMPRINT = "https://www.gelungen.es/impressum";

const { mail, event, name, liste = true } = defineProps({
  event: Object,
  mail: String,
  name: String,
  // false: ohne Veranstaltungsliste (die steht dann als CompetitionsListe woanders)
  liste: { type: Boolean, default: true },
});

// "<Eventname> ist ein Format von Gelungenes" (siehe DACHMARKE.md)
const eventName = computed(() => name ?? event?.name ?? "Diese Veranstaltung");

// feste Texte auf /en/… auf Englisch
const englisch = useEnglisch();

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
.gelungenes-wortmarke {
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none !important;
}
</style>
