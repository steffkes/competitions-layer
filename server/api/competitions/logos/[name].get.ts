// Ein Logo aus data/logos, von GitHub geladen (Ersatz: mitgebaute Kopie).
// raw.githubusercontent.com liefert SVGs als text/plain aus, die zeigt der
// Browser nicht als Bild an – deshalb der Umweg über die eigene Seite.
export default defineEventHandler(async (event) => {
  const name = getRouterParam(event, "name") ?? "";
  const svg = await loadLogo(name);
  if (!svg) throw createError({ statusCode: 404, statusMessage: "Logo not found" });

  setResponseHeaders(event, {
    "Content-Type": "image/svg+xml; charset=utf-8",
    "Cache-Control": "public, max-age=86400",
    "X-Content-Type-Options": "nosniff",
    // direkt aufgerufen soll ein SVG nichts ausführen können
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
  });
  return svg;
});
