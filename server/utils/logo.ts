// Was als Logo gilt – so prüfen es der Server und scripts/data.mjs.
export const MAX_LOGO = 100_000;

// Ein SVG (keine HTML-Fehlerseite o. Ä.) und nicht übermäßig groß
export function isSvg(text: unknown): text is string {
  if (typeof text !== "string" || text.length > MAX_LOGO) return false;
  const start = text.trimStart();
  return start.startsWith("<svg") || start.startsWith("<?xml");
}
