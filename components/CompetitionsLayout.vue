<!-- Gerüst jeder Wettkampfseite: Bild-Spalte links, Inhalt rechts.
     Jeder Bereich ist ein Slot mit Default aus app.config (competition.*).
     Ein Projekt überschreibt nur die Slots, die bei ihm anders sind:

     <CompetitionsLayout :event="event">
       <template #notice>…</template>
       <template #nav-end="{ englisch }">…</template>
       <slot />
     </CompetitionsLayout>

     Slots: hero, hero-unten, nav, nav-end, notice, default (Seiteninhalt), partners, footer, liste

     hero-unten landet in der Bild-Spalte (CompetitionsHero) und scrollt am Desktop mit ihr,
     z. B. eine Anmelde-Leiste am unteren Bildrand.

     Die Veranstaltungsliste (Slot liste) steht unter beiden Spalten über die ganze Breite.
     Am Desktop klebt die Bild-Spalte bis dahin oben und scrollt dann mit weg.

     Die Navigation erscheint nur mit Inhalt: Einträge (Prop oder app.config),
     Slot nav oder nav-end, oder ein Sprachumschalter auf der Seite.
     Gibt es nur die Startseite, entfällt ihr Eintrag (das Logo im Hero führt auch dorthin):
     ohne Sprachumschalter und Slots fällt dann die ganze Zeile weg. -->
<script setup>
const props = defineProps({
  // schema.org-Daten aus event.js (useEvent), auch als JSON-LD ausgegeben
  event: { type: Object, required: true },
  // Zeile unter dem Namen, z. B. für den Teilen-Titel
  subline: { type: String, default: "" },
  // Adresse für og:url; Default event.url (andere bei Subdomains)
  origin: { type: String, default: undefined },
  // einzelne Angaben statt competition.hero, z. B. { image, position, tabs }
  hero: { type: Object, default: undefined },
  // Navigation statt competition.navigation
  navigation: { type: Array, default: undefined },
  // mobil unten rechts der unauffällige Knopf, der einen großen QR-Code zur Seite zeigt
  qrKnopf: { type: Boolean, default: true },
});

const { competition } = useAppConfig();
const route = useRoute();
const slots = useSlots();
const englisch = useEnglisch();

// ohne Einträge, Slot und Sprachumschalter bliebe nur ein leerer Burger
const eintraege = computed(() => props.navigation ?? competition.navigation ?? []);
const hatMehrAlsEintraege = computed(() =>
  Boolean(slots.nav || slots["nav-end"] || route.meta.sprachen),
);
const hatNavigation = computed(() => hatMehrAlsEintraege.value || eintraege.value.length > 0);
// nur die Startseite und sonst nichts: keine Zeile (das Logo im Hero führt auch dorthin)
const nurStartseite = computed(
  () =>
    !hatMehrAlsEintraege.value &&
    eintraege.value.length === 1 &&
    eintraege.value[0].to === "/" &&
    !eintraege.value[0].children,
);
const activeModal = ref(false);

// mobil: Navigation klebt oben, beim Runterscrollen weg, beim Hochscrollen wieder da
// (nicht bei offenem Menü und nicht ganz oben)
const navVersteckt = ref(false);
let letztesY = 0;
function nachScroll() {
  const y = window.scrollY;
  if (Math.abs(y - letztesY) < 8) return;
  const menuOffen = document.querySelector(".navbar-menu.is-active");
  navVersteckt.value = !menuOffen && y > letztesY && y > 200;
  letztesY = y;
}
onMounted(() => window.addEventListener("scroll", nachScroll, { passive: true }));
onBeforeUnmount(() => window.removeEventListener("scroll", nachScroll));
const qrCode = "/qr-code.svg";

useCompetitionsHead(props);
</script>

<template>
  <div>
    <div class="columns is-gapless is-desktop mb-0" style="min-height: 100vh">
      <div class="column is-5-desktop">
        <slot name="hero">
          <CompetitionsHero :event="event" :hero="hero">
            <slot name="hero-unten" />
          </CompetitionsHero>
        </slot>
      </div>

      <!-- min-width: 0, sonst kann zu breiter Inhalt (z. B. die Navigation) die Spalte
         und damit die ganze Seite verbreitern -->
      <div class="column" style="min-width: 0">
        <!-- QR-Code zur Seite (Route /qr-code.svg aus dem Layer), mobil unten rechts -->
        <div
          v-if="qrKnopf"
          class="modal"
          :class="{ 'is-active': activeModal }"
          @click="activeModal = false"
        >
          <div class="modal-background"></div>
          <div class="modal-content">
            <p class="image">
              <!-- gebunden, sonst behandelt Vite die Server-Route als Datei-Import -->
              <img
                :src="qrCode"
                :alt="englisch ? 'QR code for this page' : 'QR-Code zu dieser Seite'"
              />
            </p>
          </div>
        </div>
        <a
          v-if="qrKnopf"
          class="is-hidden-desktop"
          @click="activeModal = true"
          style="position: fixed; right: 0px; bottom: 0px; z-index: 30; padding: 12px 4px 4px 12px"
          ><img
            :src="qrCode"
            alt="QR-Code anzeigen"
            style="display: block; opacity: 0.1; height: 20px"
        /></a>

        <section
          v-if="hatNavigation && !nurStartseite"
          class="section pb-0 nav-section"
          :class="{ 'nav-versteckt': navVersteckt }"
        >
          <div class="container is-max-desktop">
            <slot name="nav">
              <CompetitionsNav :navigation="navigation">
                <template v-if="$slots['nav-end']" #end="scope">
                  <slot name="nav-end" v-bind="scope" />
                </template>
              </CompetitionsNav>
            </slot>
          </div>
        </section>

        <slot name="notice">
          <section v-if="competition.notice" class="section pb-0">
            <div class="container is-max-desktop">
              <div class="notification py-4" :class="competition.notice.type">
                <p class="has-text-weight-bold">{{ competition.notice.title }}</p>
                <p v-if="competition.notice.text" class="mt-2">
                  {{ competition.notice.text }}
                </p>
              </div>
            </div>
          </section>
        </slot>

        <slot />

        <slot name="partners">
          <footer v-if="competition.partners.length" class="section py-0">
            <div class="container is-max-desktop">
              <div class="content">
                <h2>
                  {{ (englisch && competition.partnersTitleEn) || competition.partnersTitle }}
                </h2>
                <p v-if="competition.partnersText">
                  {{ (englisch && competition.partnersTextEn) || competition.partnersText }}
                </p>

                <PartnerGrid class="mt-2" />
              </div>
            </div>
          </footer>
        </slot>

        <slot name="footer">
          <CompetitionsFooter :event="event" :liste="false" />
        </slot>
      </div>
    </div>

    <slot name="liste">
      <CompetitionsListe />
    </slot>
  </div>
</template>

<style>
/* mobil: schmale Kopfzeile, die oben klebt; Abstände der Abschnitte etwas enger */
@media screen and (max-width: 1023px) {
  .nav-section {
    position: sticky;
    top: 0;
    z-index: 31;
    padding-top: 0.25rem;
    padding-bottom: 0.25rem !important;
    background: var(--bulma-scheme-main);
    transition: transform 0.25s ease;
  }
  .nav-section.nav-versteckt {
    transform: translateY(-100%);
  }
}
@media screen and (max-width: 768px) {
  .section {
    --bulma-section-padding: 2rem 1.5rem;
  }
}
</style>
