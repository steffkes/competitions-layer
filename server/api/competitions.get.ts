// The list of competitions lives in competitions.json in this repository.
// Sites load it from GitHub at runtime, so a push updates every footer
// without redeploying the sites. The copy bundled at build time is the
// fallback when GitHub is unreachable or the file is broken.
import bundled from "../../competitions.json";

const SOURCE =
  "https://raw.githubusercontent.com/steffkes/competitions-layer/main/competitions.json";

type Competition = {
  name: string[];
  url?: string;
  logo: string;
  alt?: string;
  date: string;
  tag?: string;
};

function isValid(list: unknown): list is Competition[] {
  return (
    Array.isArray(list) &&
    list.length > 0 &&
    list.every(
      (c) =>
        c &&
        Array.isArray(c.name) &&
        typeof c.logo === "string" &&
        typeof c.date === "string",
    )
  );
}

// Only a successful fetch is cached (one day). A failure throws, so nothing is
// stored and the next request tries GitHub again; an older cached list is kept.
const fetchList = defineCachedFunction(
  async () => {
    const list = await $fetch<unknown>(SOURCE, {
      parseResponse: JSON.parse,
      timeout: 3000,
    });
    if (!isValid(list)) throw new Error("invalid competitions.json");
    return list;
  },
  { name: "competitions", getKey: () => "list", maxAge: 60 * 60 * 24, swr: true },
);

export default defineEventHandler(async () => {
  try {
    return await fetchList();
  } catch (error) {
    console.warn("[competitions] using bundled copy:", (error as Error).message);
    return bundled as Competition[];
  }
});
