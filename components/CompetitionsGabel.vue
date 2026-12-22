<!-- Gabel: ein großes Bild je Wettkampf nebeneinander, jedes führt auf dessen Website.
     Darüber mittig der Name der Reihe als h1. Gedacht für das Layout „gabel“.

     Props: event (aus event.js), subline (Zeile unter dem Namen),
            ziele: [{ titel, text?, url, bild, position? (background-position) }],
            logo (Pfad, helle Fassung auf schwarzem Grund; ersetzt den Namen als Text) -->
<script setup>
defineProps({
  event: { type: Object, required: true },
  subline: { type: String, default: "" },
  ziele: { type: Array, required: true },
  logo: { type: String, default: undefined },
});
</script>

<template>
  <div class="is-relative">
    <h1 class="marke has-background-black has-text-white has-text-centered px-5 py-3">
      <img
        v-if="logo"
        :src="logo"
        :alt="event.name"
        class="logo is-block mx-auto"
        :class="{ 'mb-2': subline }"
      />
      <span v-else class="is-block is-size-4 has-text-weight-bold is-uppercase">{{
        event.name
      }}</span>
      <span v-if="subline" class="is-block is-size-7">{{ subline }}</span>
    </h1>

    <ul class="columns is-mobile is-gapless mb-0">
      <li
        v-for="ziel in ziele"
        :key="ziel.url"
        class="column bild"
        :style="{
          backgroundImage: `url(${ziel.bild})`,
          backgroundPosition: ziel.position ?? '50% 50%',
        }"
      >
        <a
          :href="ziel.url"
          class="is-flex is-flex-direction-column is-align-items-center has-text-black has-text-centered"
        >
          <span class="has-background-white is-size-4 has-text-weight-bold px-2">{{
            ziel.titel
          }}</span>
          <span v-if="ziel.text" class="has-background-white is-size-7 px-2">{{
            ziel.text
          }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.marke {
  position: absolute;
  z-index: 1;
  left: 50%;
  transform: translateX(-50%);
  line-height: 1.2;
  white-space: nowrap;
}
/* feste Breite, sonst verschwinden SVGs ohne width/height */
.logo {
  width: 220px;
}
.bild {
  background-size: cover;
}
/* Schleier über dem Bild, beim Zeigen klar; Beschriftung auf 3/4 der Bildhöhe */
.bild a {
  min-height: 80vh;
  padding-top: 60vh;
  background: rgb(255 255 255 / 0.5);
  transition: background-color 0.2s;
}
.bild a:hover,
.bild a:focus-visible {
  background: transparent;
}
</style>
