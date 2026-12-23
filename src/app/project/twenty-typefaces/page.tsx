import type { Metadata } from "next";
import { ProjectPage, type Project } from "../../components/ProjectPage";

export const metadata: Metadata = {
  title: "Twenty Typefaces that Changed the World · Mikayla Baldwin",
};

// All the text and images for this page. The layout lives in components/ProjectPage.tsx.
const project: Project = {
  title: "Twenty Typefaces",
  description:
    "An editorial book about twenty typefaces that changed the world and the stories behind them. Bold, colourful section openers and a clear grid carry the reader through each typeface, ending with a fold-out specimen poster for Flegrei, the twentieth typeface I chose myself. \u201CIt is amazing what you can create from a typeface. You can get carried away with making a work of art.\u201D",
  tags: ["University Editorial Project", "Typography", "Editorial Design"],
  slug: "twenty-typefaces",
  heroImage: "/images/twenty-typefaces/pattern-poster.jpg",
  folder: "/images/twenty-typefaces",
  headerImage: "24.jpg",
  sections: [
    {
      heading: "The Book",
      text: [
        "The brief was to use the 19 given typefaces, plus one of my own choosing, to design an editorial book that shows good use of information hierarchy, pacing, sequencing and visual systems.",
      ],
      tags: ["Information hierarchy", "Grid structure", "Visual systems"],
      rows: [["01.jpg"], ["02.jpg", "03.jpg"], ["04.jpg", "05.jpg"]],
    },
    {
      heading: "Section Openers",
      tags: ["Pacing and sequencing"],
      rows: [["06.jpg", "07.jpg"]],
    },
    {
      heading: "Typeface Spreads",
      text: [
        "The inside spreads follow the same design system, so each typeface is introduced the same way. Every spread opens with the year and name in blue, a short tagline, and the typeface's first letter set large in a pale tint.",
        "A small table gives the key facts: category, country, originator and examples. The story of the typeface follows in a narrow text column, leaving plenty of white space so each one has room to breathe.",
      ],
      tags: ["Typography", "Detailing"],
      rows: [
        ["08.jpg", "09.jpg"],
        ["10.jpg", "11.jpg"],
        ["12.jpg", "13.jpg"],
      ],
    },
    {
      heading: "Flegrei Typeface Specimen",
      text: [
        "Flegrei was the twentieth typeface I chose for the book. I was drawn to its geometric shapes and how it grew out of a wooden, letterpress-style typeface. I pulled interesting glyphs from it and turned them into patterns for a specimen poster.",
        "The poster is tucked into the back of the book. It folds out to A3, or can be torn out and hung up. The back lists which glyphs and letters make each pattern, as a guide that encourages people to make their own. The colours are simple, calming but fun, inspired by the typeface itself.",
      ],
      tags: ["Pattern", "Poster", "Specimen"],
      rows: [["14.jpg", "15.jpg"]],
    },
    {
      heading: "Typeface and Image Exploration",
      text: [
        "Early on I explored how type and image could work together. I paired modernist design objects, like a door handle, a chair and a set of nesting tables, with bold, simple letterforms, using shape and colour to connect the two.",
        "From there I tried cover ideas built from large, cropped letters, with the twenty typeface names set small alongside. This exploration shaped the bold, colourful look of the finished book.",
      ],
      tags: ["Concept development", "Cover design", "Colour"],
      rows: [
        ["16.jpg", "17.jpg"],
        ["18.jpg", "19.jpg"],
        ["20.jpg", "21.jpg"],
        ["22.jpg", "23.jpg"],
        ["24.jpg", "25.jpg"],
      ],
    },
  ],
};

export default function TwentyTypefacesPage() {
  return <ProjectPage project={project} />;
}
