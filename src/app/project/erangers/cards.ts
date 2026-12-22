// The eRangers cards, grouped by category. To add a card, add its image number and name to the right list.
const categories: { name: string; cards: [number, string][] }[] = [
  {
    name: "Molluscs",
    cards: [[4, "Grey garden slug"], [5, "Great pond snail"], [6, "NZ mudsnail"], [7, "NZ fingernail clam"], [8, "Luminescent limpet"], [9, "Kākahi"]],
  },
  {
    name: "Invertebrate",
    cards: [
      [10, "Chironomid midge"], [11, "Sandfly"], [12, "Copepod"], [13, "Hydra vulgaris"], [14, "Freshwater jellyfish"],
      [15, "Freshwater shrimp"], [16, "Riffle beetle"], [17, "Cranefly"], [18, "Soldier fly"], [19, "Stony cased caddis"],
      [20, "Double gilled mayfly"], [21, "Net-building caddis"], [22, "Swimming mayfly"], [23, "Smooth cased caddis"],
      [24, "Stonefly"], [25, "Giant wētā"], [26, "Kōura"], [27, "Green stonefly"], [28, "Pūriri moth"],
    ],
  },
  {
    name: "Reptiles & Amphibians",
    cards: [[29, "Australian bell frog"], [30, "Northern grass skink"], [31, "Forest gecko"], [32, "Duvaucel’s gecko"], [33, "Hochstetter frog"], [34, "Tuatara"]],
  },
  {
    name: "Algae",
    cards: [[35, "African oxygen weed"], [36, "Cyanobacteria"], [37, "Stonewort"], [38, "Ceratium"], [39, "Spirogyra"], [40, "Zygnema"]],
  },
  {
    name: "Birds",
    cards: [[41, "Mallard duck"], [42, "Fantail"], [43, "Tūī"], [44, "Rifleman"], [45, "Little spotted kiwi"], [46, "Marsh crake"], [47, "Fernbird"], [48, "Whio"], [49, "Okarito kiwi"]],
  },
  {
    name: "Fish",
    cards: [
      [50, "Rainbow trout"], [51, "Koi carp"], [52, "Upland bully"], [53, "Banded kōkopu"], [54, "Inanga"], [55, "Kōaro"], [56, "Long-fin tuna"],
      [57, "Giant kōkopu"], [58, "Torrentfish"], [59, "Shortjaw kōkopu"], [60, "Brown mudfish"], [61, "Gollum galaxias"], [62, "Lamprey"],
    ],
  },
  {
    name: "Risks",
    cards: [
      [63, "Water pollution"], [64, "Pest mammal: Rat"], [65, "Pest mammal: Stoat"], [66, "Pest mammal: Feral cat"], [67, "Fish barrier"],
      [68, "Pest plant: Egeria"], [69, "Pest plant: Hornwort"], [70, "Habitat loss: Flood"], [71, "Habitat loss: Habitat clearance"],
    ],
  },
  {
    name: "Black Risks",
    cards: [[72, "Water pollution"], [73, "Habitat loss: Flood"], [74, "Stoats and rats: Mast season"], [75, "Habitat loss: Habitat clearance"]],
  },
  {
    name: "Protections",
    cards: [
      [76, "Water quality monitoring and restoration"], [77, "Pest mammal trapping"], [78, "Fish passage remediation"],
      [79, "Pest plant surveillance"], [80, "Habitat restoration"], [81, "Protection grant"],
    ],
  },
  {
    name: "Actions",
    cards: [[82, "Loss of funding"], [83, "Savvy sampler"], [84, "Swipe"], [85, "Shuffle"], [86, "Species transfer"]],
  },
];

export const cardCategories = categories.map((c) => ({
  name: c.name,
  cards: c.cards.map(([n, name]) => ({ src: `/images/erangers/${String(n).padStart(2, "0")}.jpg`, name })),
}));
