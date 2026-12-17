const demoNote = "Demo answer: real answers with sources are coming soon.";

export const getWelcomeText = (name) =>
  `Hello! I'm ${name}, your travel companion for Himachal Pradesh. I can help you find hidden villages, plan routes and learn about local culture. What would you like to explore?`;

export const suggestedQuestions = [
  "Plan my Himachal trip",
  "Hidden villages in Spiti",
  "Cultural experiences",
  "Best time to visit Kinnaur",
];

export const demoReplies = [
  {
    keywords: ["spiti", "lahaul"],
    reply: `Spiti is a high cold desert with monasteries and villages such as Komic and Tabo. Most visitors go between June and October, when the roads are open, and rest a day to adjust to the altitude. ${demoNote}`,
  },
  {
    keywords: ["kinnaur", "kalpa", "chitkul"],
    reply: `Kinnaur is best from April to June and September to October. Kalpa and Chitkul are good bases, and some border areas need a permit, so check current rules. ${demoNote}`,
  },
  {
    keywords: ["kullu", "manali", "jibhi", "malana"],
    reply: `Kullu has both busy and quiet sides. For quieter stays, look at the Tirthan and Banjar valleys, and be respectful of local customs in villages like Malana. ${demoNote}`,
  },
  {
    keywords: ["culture", "festival", "craft"],
    reply: `Himachal's culture shows in its festivals, wooden architecture and handlooms. Ask local hosts about nearby village fairs, and buy crafts directly from weavers. ${demoNote}`,
  },
  {
    keywords: ["best time", "when", "weather", "season"],
    reply: `Lower hills are comfortable from October to March, mid hills from March to June and September to November, and the high Himalaya from about June to October. ${demoNote}`,
  },
  {
    keywords: ["plan", "trip", "itinerary"],
    reply: `Tell me how many days you have, the season, and whether you prefer villages, treks or culture, and I can suggest a route. ${demoNote}`,
  },
];

export const fallbackReply = `I can help with villages, routes, seasons and cultural experiences in Himachal Pradesh. Try asking about a district or what to do in a season. ${demoNote}`;
