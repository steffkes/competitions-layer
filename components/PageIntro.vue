<!-- Seitenkopf: Titel + Lead (wie wettkampf-vorlage; die h1 ist die Bildmarke im Hero) -->
<script setup>
defineProps({
  title: { type: String, required: true },
});
</script>

<template>
  <div class="block">
    <h2 class="is-size-4 has-text-weight-bold mb-3">{{ title }}</h2>
    <div v-if="$slots.default" class="is-size-5 lead"><slot /></div>
  </div>
</template>

<style scoped>
.lead :deep(p + p) {
  margin-top: 0.75em;
}
</style>
