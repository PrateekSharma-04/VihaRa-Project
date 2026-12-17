import westernImage from "../assets/Images/regions/western-himachal.webp";
import centralImage from "../assets/Images/regions/central-himachal.webp";
import highImage from "../assets/Images/regions/high-himalaya.webp";
import lowerImage from "../assets/Images/regions/lower-himachal.webp";

export const regions = [
  {
    id: "western-himalaya",
    name: "Western Himalaya",
    image: westernImage,
    districtIds: ["chamba", "kangra", "una", "hamirpur"],
  },
  {
    id: "central-himalaya",
    name: "Central Himalaya",
    image: centralImage,
    districtIds: ["kullu", "mandi", "shimla"],
  },
  {
    id: "high-himalaya",
    name: "High Himalaya",
    image: highImage,
    districtIds: ["lahaul-spiti", "kinnaur"],
  },
  {
    id: "lower-himalaya",
    name: "Lower Himalaya",
    image: lowerImage,
    districtIds: ["solan", "sirmaur", "bilaspur"],
  },
];

export const landscapes = [
  {
    id: "high-mountains",
    name: "High mountains & cold desert",
    description: "Snow peaks, high passes and monasteries above 3,000 m.",
  },
  {
    id: "valleys-forests",
    name: "Valleys & forests",
    description: "River valleys, deodar forests and apple country.",
  },
  {
    id: "lower-hills",
    name: "Lower hills & plains",
    description: "Foothills, lakes and gentle farmland.",
  },
];

// Hotspot positions on the home page map (percent of the map image)
export const mapPositions = {
  chamba: "top-[18%] left-[32%]",
  kangra: "top-[40%] left-[36%]",
  kullu: "top-[55%] left-[38%]",
  mandi: "top-[50%] left-[56%]",
  kinnaur: "top-[34%] left-[70%]",
  "lahaul-spiti": "top-[16%] left-[55%]",
  shimla: "top-[64%] left-[66%]",
  solan: "top-[70%] left-[58%]",
  sirmaur: "top-[80%] left-[66%]",
  bilaspur: "top-[63%] left-[49%]",
  hamirpur: "top-[58%] left-[46%]",
  una: "top-[86%] left-[44%]",
};
