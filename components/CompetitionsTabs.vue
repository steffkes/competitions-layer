<!-- Umschalter zwischen Wettkämpfen einer Website, z. B. den Orten einer Reihe. Liegt auf der
     Bild-Spalte (CompetitionsHero): mobil am unteren Bildrand, am Desktop untereinander am
     rechten Bildrand unter dem Logo. Der Tab, unter dessen Pfad die Seite liegt, ist aktiv.
     Der Wechsel bleibt auf derselben Unterseite, wenn es sie am Ziel gibt, sonst geht es zur
     nächsthöheren (/ort-a/bestzeiten/2026 → /ort-b/bestzeiten). Fremde Adressen (https://…)
     werden unverändert verlinkt.
     Props: tabs ([{ label, to }]), kommt sonst aus app.config (competition.hero.tabs) -->
<script setup>
const props = defineProps({
  tabs: { type: Array, required: true },
});

const route = useRoute();
const router = useRouter();

const ohneSchraegstrich = (pfad) => pfad.replace(/\/$/, "");
const pfade = router.getRoutes().map((r) => ohneSchraegstrich(r.path));
const istIntern = (tab) => /^\/(?!\/)/.test(tab.to);

// aktiv ist der längste passende Pfad, damit "/" nicht immer gewinnt
const aktiv = computed(
  () =>
    props.tabs
      .filter(
        (tab) =>
          istIntern(tab) &&
          `${ohneSchraegstrich(route.path)}/`.startsWith(`${ohneSchraegstrich(tab.to)}/`),
      )
      .sort((a, b) => b.to.length - a.to.length)[0],
);

const ziel = (tab) => {
  if (tab === aktiv.value || !aktiv.value || !istIntern(tab)) return tab.to;
  const teile = ohneSchraegstrich(route.path)
    .slice(ohneSchraegstrich(aktiv.value.to).length)
    .split("/");
  while (teile.length > 1) {
    const pfad = ohneSchraegstrich(tab.to) + teile.join("/");
    if (pfade.includes(pfad)) return pfad;
    teile.pop();
  }
  return tab.to;
};
</script>

<template>
  <nav class="tabs is-boxed is-fullwidth hero-tabs" aria-label="Wettkampf wechseln">
    <ul>
      <li v-for="tab in tabs" :key="tab.to" :class="{ 'is-active': tab === aktiv }">
        <NuxtLink :to="ziel(tab)" :aria-current="tab === aktiv ? 'true' : undefined">{{
          tab.label
        }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.hero-tabs {
  position: absolute;
  inset: auto 0 0;
  z-index: 11;
}
.hero-tabs ul {
  border: 0;
}
/* aktiver Tab in der Farbe des Inhalts, geht ohne Kante in ihn über */
.hero-tabs li.is-active a {
  background: var(--bulma-scheme-main);
  border-color: transparent;
  color: var(--bulma-text-strong);
}
/* auf dem Foto: weiße Schrift auf leicht dunklem Grund, damit sie überall lesbar ist */
.hero-tabs li:not(.is-active) a {
  background: rgb(0 0 0 / 0.4);
  border-color: transparent;
  color: #fff;
}
.hero-tabs li:not(.is-active) a:hover {
  background: rgb(0 0 0 / 0.6);
}
@media screen and (min-width: 1024px) {
  /* rechte Kante = Kante der fixierten Bild-Spalte (42 %), Oberkante = erster Absatz
     des Inhalts (--inhalt-oben aus CompetitionsHero) */
  .hero-tabs {
    position: fixed;
    inset: var(--inhalt-oben) auto auto 0;
    width: 42%;
    justify-content: flex-end;
    pointer-events: none;
  }
  .hero-tabs ul {
    flex: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    pointer-events: auto;
  }
  .hero-tabs li a {
    justify-content: flex-start;
    border-radius: var(--bulma-radius) 0 0 var(--bulma-radius);
  }
}
</style>
