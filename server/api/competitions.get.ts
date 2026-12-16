// Liste der Veranstaltungen für den Footer. Logos verweisen auf die eigene
// Route, die sie von GitHub holt (siehe server/utils/competitions.ts).
export default defineEventHandler(async () => {
  const list = await loadCompetitions();
  return list.map(({ logo, ...c }) => ({
    ...c,
    logo: logo ? `/api/competitions/logos/${logo}` : undefined,
  }));
});
