// Project pages in the same order as the homepage list, so each page shows its homepage number.
// If you reorder the projects on the homepage, reorder this list too.
export const PROJECT_ORDER = [
  "/project/again",
  "/project/erangers",
  "/project/a-catalogue-of-words",
  "/project/twenty-typefaces",
  "/project/wilderlab",
  "/project/kayla-jewellery",
];

// Project pages that use the full-screen hero at the top (dark panel + big image).
// On these the name sits on the dark panel in white, and the number is shown in the panel.
export const HERO_PAGES = ["/project/twenty-typefaces", "/project/wilderlab", "/project/kayla-jewellery"];

// "01", "02"... for a project page, or null if it isn't in the list
export function projectNumber(path: string) {
  const index = PROJECT_ORDER.indexOf(path.replace(/\/$/, ""));
  return index >= 0 ? String(index + 1).padStart(2, "0") : null;
}
