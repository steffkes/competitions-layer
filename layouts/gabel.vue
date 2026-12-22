<!-- Layout für Gabelseiten: Startseite einer Reihe, die nur auf ihre Wettkämpfe verteilt.
     Keine Bild-Spalte, Navigation oder Partner, nur Seiteninhalt in voller Breite und Footer.
     Auf der Seite: definePageMeta({ layout: "gabel" }), dazu <CompetitionsGabel>. -->
<script setup>
const { event, subline } = await useEvent();

useCompetitionsHead({ event, subline });
</script>

<template>
  <div>
    <slot />

    <CompetitionsFooter :event="event" />
  </div>
</template>
