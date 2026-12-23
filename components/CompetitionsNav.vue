<!-- Hauptnavigation mit Dropdowns (mobil per Klick, Desktop per Hover),
     aktive Seite markiert, Sprachumschalter für Seiten mit Gegenstück.
     Einträge: { to, label, toEn?, labelEn?, children? } – toEn/labelEn gelten auf /en/…
     Slot #end: rechts in der Leiste, z. B. ein Anmelde-Button. -->
<script setup>
const props = defineProps({
  navigation: { type: Array, default: undefined },
});

const config = useAppConfig();
// Nur die Startseite als einziger Eintrag? Dann keiner: ein Menü mit nur
// „Startseite“ bringt nichts, das Logo im Hero führt auch dorthin.
const eintraege = computed(() => {
  const alle = props.navigation ?? config.competition.navigation ?? [];
  const nurStartseite =
    alle.length === 1 && alle[0].to === "/" && !alle[0].children;
  return nurStartseite ? [] : alle;
});

const route = useRoute();
const slots = useSlots();

const activeNavbar = ref(false);
const toggleNavbar = () => (activeNavbar.value = !activeNavbar.value);
const openDropdown = ref(null);
// Desktop: Dropdowns gehen per Hover und per Fokus auf (Bulma :focus-within).
// Nach einem Klick behält der Link den Fokus und die Maus steht noch drüber –
// das Dropdown bliebe offen. Daher Fokus weg und Hover aus, bis die Maus das
// Dropdown verlassen und wieder betreten hat (hoverAus = label des geklickten
// Dropdowns; mouseleave feuert beim Seitenwechsel schon von selbst).
const hoverAus = ref(null);
// Menü nach dem Navigieren schließen
watch(
  () => route.path,
  () => {
    activeNavbar.value = false;
    openDropdown.value = null;
    document.activeElement?.blur();
  },
);

// Sprachumschalter nur auf Seiten mit Gegenstück
// (definePageMeta({ sprachen: { de: "/…", en: "/en/…" } }))
const sprachen = computed(() => route.meta.sprachen);
const aktiveSprache = computed(
  () =>
    sprachen.value &&
    Object.keys(sprachen.value).find((k) => sprachen.value[k] === route.path),
);

// auf englischen Seiten (/en/…): labelEn/toEn, auch in den Dropdowns
const englisch = useEnglisch();
const beschriftung = (item) => (englisch.value && item.labelEn) || item.label;
const ziel = (item) => (englisch.value && item.toEn) || item.to;

const isActive = (item) =>
  item.children
    ? item.children.some((child) => route.path === ziel(child))
    : route.path === ziel(item);

defineExpose({ aktiveSprache, englisch });
</script>

<template>
  <nav class="navbar is-transparent" aria-label="Hauptnavigation">
    <div class="navbar-brand">
      <!-- mobil: Sprachumschalter links, ohne das Menü öffnen zu müssen -->
      <div v-if="aktiveSprache" class="navbar-item is-hidden-desktop">
        <SprachWechsel :de="sprachen.de" :en="sprachen.en" :aktiv="aktiveSprache" />
      </div>
      <a
        v-if="eintraege.length || slots.end"
        role="button"
        class="navbar-burger"
        :class="{ 'is-active': activeNavbar }"
        aria-label="Menü"
        :aria-expanded="activeNavbar"
        @click="toggleNavbar"
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </a>
    </div>

    <div class="navbar-menu" :class="{ 'is-active': activeNavbar }">
      <div class="navbar-start">
        <template v-for="item in eintraege" :key="item.label">
          <div
            v-if="item.children"
            class="navbar-item has-dropdown is-hoverable"
            :class="{
              'is-active': openDropdown === item.label,
              'is-current': isActive(item),
              'hover-aus': hoverAus === item.label,
            }"
            @mouseenter="hoverAus = null"
          >
            <a
              class="navbar-link"
              @click="openDropdown = openDropdown === item.label ? null : item.label"
              >{{ beschriftung(item) }}</a
            >
            <!-- Klick-Handler hier statt am NuxtLink: dort kommt er nicht an -->
            <div class="navbar-dropdown" @click="hoverAus = item.label">
              <NuxtLink
                v-for="child in item.children"
                :key="child.to"
                :to="ziel(child)"
                class="navbar-item"
                :class="{ 'is-selected': isActive(child) }"
                >{{ beschriftung(child) }}</NuxtLink
              >
            </div>
          </div>

          <NuxtLink
            v-else
            :to="ziel(item)"
            class="navbar-item"
            :class="{ 'is-selected': isActive(item) }"
            >{{ beschriftung(item) }}</NuxtLink
          >
        </template>
      </div>
      <div v-if="aktiveSprache || slots.end" class="navbar-end">
        <div v-if="aktiveSprache" class="navbar-item is-hidden-touch">
          <SprachWechsel :de="sprachen.de" :en="sprachen.en" :aktiv="aktiveSprache" />
        </div>
        <slot name="end" :englisch="englisch" />
      </div>
    </div>
  </nav>
</template>

<style>
/* aktive Seite in der Akzentfarbe, Burger in Textfarbe */
.navbar-burger {
  color: inherit;
}
.navbar-item.is-selected,
.navbar-item.is-selected:hover,
.navbar-item.has-dropdown.is-current > .navbar-link {
  background: transparent;
  color: inherit;
  font-weight: 600;
  box-shadow: inset 0 -3px 0 var(--bulma-primary);
}
/* Dropdown: aktive Unterseite fett auf heller Akzentfarbe statt Bulmas Blau
   (schwarze Schrift auf Blau war im Light Mode kaum lesbar) */
.navbar.is-transparent .navbar-dropdown a.navbar-item.is-selected,
.navbar.is-transparent .navbar-dropdown a.navbar-item.is-selected:hover {
  box-shadow: inset 3px 0 0 var(--bulma-primary);
  background-color: hsla(
    var(--bulma-primary-h),
    var(--bulma-primary-s),
    var(--bulma-primary-l),
    0.15
  );
  color: var(--bulma-text-strong);
  font-weight: 600;
}
</style>

<style>
@media screen and (min-width: 1024px) {
  .navbar-item.has-dropdown.hover-aus:not(.is-active) .navbar-dropdown {
    display: none;
  }
}

/* 1024–1215 px: die Inhaltsspalte ist hier am schmalsten (Bild-Spalte 42 %),
   daher engere Abstände, damit Einträge, Sprachwechsel und Button in eine Zeile passen.
   Nur die Leiste selbst: Einträge im Dropdown behalten Bulmas Abstand, sonst klebt
   der längste am rechten Rand */
@media screen and (min-width: 1024px) and (max-width: 1215px) {
  .navbar-start > .navbar-item:not(.has-dropdown),
  .navbar-end > .navbar-item,
  .navbar-link {
    padding-left: 0.375rem;
    padding-right: 0.375rem;
  }
  .navbar-link:not(.is-arrowless) {
    padding-right: 1.5em;
  }
  .navbar-link:not(.is-arrowless)::after {
    inset-inline-end: 0.5em;
  }
  .navbar-end .button {
    padding-left: 0.6em;
    padding-right: 0.6em;
  }
}
</style>
