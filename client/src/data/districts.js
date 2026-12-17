import chambaImage from "../assets/Images/churah-valley.webp";
import kangraImage from "../assets/Images/rajgundha-valley.webp";
import kinnaurImage from "../assets/Images/kalpa-kinnaur.webp";
import nakoImage from "../assets/Images/nako-village.webp";
import kulluImage from "../assets/Images/jibhi-tirthan.webp";
import malanaImage from "../assets/Images/malana-village.webp";
import gushainiImage from "../assets/Images/gada-gushaini.webp";
import spitiImage from "../assets/Images/komic-village.webp";
import shimlaImage from "../assets/Images/thanedar-valley.webp";
import kotkhaiImage from "../assets/Images/kotkhai-village.webp";

const bestSeasons = "March to June, September to November";

export const districts = [
  {
    id: "bilaspur",
    name: "Bilaspur",
    region: "lower-himachal",
    landscapes: ["lower-hills"],
    tagline: "Lake landscapes and hill settlements",
    heroImage: null,
    overview:
      "Bilaspur sits in the foothills around the Gobind Sagar reservoir. It is a quiet district of temples, lakeside villages and gentle hill roads, and a relaxed first stop before heading higher.",
    bestTime: "October to March",
    quickFacts: [
      { label: "Headquarters", value: "Bilaspur" },
      { label: "Landscape", value: "Lower hills and lake" },
      { label: "Known for", value: "Gobind Sagar, temples" },
    ],
    culture: {
      title: "Lakeside life",
      content:
        "Many villages here were resettled when the reservoir was built, and the lake is now part of daily life through fishing, boating and water sports. Local fairs and temple festivals bring the surrounding hills together through the year.",
    },
    places: [
      {
        id: "gobind-sagar",
        name: "Gobind Sagar",
        description: "A large reservoir with boating and views of the surrounding hills.",
        image: null,
      },
      {
        id: "naina-devi",
        name: "Naina Devi",
        description: "A hilltop temple with wide views over the lake and valleys.",
        image: null,
      },
    ],
    tips: [
      "Winter and early spring are comfortable; summers are hot at lake level.",
      "Check water-sport operators are registered before booking.",
    ],
    isDemo: true,
  },
  {
    id: "chamba",
    name: "Chamba",
    region: "western-himachal",
    landscapes: ["high-mountains", "valleys-forests"],
    tagline: "Ancient temples, tribal culture and Himalayan meadows",
    heroImage: chambaImage,
    overview:
      "Chamba is a remote district of temple towns, high meadows and deep valleys such as Churah and Pangi. Its old capital has centuries-old stone temples, and the surrounding villages keep strong craft and pastoral traditions.",
    bestTime: bestSeasons,
    quickFacts: [
      { label: "Headquarters", value: "Chamba" },
      { label: "Landscape", value: "Valleys, meadows, high passes" },
      { label: "Known for", value: "Temples, Chamba Rumal, Gaddi culture" },
    ],
    culture: {
      title: "Temples, textiles and shepherds",
      content:
        "Chamba is known for its stone temples and for the fine embroidered Chamba Rumal. The Gaddi community has long moved sheep and goats between high pastures and lower valleys with the seasons. Roads in the upper valleys can close in winter, so plan with a local operator.",
    },
    places: [
      {
        id: "churah-valley",
        name: "Churah Valley",
        description: "Terraced fields and traditional villages with wide mountain views.",
        image: chambaImage,
      },
      {
        id: "khajjiar",
        name: "Khajjiar",
        description: "A grassy meadow ringed by deodar forest.",
        image: null,
      },
      {
        id: "manimahesh",
        name: "Manimahesh",
        description: "A high-altitude lake that is the focus of an annual pilgrimage.",
        image: null,
      },
    ],
    tips: [
      "Carry warm layers even in summer; nights are cold above 2,000 m.",
      "Buy Chamba Rumal directly from artisans or registered cooperatives.",
      "Roads to remote valleys can be slow; allow extra travel time.",
    ],
    isDemo: true,
  },
  {
    id: "hamirpur",
    name: "Hamirpur",
    region: "western-himachal",
    landscapes: ["lower-hills"],
    tagline: "The cultural heartland of the lower hills",
    heroImage: null,
    overview:
      "Hamirpur is a compact, green district of low hills, small towns and farmland. It is often visited for its temples and as a base for reaching nearby Kangra and Mandi.",
    bestTime: "October to March",
    quickFacts: [
      { label: "Headquarters", value: "Hamirpur" },
      { label: "Landscape", value: "Low hills and farmland" },
      { label: "Known for", value: "Temples, education, village life" },
    ],
    culture: {
      title: "Everyday hill culture",
      content:
        "Life here follows the farming calendar, with local fairs and temple gatherings marking the seasons. Folk songs and regional dishes are shared at weddings and village festivals.",
    },
    places: [
      {
        id: "sujanpur-tira",
        name: "Sujanpur Tira",
        description: "A historic town with a large open ground and old temples.",
        image: null,
      },
      {
        id: "nadaun",
        name: "Nadaun",
        description: "A riverside town on the Beas with old palaces and gardens.",
        image: null,
      },
    ],
    tips: [
      "Summers are hot; visit in the cooler months.",
      "Combine with Kangra for a longer low-hills trip.",
    ],
    isDemo: true,
  },
  {
    id: "kangra",
    name: "Kangra",
    region: "western-himachal",
    landscapes: ["valleys-forests", "lower-hills"],
    tagline: "Tea gardens, old forts and Dharamshala",
    heroImage: kangraImage,
    overview:
      "Kangra is the most populous district, set below the Dhauladhar range. It is known for tea gardens around Palampur, the Tibetan community in Dharamshala and quiet valleys such as Rajgundha near Bir.",
    bestTime: bestSeasons,
    quickFacts: [
      { label: "Headquarters", value: "Dharamshala" },
      { label: "Landscape", value: "Valleys below the Dhauladhar" },
      { label: "Known for", value: "Tea, Kangra miniature painting, paragliding at Bir" },
    ],
    culture: {
      title: "Art, tea and Tibetan culture",
      content:
        "Kangra gave its name to a school of miniature painting. Dharamshala and McLeod Ganj hold a large Tibetan community and many monasteries, while Palampur's tea estates shape the hill landscape.",
    },
    places: [
      {
        id: "rajgundha",
        name: "Rajgundha Valley",
        description: "A quiet valley of meadows and small villages near Bir Billing.",
        image: kangraImage,
      },
      {
        id: "mcleod-ganj",
        name: "McLeod Ganj",
        description: "A hill town with monasteries and Tibetan cafes.",
        image: null,
      },
      {
        id: "pong-dam",
        name: "Pong Dam wetland",
        description: "A reservoir wetland visited by migratory birds in winter.",
        image: null,
      },
      {
        id: "palampur",
        name: "Palampur",
        description: "Tea estates with views of the Dhauladhar range.",
        image: null,
      },
    ],
    tips: [
      "Monsoon rains are heavy; plan outdoor days for other seasons.",
      "Dress modestly and ask before photographing at monasteries.",
    ],
    isDemo: true,
  },
  {
    id: "kinnaur",
    name: "Kinnaur",
    region: "high-himalaya",
    landscapes: ["high-mountains"],
    tagline: "High villages, apple orchards and sacred peaks",
    heroImage: kinnaurImage,
    overview:
      "Kinnaur lies along the Sutlej and Baspa rivers, with villages like Kalpa and Chitkul set below the Kinner Kailash range. Orchards, old wooden temples and high-altitude villages make it one of the state's most distinctive districts.",
    bestTime: "April to June, September to October",
    quickFacts: [
      { label: "Headquarters", value: "Reckong Peo" },
      { label: "Landscape", value: "High valleys and snow peaks" },
      { label: "Known for", value: "Apples, Kinnauri shawls, mountain temples" },
    ],
    culture: {
      title: "Orchards, shawls and mountain temples",
      content:
        "Kinnaur's Buddhist and Hindu traditions sit side by side, and many villages have wooden temples with carved doors. Weaving of woollen shawls and caps is a living craft, and the apple harvest shapes the year in many villages.",
    },
    places: [
      {
        id: "kalpa",
        name: "Kalpa",
        description: "A village facing the Kinner Kailash range, surrounded by orchards.",
        image: kinnaurImage,
      },
      {
        id: "nako",
        name: "Nako",
        description: "A high village beside a small lake, with old monasteries.",
        image: nakoImage,
      },
      {
        id: "chitkul",
        name: "Chitkul",
        description: "A remote village in the Baspa valley near the Tibet border region.",
        image: null,
      },
    ],
    tips: [
      "Parts of the district need an inner line permit; check current rules before travel.",
      "Acclimatise for a day above 3,000 m.",
      "Landslides can block roads in the monsoon.",
    ],
    isDemo: true,
  },
  {
    id: "kullu",
    name: "Kullu",
    region: "central-himachal",
    landscapes: ["valleys-forests", "high-mountains"],
    tagline: "Valley of the gods, forests and village stays",
    heroImage: kulluImage,
    overview:
      "Kullu covers the Beas valley and its side valleys, including Parvati, Tirthan and Banjar. Alongside the busy Manali stretch there are quiet villages such as Jibhi, Gushaini and Malana, reached by narrow roads and forest trails.",
    bestTime: bestSeasons,
    quickFacts: [
      { label: "Headquarters", value: "Kullu" },
      { label: "Landscape", value: "River valleys and deodar forest" },
      { label: "Known for", value: "Dussehra, wooden houses, trekking" },
    ],
    culture: {
      title: "Village deities and wooden houses",
      content:
        "Each village has its own deity, and these gather during the Kullu Dussehra festival. Traditional kath-kuni houses use alternating layers of stone and timber, and Kullu shawls are woven on handlooms.",
    },
    places: [
      {
        id: "jibhi",
        name: "Jibhi",
        description: "A forest village in the Tirthan area with wooden cottages and waterfalls.",
        image: kulluImage,
      },
      {
        id: "gada-gushaini",
        name: "Gada Gushaini",
        description: "A peaceful Banjar valley village beside forest and river.",
        image: gushainiImage,
      },
      {
        id: "malana",
        name: "Malana",
        description: "A remote Parvati valley village with its own customs.",
        image: malanaImage,
      },
    ],
    tips: [
      "Respect local customs in Malana; ask before touching houses or temples.",
      "Book village stays early in peak season.",
      "Choose homestays that employ local staff.",
    ],
    isDemo: true,
  },
  {
    id: "lahaul-spiti",
    name: "Lahaul & Spiti",
    region: "high-himalaya",
    landscapes: ["high-mountains"],
    tagline: "Cold desert, monasteries and high passes",
    heroImage: spitiImage,
    overview:
      "Lahaul and Spiti is a high-altitude cold desert of barren peaks, deep gorges and Buddhist monasteries. Villages such as Komic, Langza and Hikkim sit above 4,000 m and are cut off by snow for much of the winter.",
    bestTime: "June to October",
    quickFacts: [
      { label: "Headquarters", value: "Keylong" },
      { label: "Landscape", value: "High cold desert" },
      { label: "Known for", value: "Monasteries, high villages, night skies" },
    ],
    culture: {
      title: "Buddhist heritage at altitude",
      content:
        "Monasteries such as Key and Tabo have been centres of learning for centuries. Village life follows a short growing season, and homes are built to hold heat through long winters.",
    },
    places: [
      {
        id: "komic",
        name: "Komic",
        description: "A very high village in Spiti with a small monastery.",
        image: spitiImage,
      },
      {
        id: "key-monastery",
        name: "Key Monastery",
        description: "A large hilltop monastery above the Spiti river.",
        image: null,
      },
      {
        id: "tabo",
        name: "Tabo",
        description: "A monastery complex known for its old wall paintings.",
        image: null,
      },
    ],
    tips: [
      "Altitude sickness is a real risk; ascend gradually and rest on arrival.",
      "Fuel and cash are limited; fill up and carry cash when you can.",
      "Roads close in winter; confirm route status before leaving.",
    ],
    isDemo: true,
  },
  {
    id: "mandi",
    name: "Mandi",
    region: "central-himachal",
    landscapes: ["valleys-forests"],
    tagline: "River temples and gateway to hidden villages",
    heroImage: null,
    overview:
      "Mandi is a river town on the Beas with many old stone temples, and the gateway to Janjehli, Barot and the Tirthan side valleys. It works well as a stop between the plains and Kullu.",
    bestTime: bestSeasons,
    quickFacts: [
      { label: "Headquarters", value: "Mandi" },
      { label: "Landscape", value: "River valley and forested hills" },
      { label: "Known for", value: "Temples, Shivratri fair" },
    ],
    culture: {
      title: "A town of temples",
      content:
        "Mandi's riverside temples earned it the nickname of the Varanasi of the hills. The International Shivratri Fair brings local deities from across the district into town each year.",
    },
    places: [
      {
        id: "janjehli",
        name: "Janjehli",
        description: "A quiet forest valley with village walks and viewpoints.",
        image: null,
      },
      {
        id: "rewalsar",
        name: "Rewalsar",
        description: "A lake town sacred to Hindus, Buddhists and Sikhs.",
        image: null,
      },
    ],
    tips: [
      "Use Mandi as a stopover; allow a day for the old town temples.",
      "Check road conditions to side valleys after rain.",
    ],
    isDemo: true,
  },
  {
    id: "shimla",
    name: "Shimla",
    region: "central-himachal",
    landscapes: ["valleys-forests"],
    tagline: "Colonial charm, cedar forest and apple villages",
    heroImage: shimlaImage,
    overview:
      "Shimla is best known for its hill-station capital, but the district also includes quiet apple-growing areas such as Thanedar and Kotkhai. A short drive from town leads to orchards, old village houses and long mountain views.",
    bestTime: bestSeasons,
    quickFacts: [
      { label: "Headquarters", value: "Shimla" },
      { label: "Landscape", value: "Ridges, cedar forest and orchards" },
      { label: "Known for", value: "Colonial heritage, apples" },
    ],
    culture: {
      title: "Heritage town and orchard villages",
      content:
        "Shimla's colonial buildings sit alongside older hill villages where apple growing is the main livelihood. Village temples and seasonal fairs remain central to community life.",
    },
    places: [
      {
        id: "thanedar",
        name: "Thanedar",
        description: "A quiet apple-growing area with heritage homes and mountain views.",
        image: shimlaImage,
      },
      {
        id: "kotkhai",
        name: "Kotkhai",
        description: "Orchard country with scenic views and traditional village life.",
        image: kotkhaiImage,
      },
      {
        id: "mashobra",
        name: "Mashobra",
        description: "A forested ridge village a short drive from Shimla.",
        image: null,
      },
    ],
    tips: [
      "Visit in autumn for the apple harvest.",
      "Stay outside the main town to avoid summer crowds.",
    ],
    isDemo: true,
  },
  {
    id: "sirmaur",
    name: "Sirmaur",
    region: "lower-himachal",
    landscapes: ["valleys-forests", "lower-hills"],
    tagline: "Peaceful countryside and old hill temples",
    heroImage: null,
    overview:
      "Sirmaur lies in the south-east of the state, with green hills, farmland and the Renuka lake. It sees few visitors, which makes it good for slow village travel.",
    bestTime: "October to March",
    quickFacts: [
      { label: "Headquarters", value: "Nahan" },
      { label: "Landscape", value: "Green hills and lake" },
      { label: "Known for", value: "Renuka Lake, Himalayan foothills" },
    ],
    culture: {
      title: "Quiet hill traditions",
      content:
        "Local folk songs, fairs and temple festivals mark the farming year, and many villages are far from the main tourist routes.",
    },
    places: [
      {
        id: "renuka-lake",
        name: "Renuka Lake",
        description: "The largest natural lake in the state, with a short walking path around it.",
        image: null,
      },
      {
        id: "nahan",
        name: "Nahan",
        description: "A small hill town with old gardens and viewpoints.",
        image: null,
      },
    ],
    tips: [
      "Combine with Solan or Shimla for a longer loop.",
      "Public transport is limited in villages; plan transfers ahead.",
    ],
    isDemo: true,
  },
  {
    id: "solan",
    name: "Solan",
    region: "lower-himachal",
    landscapes: ["lower-hills", "valleys-forests"],
    tagline: "Hill orchards, temples and easy day trips",
    heroImage: null,
    overview:
      "Solan is the nearest hill district to the plains, with pine ridges at Kasauli and Chail and orchards in between. It suits short breaks and easy drives.",
    bestTime: "October to June",
    quickFacts: [
      { label: "Headquarters", value: "Solan" },
      { label: "Landscape", value: "Pine ridges and orchards" },
      { label: "Known for", value: "Kasauli, Chail, mushroom and vegetable farming" },
    ],
    culture: {
      title: "Hill towns close to the plains",
      content:
        "Solan's towns grew around old cantonment and royal hill retreats. Temples and local fairs remain important in the surrounding villages.",
    },
    places: [
      {
        id: "kasauli",
        name: "Kasauli",
        description: "A small cantonment hill town with pine walks.",
        image: null,
      },
      {
        id: "chail",
        name: "Chail",
        description: "A forested ridge with a royal retreat and cricket ground.",
        image: null,
      },
    ],
    tips: [
      "Weekends are busy; go on weekdays if you can.",
      "Pack a light jacket for evenings even in summer.",
    ],
    isDemo: true,
  },
  {
    id: "una",
    name: "Una",
    region: "western-himachal",
    landscapes: ["lower-hills"],
    tagline: "The gateway district near the Punjab plains",
    heroImage: null,
    overview:
      "Una is the lowest and warmest district, bordering Punjab. It is mostly a gateway, with temples and small hill ranges, and a base for onward trips to Kangra and Hamirpur.",
    bestTime: "October to March",
    quickFacts: [
      { label: "Headquarters", value: "Una" },
      { label: "Landscape", value: "Foothills and plains" },
      { label: "Known for", value: "Temples, gateway to the hills" },
    ],
    culture: {
      title: "Temples at the foothills",
      content:
        "Several well-known temples draw pilgrims through the year, with large fairs during festival seasons.",
    },
    places: [
      {
        id: "chintpurni",
        name: "Chintpurni",
        description: "A hilltop temple that draws pilgrims throughout the year.",
        image: null,
      },
    ],
    tips: [
      "Summers are very hot; plan visits for winter.",
      "Expect crowds around temple fair dates.",
    ],
    isDemo: true,
  },
];
