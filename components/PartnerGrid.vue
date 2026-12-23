<!-- Partner-Logos, darunter auf Wunsch Unterstützer ohne Logo als Text.
     Daten aus app.config (competition.partners, competition.partnersOhneLogo) oder per Prop.
     Anpassen, von leicht zu schwer:
     1. Daten:     partners und partnersOhneLogo in app.config.ts des Projekts
     2. Slots:     #partner (ein Logo) und #after (nach dem Raster)
     3. Ersetzen:  components/PartnerGrid.vue im Projekt; zum Erweitern
                   import LayerPartnerGrid from "#competitions/components/PartnerGrid.vue" -->
<script setup>
const props = defineProps({
  partners: { type: Array, default: undefined },
  ohneLogo: { type: Array, default: undefined }, // Namen
});

const config = useAppConfig();
const englisch = useEnglisch();
const liste = computed(() => props.partners ?? config.competition.partners ?? []);
// Nur zur Liste aus app.config: Wer eigene partners übergibt, gibt auch ohneLogo mit.
const weitere = computed(
  () =>
    props.ohneLogo ?? (props.partners ? [] : (config.competition.partnersOhneLogo ?? [])),
);
</script>

<template>
  <div v-if="liste.length" class="columns is-mobile is-multiline is-vcentered as-grid">
    <div
      v-for="partner in liste"
      :key="partner.name"
      class="column has-text-centered"
      :class="partner.size ?? 'is-3-tablet is-4-mobile'"
    >
      <slot name="partner" :partner="partner">
        <a :href="partner.url">
          <img :src="partner.logo" :alt="partner.name" :class="partner.class" />
        </a>
      </slot>
    </div>
    <p v-if="weitere.length" class="column is-full has-text-grey">
      {{ englisch ? "and" : "und" }} {{ weitere.join(", ") }}
    </p>
    <slot name="after" />
  </div>
</template>

<style>
.as-grid img {
  filter: grayscale(1);
  mix-blend-mode: multiply;
}

/* dark mode: multiply would turn the logos black on the dark background,
   so invert them to light grey and drop the (now dark) background via screen */
@media (prefers-color-scheme: dark) {
  .as-grid img {
    filter: grayscale(1) invert(1);
    mix-blend-mode: screen;
  }
}
/* invert: weiße Logos, für hellen Grund umgekehrt. Auf dunklem Grund bleiben sie weiß. */
.as-grid img.invert {
  filter: invert(1);
}
@media (prefers-color-scheme: dark) {
  .as-grid img.invert {
    filter: none;
  }
}
.as-grid img.reduced {
  opacity: 0.7;
}
</style>
