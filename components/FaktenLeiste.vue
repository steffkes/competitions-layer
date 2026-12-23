<!-- Faktenleiste: zwei bis vier Zahlen nebeneinander, Linie darüber in --bulma-primary.
     Props: fakten ([{ heading, title, sub?, icon? }])
     icon: "power" zeichnet ein SVG statt des Titels, ⏻ (U+23FB) fehlt in vielen
     Android-Schriften. title bleibt dann als Text für Screenreader.
     Ist die Primärfarbe als Schrift zu hell, im Projekt --akzent-text setzen
     (Beispiel: eskalation-frankfurt, layouts/default.vue). -->
<script setup>
defineProps({ fakten: { type: Array, required: true } });
</script>

<template>
  <div class="level is-mobile is-align-items-flex-start py-5 fakten-leiste">
    <div
      v-for="f in fakten"
      :key="f.heading + f.title"
      class="level-item has-text-centered px-1"
    >
      <div>
        <p class="is-uppercase mb-2 fakten-heading">{{ f.heading }}</p>
        <p class="title is-3 is-size-4-mobile mb-0">
          <template v-if="f.icon === 'power'">
            <svg
              class="icon-power"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 3v9" />
              <path d="M6.3 6.3a8 8 0 1 0 11.4 0" />
            </svg>
            <span class="is-sr-only">{{ f.title }}</span>
          </template>
          <template v-else>{{ f.title }}</template>
        </p>
        <p v-if="f.sub" class="fakten-sub">{{ f.sub }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fakten-leiste {
  border-top: 3px solid var(--bulma-primary);
  gap: 0; /* Bulmas Lücke sprengt schmale Handys, px-1 an den Spalten reicht */
}
/* gleich breite Spalten, lange Untertitel dürfen umbrechen; wird es eng, bekommt der
   längste Titel mehr Platz, damit sich die Zahlen nicht berühren */
.level-item {
  flex: 1 1 0;
  min-width: min-content;
}
/* einzelne Wörter brechen nie, mehrere („Acceptance Run“) dürfen auf schmalen Handys umbrechen */
.fakten-heading {
  font-size: 12px;
  letter-spacing: 1px;
  text-wrap: balance;
  color: var(--bulma-text-weak);
}
.title {
  white-space: nowrap;
  color: var(--akzent-text, var(--bulma-primary));
}
.icon-power {
  width: 0.9em;
  height: 0.9em;
  vertical-align: -0.1em;
}
.fakten-sub {
  margin-top: 0.4rem;
  font-size: 0.875rem;
  color: var(--bulma-text-weak);
}
</style>
