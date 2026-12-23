// Meta-Angaben, Icons und JSON-LD, gemeinsam für alle Gerüste (CompetitionsLayout, Layout „gabel“).
// Erwartet die Props des Gerüsts: event (Pflicht), subline und origin (Default event.url).
export const useCompetitionsHead = (props) => {
  const { competition } = useAppConfig();
  const route = useRoute();
  // Seiten unter /en/…: Sprache und Locale englisch (Beschreibung setzt die Seite selbst)
  const englisch = useEnglisch();

  const origin = computed(() => props.origin ?? props.event.url);
  const shareTitle = computed(() =>
    [props.event.name, props.subline].filter(Boolean).join(" · "),
  );

  useSeoMeta({
    description: () => props.event.description,
    ogTitle: shareTitle,
    ogDescription: () => props.event.description,
    ogSiteName: () => props.event.name,
    ogLocale: () => (englisch.value ? "en_GB" : "de_DE"),
    ogUrl: () => origin.value + (route.path === "/" ? "" : route.path),
    ogImage: () => props.event.url + competition.og.image,
    ogImageWidth: competition.og.imageWidth,
    ogImageHeight: competition.og.imageHeight,
    ogImageAlt: competition.og.imageAlt || undefined,
    twitterTitle: shareTitle,
    twitterDescription: () => props.event.description,
  });

  useHead({
    titleTemplate: (pageTitle) =>
      [pageTitle, props.event.name].filter(Boolean).join(" | "),
    viewport: "width=device-width, initial-scale=1",
    htmlAttrs: { lang: () => (englisch.value ? "en" : "de") },
    charset: "utf-8",
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "apple-mobile-web-app-title", content: props.event.name },
    ],
    script: [{ type: "application/ld+json", children: JSON.stringify(props.event) }],
    link: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  });
};
