import type { Metadata } from "next";
import { ProjectPage, type Project } from "../../components/ProjectPage";

export const metadata: Metadata = {
  title: "Wilderlab · Mikayla Baldwin",
};

// All the text and images for this page. The layout lives in components/ProjectPage.tsx.
const project: Project = {
  title: "Wilderlab",
  description:
    "Wilderlab NZ is a commercial environmental DNA (eDNA) lab. They provide sampling kits and analysis for biosecurity, threatened species detection, ecosystem health, environmental impact assessment, human health and science education. As their designer I helped shape the brand identity and visually communicate their services, turning complex science into clear, friendly visuals for the wider community.",
  tags: ["Junior Designer & Social Media Assistant", "2021 – 2023", "Wellington, New Zealand"],
  accent: "#1d5a8c",
  slug: "wilderlab",
  heroImage: "/images/home/wilderlab.jpg",
  folder: "/images/wilderlab",
  headerImage: "logo.png",
  headerImageWidth: 140,
  sections: [
    {
      heading: "Packaging",
      text: [
        "Packaging for Wilderlab's environmental DNA sampling kits, with clear step-by-step instructions on the back so anyone can take a sample in the field.",
        "Please note: the Wilderlab logo was already designed when I joined the company.",
      ],
      tags: ["Packaging design", "Instruction design"],
      rows: [["01.jpg"], ["03.jpg"], ["04.jpg"]],
    },
    {
      heading: "Illustrated Infographics",
      text: [
        "Illustrations and infographics for science communication, showing how eDNA moves through a catchment, how ecosystem health is scored and which species can be detected.",
      ],
      tags: ["Illustration", "Information design", "Science communication"],
      rows: [["10.jpg"], ["11.jpg"], ["12.jpg"]],
    },
    {
      heading: "Brand Guidelines",
      text: [
        "Brand guidelines covering colour, typography and specifications, keeping every touchpoint consistent.",
      ],
      tags: ["Brand identity", "Guidelines"],
      rows: [["05.jpg"], ["06.jpg"], ["07.jpg"], ["08.jpg"], ["09.jpg"]],
      framed: true,
    },
    {
      heading: "Print & Events",
      text: [
        "Brochures, flyers, business cards and conference booths, so the brand looked the same in print and in person as it did online.",
      ],
      tags: ["Print", "Event material"],
      rows: [["events-materials.jpg"], ["events-booth.jpg"], ["events-box.jpg", "events-brochure.jpg", "events-rack.jpg"]],
    },
  ],
};

export default function WilderlabPage() {
  return <ProjectPage project={project} />;
}
