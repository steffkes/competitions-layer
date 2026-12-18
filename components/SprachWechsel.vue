<script setup>
// Umschalter zwischen Seiten, die es auf Deutsch und Englisch gibt.
// aktiv: Sprache der aktuellen Seite
const { de, en, aktiv } = defineProps({
  de: { type: String, required: true },
  en: { type: String, required: true },
  aktiv: { type: String, required: true },
});

const sprachen = [
  { code: "de", flagge: "🇩🇪", kuerzel: "DE", name: "Deutsch", pfad: de },
  { code: "en", flagge: "🇬🇧", kuerzel: "EN", name: "English", pfad: en },
];

// Windows zeigt Flaggen-Emojis als zwei Buchstaben ("DE", "GB").
// Dann lieber gleich die Sprachkürzel, damit dort "EN" statt "GB" steht.
const flaggen = ref(true);
onMounted(() => {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return;
  ctx.canvas.width = ctx.canvas.height = 20;
  ctx.font = "16px sans-serif";
  ctx.fillText("🇩🇪", 0, 16);
  const px = ctx.getImageData(0, 0, 20, 20).data;
  // echte Flagge = farbige Pixel; Buchstaben = nur Grau/Schwarz
  let farbig = false;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] && (px[i] !== px[i + 1] || px[i + 1] !== px[i + 2])) {
      farbig = true;
      break;
    }
  }
  flaggen.value = farbig;
});
</script>

<template>
  <nav
    class="sprachwechsel"
    :class="{ kuerzel: !flaggen }"
    aria-label="Sprache / Language"
  >
    <template v-for="s in sprachen" :key="s.code">
      <span
        v-if="s.code === aktiv"
        class="sprache aktiv"
        :title="s.name"
        aria-current="page"
        >{{ flaggen ? s.flagge : s.kuerzel }}</span
      >
      <NuxtLink
        v-else
        :to="s.pfad"
        class="sprache"
        :title="s.name"
        :aria-label="s.name"
        :hreflang="s.code"
        :lang="s.code"
        >{{ flaggen ? s.flagge : s.kuerzel }}</NuxtLink
      >
    </template>
  </nav>
</template>

<style scoped>
.sprachwechsel {
  display: flex;
  justify-content: flex-end;
  gap: 0.4rem;
}

.sprache {
  font-size: 1.4rem;
  line-height: 1;
  padding: 0.15rem 0.1rem;
  text-decoration: none;
  filter: grayscale(1);
  opacity: 0.6;
  transition:
    filter 0.15s,
    opacity 0.15s;
}

.sprache:hover,
.sprache.aktiv {
  filter: none;
  opacity: 1;
}

/* ohne Flaggen: Kürzel, aktive Sprache in der Akzentfarbe
   (--akzent-text setzt das Projekt, sonst Bulmas Primärfarbe für Text) */
.kuerzel .sprache {
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--bulma-text-weak);
}

.kuerzel .sprache.aktiv {
  color: var(--akzent-text, var(--bulma-primary-on-scheme));
}
</style>
