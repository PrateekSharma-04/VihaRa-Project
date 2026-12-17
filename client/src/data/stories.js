import malanaImage from "../assets/Images/malana-village.webp";
import spitiImage from "../assets/Images/komic-village.webp";
import kinnaurImage from "../assets/Images/kalpa-kinnaur.webp";
import kulluImage from "../assets/Images/jibhi-tirthan.webp";

const author = "VihaRa Editorial";

export const stories = [
  {
    id: "wood-architecture-himachal",
    title: "The Timeless Craft of Himachali Wood Architecture",
    category: "Architecture",
    excerpt:
      "Exploring the tradition of kath-kuni architecture: wooden and stone homes built to flex with the mountains.",
    coverImage: malanaImage,
    author,
    date: "2026-02-15",
    readTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "Across the valleys of Kullu and Shimla, many older homes and temples are built in the kath-kuni style. Layers of stone are interleaved with timber beams, so the walls can flex a little instead of cracking.",
      },
      { type: "heading", text: "Built for the mountains" },
      {
        type: "paragraph",
        text: "The timber layers hold the stone together without relying only on mortar, and the ground floor is often used for animals while families live above, where the wood keeps rooms warm in winter.",
      },
      {
        type: "quote",
        text: "A house here is shaped by the climate, the materials nearby and the skills of the people who build it.",
      },
      { type: "image", image: malanaImage, caption: "Wooden village architecture in the Parvati valley." },
      { type: "heading", text: "Keeping the skill alive" },
      {
        type: "paragraph",
        text: "The craft is passed on through apprenticeship, and fewer young people take it up as concrete becomes common. Travellers can support it by staying in traditional homes and hiring local carpenters and guides.",
      },
    ],
    relatedIds: ["spiti-monasteries", "village-festivals"],
    isDemo: true,
  },
  {
    id: "spiti-monasteries",
    title: "Life in Spiti Monasteries",
    category: "Spiritual",
    excerpt:
      "A look at the Buddhist monasteries of Spiti Valley, where ancient practice shapes daily life.",
    coverImage: spitiImage,
    author,
    date: "2026-02-10",
    readTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "Spiti's monasteries sit on ridges and above river gorges, some of them centuries old. They are places of prayer and study, and also the centre of village life.",
      },
      { type: "heading", text: "A day in the monastery" },
      {
        type: "paragraph",
        text: "Days begin early with prayers and chanting, followed by study and chores. Visitors are usually welcome in the prayer halls outside ceremony times, if they are quiet and respectful.",
      },
      { type: "image", image: spitiImage, caption: "High villages in Spiti." },
      { type: "heading", text: "Visiting with care" },
      {
        type: "paragraph",
        text: "Dress modestly, ask before taking photographs inside, and walk clockwise around prayer wheels and stupas. The air is thin at this altitude, so move slowly.",
      },
    ],
    relatedIds: ["wood-architecture-himachal", "apple-farming-kinnaur"],
    isDemo: true,
  },
  {
    id: "apple-farming-kinnaur",
    title: "Apple Orchards of Kinnaur",
    category: "Culture",
    excerpt:
      "How apple farming shapes the seasons, work and festivals of Kinnaur's mountain villages.",
    coverImage: kinnaurImage,
    author,
    date: "2026-02-05",
    readTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "In Kinnaur, orchards sit on terraces cut into steep slopes. The climate and altitude suit apples, and the harvest in autumn is the busiest and most social time of the year.",
      },
      { type: "image", image: kinnaurImage, caption: "Kalpa, with the Kinner Kailash range behind." },
      { type: "heading", text: "A year in the orchard" },
      {
        type: "paragraph",
        text: "Spring brings blossom and pruning, summer is for thinning and protecting the fruit, and autumn is for picking and packing before the first heavy snow.",
      },
      { type: "heading", text: "Changing weather" },
      {
        type: "paragraph",
        text: "Growers say shifting snow and unseasonal weather make planning harder. Buying directly from local growers and staying in village homes keeps more income in the community.",
      },
    ],
    relatedIds: ["spiti-monasteries", "village-festivals"],
    isDemo: true,
  },
  {
    id: "village-festivals",
    title: "Village Festivals of Himachal",
    category: "Culture",
    excerpt:
      "Local fairs and festivals that bring Himachali villages alive with music, deities and ritual.",
    coverImage: kulluImage,
    author,
    date: "2026-01-28",
    readTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "Festivals in Himachal are tied to deities, harvests and seasons. In many valleys, village gods are carried in decorated palanquins to gatherings that last several days.",
      },
      { type: "heading", text: "Gatherings of deities" },
      {
        type: "paragraph",
        text: "The Kullu Dussehra and the Mandi Shivratri fair are two of the best-known examples, but smaller village fairs happen all year and often welcome respectful visitors.",
      },
      {
        type: "quote",
        text: "Ask a local host which fair is nearest; the best ones are often small.",
      },
      { type: "heading", text: "How to attend" },
      {
        type: "paragraph",
        text: "Check dates locally since many follow the lunar calendar. Dress modestly, keep a respectful distance from rituals, and ask before photographing people.",
      },
    ],
    relatedIds: ["wood-architecture-himachal", "himachali-cuisine"],
    isDemo: true,
  },
  {
    id: "himachali-cuisine",
    title: "Traditional Himachali Cuisine",
    category: "Cuisine",
    excerpt:
      "Mountain flavours such as siddu, madra and chha gosht, shaped by cold winters and local grains.",
    coverImage: null,
    author,
    date: "2026-01-20",
    readTime: "3 min read",
    content: [
      {
        type: "paragraph",
        text: "Himachali food is warming and hearty. Home cooking relies on pulses, ghee, yoghurt and grains that store well through the winter.",
      },
      { type: "heading", text: "Dishes to look for" },
      {
        type: "paragraph",
        text: "Siddu is a steamed bread, often stuffed and eaten with ghee. Madra is a slow-cooked dish of chickpeas or kidney beans in a yoghurt gravy, and chha gosht is a marinated meat dish.",
      },
      {
        type: "paragraph",
        text: "The best meals are often in homestays, where hosts cook regional dishes on request. Ask in advance so they can prepare.",
      },
    ],
    relatedIds: ["village-festivals", "wool-weaving-handicrafts"],
    isDemo: true,
  },
  {
    id: "wool-weaving-handicrafts",
    title: "Wool Weaving and Handicrafts",
    category: "Craft",
    excerpt:
      "The weaving traditions of Kullu, Kinnaur and Chamba, and how to buy them fairly.",
    coverImage: null,
    author,
    date: "2026-01-15",
    readTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "Wool weaving is one of Himachal's best-known crafts. Kullu and Kinnaur shawls, caps and pattus are woven on handlooms, often with patterned borders that identify a valley or community.",
      },
      { type: "heading", text: "Buying well" },
      {
        type: "paragraph",
        text: "Handwoven pieces take days to make, so they cost more than machine copies. Look for cooperatives and weavers who sell directly, and ask about the wool and the process.",
      },
      {
        type: "paragraph",
        text: "Some Himachali crafts carry a Geographical Indication tag. Ask sellers how to check for authentic labelling.",
      },
    ],
    relatedIds: ["himachali-cuisine", "apple-farming-kinnaur"],
    isDemo: true,
  },
];
