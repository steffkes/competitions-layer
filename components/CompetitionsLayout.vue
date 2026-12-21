<!-- Gerüst jeder Wettkampfseite: Bild-Spalte links, Inhalt rechts.
     Jeder Bereich ist ein Slot mit Default aus app.config (competition.*).
     Ein Projekt überschreibt nur die Slots, die bei ihm anders sind:

     <CompetitionsLayout :event="event">
       <template #notice>…</template>
       <template #nav-end="{ englisch }">…</template>
       <slot />
     </CompetitionsLayout>

     Slots: hero, nav, nav-end, notice, default (Seiteninhalt), partners, footer

     Die Navigation erscheint nur mit Inhalt: Einträge (Prop oder app.config),
     Slot nav oder nav-end, oder ein Sprachumschalter auf der Seite. -->
<script setup>
const props = defineProps({
  // schema.org-Daten aus event.js (useEvent), auch als JSON-LD ausgegeben
  event: { type: Object, required: true },
  // Zeile unter dem Namen, z. B. für den Teilen-Titel
  subline: { type: String, default: "" },
  // Adresse für og:url; Default event.url (andere bei Subdomains)
  origin: { type: String, default: undefined },
  // Navigation statt competition.navigation
  navigation: { type: Array, default: undefined },
});

const { competition } = useAppConfig();
const route = useRoute();
const slots = useSlots();

// ohne Einträge, Slot und Sprachumschalter bliebe nur ein leerer Burger
const hatNavigation = computed(
  () =>
    Boolean(slots.nav || slots["nav-end"] || route.meta.sprachen) ||
    (props.navigation ?? competition.navigation ?? []).length > 0,
);
const activeModal = ref(false);
const qrCode = "/qr-code.svg";

const origin = computed(() => props.origin ?? props.event.url);
const shareTitle = computed(() =>
  [props.event.name, props.subline].filter(Boolean).join(" · "),
);

useSeoMeta({
  description: () => props.event.description,
  ogTitle: shareTitle,
  ogDescription: () => props.event.description,
  ogSiteName: () => props.event.name,
  ogLocale: "de_DE",
  ogUrl: () => origin.value + (route.path === "/" ? "" : route.path),
  ogImage: () => props.event.url + competition.og.image,
  ogImageWidth: competition.og.imageWidth,
  ogImageHeight: competition.og.imageHeight,
  ogImageAlt: competition.og.imageAlt || undefined,
  twitterTitle: shareTitle,
  twitterDescription: () => props.event.description,
});

useHead({
  titleTemplate: (pageTitle) =>
    [pageTitle, props.event.name].filter(Boolean).join(" | "),
  viewport: "width=device-width, initial-scale=1",
  htmlAttrs: { lang: "de" },
  charset: "utf-8",
  meta: [
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "apple-mobile-web-app-title", content: props.event.name },
  ],
  script: [{ type: "application/ld+json", children: JSON.stringify(props.event) }],
  link: [
    { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
    { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ],
});
</script>

<template>
  <div class="columns is-gapless is-desktop" style="min-height: 100vh">
    <div class="column is-5-desktop">
      <slot name="hero">
        <CompetitionsHero :event="event" />
      </slot>
    </div>

    <!-- min-width: 0, sonst kann zu breiter Inhalt (z. B. die Navigation) die Spalte
         und damit die ganze Seite verbreitern -->
    <div class="column" style="min-width: 0">
      <!-- QR-Code zur Seite (Route /qr-code.svg im Projekt), mobil unten rechts -->
      <div class="modal" :class="{ 'is-active': activeModal }" @click="activeModal = false">
        <div class="modal-background"></div>
        <div class="modal-content">
          <p class="image">
            <!-- gebunden, sonst behandelt Vite die Server-Route als Datei-Import -->
            <img :src="qrCode" alt="QR-Code zu dieser Seite" />
          </p>
        </div>
      </div>
      <a
        class="is-hidden-desktop"
        @click="activeModal = true"
        style="position: fixed; right: 0px; bottom: 0px; z-index: 30"
        ><img
          :src="qrCode"
          alt="QR-Code anzeigen"
          style="opacity: 0.1; height: 20px; margin: 10px"
      /></a>

      <section v-if="hatNavigation" class="section pb-0">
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
              <h2>{{ competition.partnersTitle }}</h2>
              <p v-if="competition.partnersText">{{ competition.partnersText }}</p>

              <PartnerGrid class="mt-2" />
            </div>
          </div>
        </footer>
      </slot>

      <slot name="footer">
        <CompetitionsFooter :event="event" class="px-6 pb-6" />
      </slot>
    </div>
  </div>
</template>
