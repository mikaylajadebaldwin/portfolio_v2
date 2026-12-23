import type { Metadata } from "next";
import { ProjectPage, type Project } from "../../components/ProjectPage";

export const metadata: Metadata = {
  title: "Kayla Jewellery · Mikayla Baldwin",
};

// All the text and images for this page. The layout lives in components/ProjectPage.tsx.
const project: Project = {
  title: "Kayla Jewellery",
  description:
    "Kayla is my own jewellery brand. Every piece is handmade in Copenhagen, made slowly and thoughtfully from natural stones, freshwater pearls and glass seed beads. Alongside making the jewellery I created everything around it: the logo and brand identity, the photography, the Instagram and the market stall.",
  tags: ["Founder & Designer", "2026", "Copenhagen, Denmark"],
  accent: "#000000",
  slug: "kayla-jewellery",
  heroImage: "/images/home/jewellery.jpg",
  folder: "/images/jewellery",
  headerImage: "logo.png",
  headerImageWidth: 150,
  sections: [
    {
      heading: "Brand Identity",
      text: [
        "The logo is based on my own handwriting. The big looping K leads into a bead and a small dash, like the end of a string of beads, so the mark feels personal and handmade, just like the jewellery.",
      ],
      tags: ["Logo design", "Brand identity"],
      rows: [["brand-logo.jpg", "brand-k.jpg"]],
    },
    {
      heading: "The Jewellery",
      text: [
        "Earrings, necklaces and glasses chains, each one designed and made by hand. Every piece is one of a kind, with the stones chosen for their colour and character.",
      ],
      tags: ["Jewellery design", "Handmade"],
      rows: [["earrings-green.jpg", "earrings-pearl.jpg"], ["necklace-green.jpg", "necklace-turquoise.jpg", "necklace-red.jpg"]],
    },
    {
      heading: "Photography",
      text: [
        "Product and model photography for the shop and social media, with a soft, natural style: white linen, daylight and the pieces being worn.",
      ],
      tags: ["Photography", "Art direction"],
      rows: [
        ["photo-pearl-worn.jpg"],
        ["photo-glasses-flatlay.jpg", "photo-glasses-orange.jpg"],
        ["photo-glasses-collar.jpg", "photo-glasses-profile.jpg", "photo-necklace-worn.jpg"],
      ],
    },
    {
      heading: "Instagram",
      text: [
        "The brand's Instagram, @kayla_jewellery_, where I share new pieces, behind-the-scenes making and upcoming markets.",
      ],
      tags: ["Social media", "Content creation"],
      rows: [["instagram.jpg"]],
      framed: true,
    },
    {
      heading: "Markets",
      text: [
        "Selling at Copenhagen markets such as Reffen and Absalon, with a simple stall design: wooden stands, hand-written tags and a hand-written welcome card.",
      ],
      tags: ["Stall design", "Events"],
      rows: [["market-reffen.jpg"], ["market-stand.jpg", "market-card.jpg"], ["market-absalon.jpg", "market-making.jpg", "market-glasses.jpg"]],
    },
  ],
};

export default function KaylaJewelleryPage() {
  return <ProjectPage project={project} />;
}
