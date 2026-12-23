// The projects in the same order as the homepage list, so each page shows its homepage number.
// Used for the project numbers, the "← Prev / Next →" links and the "Next project" section.
// If you reorder or rename the projects on the homepage, change this list too.
export const PROJECTS = [
  { path: "/project/again", title: "a:gain ApS", image: "/images/home/again-pattern.svg" },
  { path: "/project/erangers", title: "eRangers", image: "/images/erangers/93.jpg" },
  { path: "/project/a-catalogue-of-words", title: "A Catalogue of Words", image: "/images/home/catalogue-cover.jpg" },
  { path: "/project/twenty-typefaces", title: "Twenty Typefaces", image: "/images/twenty-typefaces/cover-mockup.jpg" },
  { path: "/project/wilderlab", title: "Wilderlab", image: "/images/home/wilderlab.jpg" },
  { path: "/project/kayla-jewellery", title: "Kayla Jewellery", image: "/images/home/jewellery.jpg" },
];

export const PROJECT_ORDER = PROJECTS.map((p) => p.path);

// Project pages that use the full-screen hero at the top (dark panel + big image).
// On these the name sits on the dark panel in white, and the number is shown in the panel.
export const HERO_PAGES = PROJECT_ORDER;

function indexOf(path: string) {
  return PROJECT_ORDER.indexOf(path.replace(/\/$/, ""));
}

// "01", "02"... for a project page, or null if it isn't in the list
export function projectNumber(path: string) {
  const index = indexOf(path);
  return index >= 0 ? String(index + 1).padStart(2, "0") : null;
}

// The projects before and after this one (looping round: after 06 comes 01)
export function neighbours(path: string) {
  const index = indexOf(path);
  if (index < 0) return null;
  const n = PROJECTS.length;
  const at = (i: number) => ({ ...PROJECTS[i], number: String(i + 1).padStart(2, "0") });
  return { prev: at((index - 1 + n) % n), next: at((index + 1) % n) };
}
