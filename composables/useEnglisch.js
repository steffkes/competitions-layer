// true auf englischen Seiten: alles unter /en (z. B. /en, /en/race/rules).
// Bausteine des Layers schalten damit ihre festen Texte um; Seiten mit Gegenstück
// setzen zusätzlich definePageMeta({ sprachen: { de, en } }) für den Umschalter.
export const useEnglisch = () => {
  const route = useRoute();
  return computed(() => /^\/en(\/|$)/.test(route.path));
};
