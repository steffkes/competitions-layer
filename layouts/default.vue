<!-- Standard-Layout: das Gerüst, gefüllt nur aus app.config und event.js.
     Projekte mit Sonderfällen legen ein eigenes layouts/default.vue an und
     verwenden darin <CompetitionsLayout> mit ihren Slots. -->
<script setup>
const { event, subline } = await useEvent();
</script>

<template>
  <CompetitionsLayout :event="event" :subline="subline">
    <slot />
  </CompetitionsLayout>
</template>
