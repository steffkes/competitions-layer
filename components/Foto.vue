<!-- Foto mit kleineren Fassungen fürs Handy (srcset), sonst ein normales <img>.
     Neben bild.jpg liegen bild-600.jpg (immer, wenn das Original breiter ist) und
     bild-960.jpg (nur bei Originalen ab 1350 px Breite). Auf dem Mac erzeugen:
       sips --resampleWidth 600 -s formatOptions 78 bild.jpg --out bild-600.jpg
       sips --resampleWidth 960 -s formatOptions 78 bild.jpg --out bild-960.jpg
     src: Pfad zum Original. breite: Breite des Originals in px (Pflicht, für srcset).
     sizes: wie breit das Bild angezeigt wird, Standard halbe Spalte.
     Alles andere (alt, class, loading …) geht ans <img>. -->
<script setup>
const props = defineProps({
  src: { type: String, required: true },
  breite: { type: Number, required: true },
  sizes: {
    type: String,
    default: "(max-width: 1023px) calc(50vw - 2rem), 25vw",
  },
});

const srcset = computed(() => {
  const basis = props.src.replace(/\.jpg$/, "");
  const fassungen = [];
  if (props.breite > 600) fassungen.push(`${basis}-600.jpg 600w`);
  if (props.breite >= 1350) fassungen.push(`${basis}-960.jpg 960w`);
  fassungen.push(`${props.src} ${props.breite}w`);
  return fassungen.join(", ");
});
</script>

<template>
  <img :src="src" :srcset="srcset" :sizes="sizes" />
</template>
