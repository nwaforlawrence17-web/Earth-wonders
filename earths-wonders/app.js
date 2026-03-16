const CONFIG = {
  unsplashAccessKey: "", // No longer required for Mock Mode!
  heroInterval: 7000,
  carouselInterval: 5200,
  previewCount: 12,
};

const supportsWebp = (() => {
  let cached;
  return () => {
    if (cached !== undefined) return cached;
    try {
      const canvas = document.createElement("canvas");
      if (!canvas.getContext) return (cached = false);
      cached = canvas.toDataURL("image/webp").startsWith("data:image/webp");
      return cached;
    } catch (err) {
      cached = false;
      return cached;
    }
  };
})();

const resolveImage = (path) => {
  if (!path || typeof path !== "string") return path;
  if (path.endsWith(".webp")) return path;
  if (!path.startsWith("./assets/images/")) return path;
  if (!supportsWebp()) return path;
  return path.replace(/\.(png|jpe?g)$/i, ".webp");
};

const CATEGORIES = [
  "Mountains",
  "Beaches",
  "Forests",
  "Cities",
  "Deserts",
  "Waterfalls",
  "Glaciers",
  "Seas",
  "Caves"
];

const fallbackPhotos = [
  {
    id: "m1",
    title: "Fitz Roy Massif",
    location: "Patagonia",
    country: "Argentina",
    description: "Formidable peaks, silent sentinels of time, offering sanctuary and profound silence.",
    category: "Mountains",
    continent: "South America",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "m2",
    title: "Sierra Crest",
    location: "Yosemite",
    country: "USA",
    description: "Granite walls and soft morning haze above the valley.",
    category: "Mountains",
    continent: "North America",
    popularity: 90,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "w1",
    title: "Liquid Pulse",
    location: "Iguazu Falls",
    country: "Brazil/Argentina",
    description: "The world's largest waterfall system, a thunderous heartbeat of the South American jungle.",
    category: "Waterfalls",
    continent: "South America",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/iguazu.jpg",
      regular: "./assets/images/iguazu.jpg",
      thumb: "./assets/images/iguazu.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "b1",
    title: "Golden Coastlines",
    location: "Whitsundays",
    country: "Australia",
    description: "Edges of the world, coastal havens of tranquility with gentle rustle of palms.",
    category: "Beaches",
    continent: "Oceania",
    popularity: 94,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "d1",
    title: "Shifting Geometries",
    location: "Namibian Sands",
    country: "Namibia",
    description: "Landscapes of stark contrasts, wind-carved dunes, and mesmerizing light.",
    category: "Deserts",
    continent: "Africa",
    popularity: 92,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "f1",
    title: "Ancient Cathedrals",
    location: "Redwood Mist",
    country: "USA",
    description: "Living ecosystems with towering giants and emerald moss carpets.",
    category: "Forests",
    continent: "North America",
    popularity: 96,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "g1",
    title: "Frozen History",
    location: "Perito Moreno",
    country: "Argentina",
    description: "Rivers of frozen history glowing with electric blue light.",
    category: "Glaciers",
    continent: "South America",
    popularity: 97,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "s1",
    title: "Liquid Sapphire",
    location: "Tahitian Lagoon",
    country: "French Polynesia",
    description: "Tropical seas as liquid sapphire with impossible clarity and vibrant hues.",
    category: "Seas",
    continent: "Oceania",
    popularity: 98,
    featured: true,
    images: {
      full: "./assets/images/liquid-sapphire.png",
      regular: "./assets/images/liquid-sapphire.png",
      thumb: "./assets/images/liquid-sapphire.png"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "c1",
    title: "Liquid Starlight",
    location: "Waitomo",
    country: "New Zealand",
    description: "Realms of liquid starlight where water glows with ghostly blue bioluminescence.",
    category: "Caves",
    continent: "Oceania",
    popularity: 93,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "c2",
    title: "Frozen Waves",
    location: "Vatnajökull",
    country: "Iceland",
    description: "Subterranean worlds carved from glass and sapphire, transient masterpieces.",
    category: "Caves",
    continent: "Europe",
    popularity: 96,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "ct1",
    title: "Neo-Tokyo Night",
    location: "Shinjuku",
    country: "Japan",
    description: "Neon rains and electric energy in the heart of the metropolis.",
    category: "Cities",
    continent: "Asia",
    popularity: 95,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "ct2",
    title: "Azure Skyline",
    location: "Dubai",
    country: "UAE",
    description: "Architectural marvels reaching through the clouds above the desert.",
    category: "Cities",
    continent: "Asia",
    popularity: 91,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "m4",
    title: "The Dolomites",
    location: "South Tyrol",
    country: "Italy",
    description: "Jagged limestone peaks catching the alpenglow at dusk.",
    category: "Mountains",
    continent: "Europe",
    popularity: 97,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new1",
    title: "Glacial Whispers",
    location: "Vatnajökull",
    country: "Iceland",
    description: "Ice fragments like diamonds on a black velvet beach.",
    category: "Glaciers",
    continent: "Europe",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/asa-steinarsdottir-_xmAPHUXXiU-unsplash.jpg",
      regular: "./assets/images/asa-steinarsdottir-_xmAPHUXXiU-unsplash.jpg",
      thumb: "./assets/images/asa-steinarsdottir-_xmAPHUXXiU-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new2",
    title: "Emerald Canopy",
    location: "Olympic National Park",
    country: "USA",
    description: "A lush, verdant forest where sunlight filters through ancient branches.",
    category: "Forests",
    continent: "North America",
    popularity: 92,
    featured: false,
    images: {
      full: "./assets/images/blake-verdoorn-cssvEZacHvQ-unsplash.jpg",
      regular: "./assets/images/blake-verdoorn-cssvEZacHvQ-unsplash.jpg",
      thumb: "./assets/images/blake-verdoorn-cssvEZacHvQ-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new3",
    title: "Starry Solitude",
    location: "Yosemite Night",
    country: "USA",
    description: "The Milky Way stretching over the silent granite peaks.",
    category: "Mountains",
    continent: "North America",
    popularity: 98,
    featured: true,
    images: {
      full: "./assets/images/casey-horner-4rDCa5hBlCs-unsplash.jpg",
      regular: "./assets/images/casey-horner-4rDCa5hBlCs-unsplash.jpg",
      thumb: "./assets/images/casey-horner-4rDCa5hBlCs-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new4",
    title: "Alpine Mirror",
    location: "Swiss Alps",
    country: "Switzerland",
    description: "Crystal clear reflections of snow-capped peaks in a still mountain lake.",
    category: "Mountains",
    continent: "Europe",
    popularity: 95,
    featured: false,
    images: {
      full: "./assets/images/david-bruyndonckx-F_hft1Wiyj8-unsplash.jpg",
      regular: "./assets/images/david-bruyndonckx-F_hft1Wiyj8-unsplash.jpg",
      thumb: "./assets/images/david-bruyndonckx-F_hft1Wiyj8-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new5",
    title: "Floral Awakening",
    location: "Provence",
    country: "France",
    description: "Vibrant blooms greeting the morning sun in the French countryside.",
    category: "Forests",
    continent: "Europe",
    popularity: 88,
    featured: false,
    images: {
      full: "./assets/images/irina-iriser-2Y4dE8sdhlc-unsplash.jpg",
      regular: "./assets/images/irina-iriser-2Y4dE8sdhlc-unsplash.jpg",
      thumb: "./assets/images/irina-iriser-2Y4dE8sdhlc-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new6",
    title: "Azure Abyss",
    location: "Great Barrier Reef",
    country: "Australia",
    description: "The deep blue mystery of the underwater world.",
    category: "Seas",
    continent: "Oceania",
    popularity: 96,
    featured: true,
    images: {
      full: "./assets/images/jeremy-bishop-EwKXn5CapA4-unsplash.jpg",
      regular: "./assets/images/jeremy-bishop-EwKXn5CapA4-unsplash.jpg",
      thumb: "./assets/images/jeremy-bishop-EwKXn5CapA4-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new7",
    title: "Great Wall",
    location: "Beijing",
    country: "China",
    description: "The legendary stone dragon winding across Northern China, a testament to ancient strength.",
    category: "Cities",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2000&auto=format&fit=crop",
      regular: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2000&auto=format&fit=crop",
      thumb: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2000&auto=format&fit=crop"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new8",
    title: "Celestial Cascade",
    location: "Skógafoss",
    country: "Iceland",
    description: "A thunderous waterfall framed by a vivid rainbow.",
    category: "Waterfalls",
    continent: "Europe",
    popularity: 97,
    featured: true,
    images: {
      full: "./assets/images/robert-lukeman-_RBcxo9AU-U-unsplash.jpg",
      regular: "./assets/images/robert-lukeman-_RBcxo9AU-U-unsplash.jpg",
      thumb: "./assets/images/robert-lukeman-_RBcxo9AU-U-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new9",
    title: "The Whispering Pines",
    location: "Black Forest",
    country: "Germany",
    description: "Dense woodlands where light dances between the trees.",
    category: "Forests",
    continent: "Europe",
    popularity: 90,
    featured: false,
    images: {
      full: "./assets/images/sebastian-unrau-sp-p7uuT0tw-unsplash.jpg",
      regular: "./assets/images/sebastian-unrau-sp-p7uuT0tw-unsplash.jpg",
      thumb: "./assets/images/sebastian-unrau-sp-p7uuT0tw-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "new10",
    title: "Crystal Shores",
    location: "Baa Atoll",
    country: "Maldives",
    description: "Pristine white sands meeting the turquoise Indian Ocean.",
    category: "Beaches",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/shifaaz-shamoon-sLAk1guBG90-unsplash.jpg",
      regular: "./assets/images/shifaaz-shamoon-sLAk1guBG90-unsplash.jpg",
      thumb: "./assets/images/shifaaz-shamoon-sLAk1guBG90-unsplash.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na3",
    title: "Grand Canyon",
    location: "Arizona",
    country: "USA",
    description: "Millions of years of history carved into the red earth.",
    category: "Canyons",
    continent: "North America",
    popularity: 98,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na4",
    title: "Moraine Lake",
    location: "Banff",
    country: "Canada",
    description: "Turquoise waters surrounded by the Valley of the Ten Peaks.",
    category: "Lakes",
    continent: "North America",
    popularity: 97,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na5",
    title: "Chichén Itzá",
    location: "Yucatán",
    country: "Mexico",
    description: "The Great Pyramid of Kukulcan, a masterpiece of Mayan engineering.",
    category: "Cities",
    continent: "North America",
    popularity: 96,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na6",
    title: "Horseshoe Bend",
    location: "Arizona",
    country: "USA",
    description: "A horseshoe-shaped meander of the Colorado River.",
    category: "Seas",
    continent: "North America",
    popularity: 94,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na7",
    title: "Glacier National Park",
    location: "Montana",
    country: "USA",
    description: "Pristine forests, alpine meadows, and rugged mountains.",
    category: "Glaciers",
    continent: "North America",
    popularity: 93,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na8",
    title: "Zion Canyon",
    location: "Utah",
    country: "USA",
    description: "Cream, pink and red sandstone cliffs against the blue sky.",
    category: "Mountains",
    continent: "North America",
    popularity: 95,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na9",
    title: "Yucatan Cenote",
    location: "Cozumel",
    country: "Mexico",
    description: "Underground river systems and crystal clear sinkholes.",
    category: "Caves",
    continent: "North America",
    popularity: 92,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "na10",
    title: "Old Havana",
    location: "Havana",
    country: "Cuba",
    description: "Vibrant colors and colonial history in the Caribbean.",
    category: "Cities",
    continent: "North America",
    popularity: 91,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa4",
    title: "Machu Picchu",
    location: "Cusco",
    country: "Peru",
    description: "The Lost City of the Incas, perched high in the Andes.",
    category: "Cities",
    continent: "South America",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa5",
    title: "Amazon Rainforest",
    location: "Manaus",
    country: "Brazil",
    description: "The lungs of our planet, teeming with life and mystery.",
    category: "Forests",
    continent: "South America",
    popularity: 95,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa6",
    title: "Atacama Desert",
    location: "Antofagasta",
    country: "Chile",
    description: "The driest place on Earth, with lunar-like landscapes and spectacular salt flats.",
    category: "Deserts",
    continent: "South America",
    popularity: 91,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1444491741275-3747c03c996a?auto=format&fit=crop&q=80&w=2400",
      regular: "https://images.unsplash.com/photo-1444491741275-3747c03c996a?auto=format&fit=crop&q=80&w=1200",
      thumb: "https://images.unsplash.com/photo-1444491741275-3747c03c996a?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa7",
    title: "Salar de Uyuni",
    location: "Uyuni",
    country: "Bolivia",
    description: "The world's largest salt flat, a giant mirror under the sky.",
    category: "Mountains",
    continent: "South America",
    popularity: 96,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa8",
    title: "Galapagos Islands",
    location: "Pacific Ocean",
    country: "Ecuador",
    description: "A volcanic archipelago where species evolved in isolation, creating a living museum.",
    category: "Seas",
    continent: "South America",
    popularity: 98,
    featured: true,
    images: {
      full: "./assets/images/galapagos.jpg",
      regular: "./assets/images/galapagos.jpg",
      thumb: "./assets/images/galapagos.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa9",
    title: "Angel Falls",
    location: "Canaima",
    country: "Venezuela",
    description: "The world's highest uninterrupted waterfall, falling 979 meters from the Auyán-tepui mountain.",
    category: "Waterfalls",
    continent: "South America",
    popularity: 98,
    featured: true,
    images: {
      full: "./assets/images/angel.jpg",
      regular: "./assets/images/angel.jpg",
      thumb: "./assets/images/angel.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "sa10",
    title: "Pantanal Wetlands",
    location: "Matogroso",
    country: "Brazil",
    description: "The world's largest tropical wetland area.",
    category: "Forests",
    continent: "South America",
    popularity: 91,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "eu8",
    title: "Cinque Terre",
    location: "Liguria",
    country: "Italy",
    description: "Centuries-old seaside villages on the rugged Italian Riviera coastline.",
    category: "Cities",
    continent: "Europe",
    popularity: 96,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "eu9",
    title: "Plitvice Waterfalls",
    location: "Lika",
    country: "Croatia",
    description: "A symphony of 16 terraced lakes joined by spectacular waterfalls and limestone canyons.",
    category: "Waterfalls",
    continent: "Europe",
    popularity: 98,
    featured: true,
    images: {
      full: "./assets/images/plitvice.jpg",
      regular: "./assets/images/plitvice.jpg",
      thumb: "./assets/images/plitvice.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "eu10",
    title: "Santorini",
    location: "Cyclades",
    country: "Greece",
    description: "White-washed houses overlooking the azure Aegean Sea.",
    category: "Seas",
    continent: "Europe",
    popularity: 98,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af2_placeholder", // Removing duplicate af2 by changing ID, but better to delete it
    title: "Victoria Falls (Legacy)", 
    location: "Livingstone",
    country: "Zambia/Zimbabwe",
    description: "The Smoke that Thunders, a massive curtain of falling water on the Zambezi River.",
    category: "Waterfalls",
    continent: "Africa",
    popularity: 1, // Hide it
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=2400",
      regular: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1200",
      thumb: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af3",
    title: "Table Mountain",
    location: "Cape Town",
    country: "South Africa",
    description: "A colossal flat-topped landmark rising above the Atlantic, often draped in a 'tablecloth' of clouds.",
    category: "Mountains",
    continent: "Africa",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af4",
    title: "Masai Mara",
    location: "Narok",
    country: "Kenya",
    description: "An area of preserved savannah wilderness in southwestern Kenya.",
    category: "Forests",
    continent: "Africa",
    popularity: 96,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af5",
    title: "Pyramids of Giza",
    location: "Giza",
    country: "Egypt",
    description: "The last of the Seven Wonders of the Ancient World still in existence.",
    category: "Cities",
    continent: "Africa",
    popularity: 98,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af6",
    title: "Bazaruto Archipelago",
    location: "Inhambane",
    country: "Mozambique",
    description: "Jewels of the Indian Ocean, featuring crystal turquoise waters and shifting sandbars.",
    category: "Seas",
    continent: "Africa",
    popularity: 95,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af7",
    title: "Atlas Mountains",
    location: "Imlil",
    country: "Morocco",
    description: "A mountain range across the northwestern stretch of Africa.",
    category: "Mountains",
    continent: "Africa",
    popularity: 92,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af8",
    title: "Okavango Delta",
    location: "Maun",
    country: "Botswana",
    description: "A vast inland river delta in northern Botswana.",
    category: "Forests",
    continent: "Africa",
    popularity: 94,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af9",
    title: "Simien Mountains",
    location: "Debark",
    country: "Ethiopia",
    description: "One of the few places in Africa where snow regularly falls.",
    category: "Mountains",
    continent: "Africa",
    popularity: 91,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af10",
    title: "Valley of the Kings",
    location: "Luxor",
    country: "Egypt",
    description: "The burial place of the New Kingdom pharaohs.",
    category: "Cities",
    continent: "Africa",
    popularity: 95,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "af11",
    title: "Kilimanjaro",
    location: "Kilimanjaro",
    country: "Tanzania",
    description: "The roof of Africa, a majestic dormant volcano capped with snow.",
    category: "Mountains",
    continent: "Africa",
    popularity: 98,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "as6",
    title: "Ha Long Bay",
    location: "Quang Ninh",
    country: "Vietnam",
    description: "Emerald waters and thousands of towering limestone islands.",
    category: "Seas",
    continent: "Asia",
    popularity: 96,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "as7",
    title: "Taj Mahal",
    location: "Agra",
    country: "India",
    description: "The ultimate monument to love, carved in white marble.",
    category: "Cities",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/taj-mahal.jpg",
      regular: "./assets/images/taj-mahal.jpg",
      thumb: "./assets/images/taj-mahal.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "as8",
    title: "Dead Sea",
    location: "Judean Desert",
    country: "Israel/Jordan",
    description: "The lowest elevation on land, known for its extreme salt concentration allowing effortless floating in turquoise waters.",
    category: "Seas",
    continent: "Asia",
    popularity: 96,
    featured: true,
    images: {
      full: "./assets/images/dead-sea.jpg",
      regular: "./assets/images/dead-sea.jpg",
      thumb: "./assets/images/dead-sea.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "as9",
    title: "Petra",
    location: "Wadi Musa",
    country: "Jordan",
    description: "The Rose City carved directly into vibrant red sandstone cliffs.",
    category: "Cities",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/petra.jpg",
      regular: "./assets/images/petra.jpg",
      thumb: "./assets/images/petra.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "oc5",
    title: "Barrier Reef",
    location: "Queensland",
    country: "Australia",
    description: "The planet's largest living structure, a kaleidoscope of coral.",
    category: "Seas",
    continent: "Oceania",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "w_niagara",
    title: "Niagara Falls",
    location: "New York/Ontario",
    country: "USA/Canada",
    description: "A colossal force of nature, the iconic Horseshoe Falls seen from above.",
    category: "Waterfalls",
    continent: "North America",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/niagara.jpg",
      regular: "./assets/images/niagara.jpg",
      thumb: "./assets/images/niagara.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "d_sahara",
    title: "Sahara Desert",
    location: "North Africa",
    country: "Morocco/Algeria",
    description: "An endless ocean of golden sand dunes under the vast North African sky.",
    category: "Deserts",
    continent: "Africa",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop",
      regular: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop",
      thumb: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "w_victoria",
    title: "Victoria Falls",
    location: "Livingstone",
    country: "Zambia/Zimbabwe",
    description: "The largest waterfall in the world, a thundering curtain of water on the Zambezi River.",
    category: "Waterfalls",
    continent: "Africa",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/victoria.jpg",
      regular: "./assets/images/victoria.jpg",
      thumb: "./assets/images/victoria.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "as_taj",
    title: "Taj Mahal",
    location: "Agra",
    country: "India",
    description: "The ultimate monument to love, glowing in the soft light of an Indian sunrise.",
    category: "Cities",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/taj-mahal.jpg",
      regular: "./assets/images/taj-mahal.jpg",
      thumb: "./assets/images/taj-mahal.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "as_petra",
    title: "Petra Treasury",
    location: "Wadi Musa",
    country: "Jordan",
    description: "The rose-red city, with the iconic Treasury facade carved into vibrant sandstone.",
    category: "Cities",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/petra-treasury.jpg",
      regular: "./assets/images/petra-treasury.jpg",
      thumb: "./assets/images/petra-treasury.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "oc6",
    title: "Milford Sound",
    location: "Fiordland",
    country: "New Zealand",
    description: "Towering peaks and plummeting waterfalls in a glacial fjord, the eighth wonder of the world.",
    category: "Waterfalls",
    continent: "Oceania",
    popularity: 99,
    featured: true,
    images: {
      full: "./assets/images/milford.jpg",
      regular: "./assets/images/milford.jpg",
      thumb: "./assets/images/milford.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "oc7",
    title: "Uluru",
    location: "Northern Territory",
    country: "Australia",
    description: "The sacred red heart of the Australian outback.",
    category: "Deserts",
    continent: "Oceania",
    popularity: 97,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "oc8",
    title: "Bora Bora",
    location: "Society Islands",
    country: "French Polynesia",
    description: "The pearl of the Pacific, where peaks meet lagoons.",
    category: "Beaches",
    continent: "Oceania",
    popularity: 98,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "oc9",
    title: "Twelve Apostles",
    location: "Victoria",
    country: "Australia",
    description: "Limestone stacks standing guard against the Southern Ocean.",
    category: "Seas",
    continent: "Oceania",
    popularity: 95,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "m_ev",
    title: "Mount Everest",
    location: "Himalayas",
    country: "Nepal/China",
    description: "The rooftop of the world, a majestic peak that touches the edge of space.",
    category: "Mountains",
    continent: "Asia",
    popularity: 100,
    featured: true,
    images: {
      full: "./assets/images/everest.jpg",
      regular: "./assets/images/everest.jpg",
      thumb: "./assets/images/everest.jpg"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "m_k2",
    title: "K2 Peak",
    location: "Karakoram",
    country: "Pakistan/China",
    description: "The Savage Mountain, a technical marvel of nature.",
    category: "Mountains",
    continent: "Asia",
    popularity: 99,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1520263115673-610416f52ab6?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1520263115673-610416f52ab6?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1520263115673-610416f52ab6?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "m_fj",
    title: "Mount Fuji",
    location: "Honshu",
    country: "Japan",
    description: "The perfectly symmetrical icon of Japan, a sacred volcano rising above the clouds.",
    category: "Mountains",
    continent: "Asia",
    popularity: 99,
    featured: true,
    images: {
      full: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  },
  {
    id: "m_mb",
    title: "Mont Blanc",
    location: "Alps",
    country: "France/Italy",
    description: "The highest peak in the Alps, cloaked in eternal snow.",
    category: "Mountains",
    continent: "Europe",
    popularity: 98,
    featured: false,
    images: {
      full: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=3000",
      regular: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1600",
      thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400"
    },
    credit: { name: "Unsplash", url: "#" }
  }
];

class App {
  constructor() {
    this.photos = [...fallbackPhotos];
    this.filteredPhotos = [...this.photos];
    this.currentIndex = 0;
    this.activeLightboxIndex = 0;
    this.favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    this.filters = {
      search: "",
      continent: "all",
      category: "all",
      popularity: "all"
    };
    
    this.init();
  }

  init() {
    this.initIntersectionObserver();
    this.renderHero();
    this.renderPhotoDay();
    this.renderCategoryChips();
    this.renderFilters();
    this.renderGallery();
    this.renderFeaturedTrack();
    this.renderFavorites();
    this.setupEventListeners();
    this.startIntervals();
  }

  setupEventListeners() {
    // Theme
    document.getElementById("theme-toggle")?.addEventListener("click", () => this.toggleTheme());

    // Hero
    document.querySelectorAll("[data-hero-prev]").forEach(b => b.addEventListener("click", () => this.moveHero(-1)));
    document.querySelectorAll("[data-hero-next]").forEach(b => b.addEventListener("click", () => this.moveHero(1)));
    
    // Gallery Filters
    document.getElementById("search-input")?.addEventListener("input", (e) => {
      this.filters.search = e.target.value.toLowerCase();
      this.applyFilters();
    });
    document.getElementById("filter-continent")?.addEventListener("change", (e) => {
      this.filters.continent = e.target.value;
      this.applyFilters();
    });
    document.getElementById("filter-popularity")?.addEventListener("change", (e) => {
      this.filters.popularity = e.target.value;
      this.applyFilters();
    });

    // Map Integration
    document.querySelectorAll("#world-map [data-continent]").forEach(rect => {
      rect.addEventListener("click", () => {
        const cont = rect.getAttribute("data-continent");
        const select = document.getElementById("filter-continent");
        if (select) {
          select.value = cont;
          this.filters.continent = cont;
          this.applyFilters();
          document.getElementById("gallery")?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Lightbox
    document.querySelectorAll("[data-lightbox-close]").forEach(el => {
      el.addEventListener("click", () => this.closeLightbox());
    });
    document.querySelector("[data-lightbox-prev]")?.addEventListener("click", () => this.moveLightbox(-1));
    document.querySelector("[data-lightbox-next]")?.addEventListener("click", () => this.moveLightbox(1));
    document.getElementById("lightbox-fav")?.addEventListener("click", () => {
      const activePhoto = this.filteredPhotos[this.activeLightboxIndex];
      if (activePhoto) this.toggleFavorite(activePhoto.id);
    });
  }

  toggleTheme() {
    const theme = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", theme);
    const icon = document.querySelector("[data-theme-icon]");
    if (icon) icon.textContent = theme === "dark" ? "Dark" : "Light";
  }

  applyFilters() {
    this.filteredPhotos = this.photos.filter(photo => {
      const matchesSearch = photo.title.toLowerCase().includes(this.filters.search) || 
                            photo.location.toLowerCase().includes(this.filters.search) ||
                            photo.country.toLowerCase().includes(this.filters.search) ||
                            photo.category.toLowerCase().includes(this.filters.search);
      const matchesContinent = this.filters.continent === "all" || photo.continent === this.filters.continent;
      const matchesCategory = this.filters.category === "all" || photo.category === this.filters.category;
      
      let matchesPopularity = true;
      if (this.filters.popularity === "top") matchesPopularity = photo.popularity >= 95;
      else if (this.filters.popularity === "popular") matchesPopularity = photo.popularity >= 90;
      else if (this.filters.popularity === "rising") matchesPopularity = photo.popularity >= 80 && photo.popularity < 90;
      else if (this.filters.popularity === "hidden") matchesPopularity = photo.popularity < 80;

      return matchesSearch && matchesContinent && matchesCategory && matchesPopularity;
    });

    this.renderGallery();
  }

  toggleFavorite(id) {
    if (this.favorites.includes(id)) {
      this.favorites = this.favorites.filter(fav => fav !== id);
      this.showToast("Removed from favorites");
    } else {
      this.favorites.push(id);
      this.showToast("Added to favorites");
    }
    localStorage.setItem("favorites", JSON.stringify(this.favorites));
    this.renderGallery();
    this.renderFavorites();
    this.updateLightboxFavBtn();
  }

  showToast(msg) {
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    }
  }

  // --- Rendering Functions ---

  renderHero() {
    const container = document.getElementById("hero-slides");
    const thumbContainer = document.getElementById("hero-thumbs");
    const featured = this.photos.filter(p => p.featured);
    if (!container) return;

    container.innerHTML = featured.map((photo, i) => `
      <div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image: url('${resolveImage(photo.images.full)}')"></div>
    `).join("");

    if (thumbContainer) {
      thumbContainer.innerHTML = featured.map((photo, i) => `
        <img src="${resolveImage(photo.images.thumb)}" class="thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
      `).join("");
      
      thumbContainer.querySelectorAll(".thumb").forEach(t => {
        t.addEventListener("click", (e) => {
          this.currentIndex = parseInt(e.target.dataset.index);
          this.updateHeroUI();
        });
      });
    }

    this.updateHeroUI();
  }

  updateHeroUI() {
    const slides = document.querySelectorAll(".hero-slide");
    const thumbs = document.querySelectorAll(".hero-thumbs .thumb");
    const featured = this.photos.filter(p => p.featured);
    const current = featured[this.currentIndex];

    slides.forEach((s, i) => s.classList.toggle("active", i === this.currentIndex));
    thumbs.forEach((t, i) => t.classList.toggle("active", i === this.currentIndex));

    if (current) {
      const loc = document.getElementById("hero-location");
      const cred = document.getElementById("hero-credit");
      const titleLabel = document.querySelector(".hero-content .hero-kicker");
      const title = document.querySelector(".hero-content h1");
      
      if (loc) loc.textContent = `${current.location}, ${current.country}`;
      if (cred) cred.textContent = `Photo by ${current.credit.name}`;
      if (title) {
        title.style.opacity = 0;
        title.style.transform = "translateY(10px)";
        setTimeout(() => {
          title.textContent = current.title;
          title.style.opacity = 1;
          title.style.transform = "translateY(0)";
        }, 300);
      }
    }
  }

  renderCategoryChips() {
    const container = document.getElementById("category-chips");
    if (!container) return;

    container.innerHTML = `
      <button class="chip ${this.filters.category === 'all' ? 'active' : ''}" data-cat="all">All</button>
      ${CATEGORIES.map(cat => `
        <button class="chip ${this.filters.category === cat ? 'active' : ''}" data-cat="${cat}">${cat}</button>
      `).join("")}
    `;

    container.querySelectorAll(".chip").forEach(chip => {
      chip.addEventListener("click", () => {
        this.filters.category = chip.dataset.cat;
        this.applyFilters();
        this.renderCategoryChips();
      });
    });
  }

  renderFilters() {
    const typeSelect = document.getElementById("filter-type");
    if (typeSelect) {
      typeSelect.innerHTML = `<option value="all">All Landscapes</option>` + 
        CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join("");
      typeSelect.addEventListener("change", (e) => {
        this.filters.category = e.target.value;
        this.applyFilters();
        this.renderCategoryChips();
      });
    }
  }

  renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    if (this.filteredPhotos.length === 0) {
      grid.innerHTML = `<div class="no-results">No places found matching your filters. Try 'Mountains' or 'Japan'.</div>`;
      return;
    }

    grid.innerHTML = this.filteredPhotos.map((photo, i) => `
      <div class="gallery-card scroll-reveal" onclick="app.openLightbox(${i})" style="transition-delay: ${i * 40}ms">
        <img src="${resolveImage(photo.images.regular)}" alt="${photo.title}" loading="lazy">
        <div class="card-overlay">
          <div>
            <h4>${photo.title}</h4>
            <p>${photo.location}, ${photo.country}</p>
          </div>
          <button class="favorite-btn ${this.favorites.includes(photo.id) ? 'active' : ''}" onclick="event.stopPropagation(); app.toggleFavorite('${photo.id}')">
            ${this.favorites.includes(photo.id) ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    `).join("");
    
    this.refreshIntersectionObserver();
  }

  renderFeaturedTrack() {
    const track = document.getElementById("featured-track");
    if (!track) return;
    track.innerHTML = this.photos.filter(p => p.featured).map(photo => `
      <div class="carousel-item">
        <img src="${resolveImage(photo.images.regular)}" alt="${photo.title}">
        <div class="card-info">
          <h5>${photo.title}</h5>
          <p>${photo.location}</p>
        </div>
      </div>
    `).join("");
  }

  renderPhotoDay() {
    const card = document.getElementById("photo-day-card");
    const title = document.getElementById("photo-day-title");
    const loc = document.getElementById("photo-day-location");
    const desc = document.getElementById("photo-day-description");
    const cta = document.getElementById("photo-day-cta");

    if (!card) return;

    // Daily highlight: Aerial Niagara
    const dailyPhoto = {
      title: "Niagara From Above",
      location: "Niagara Falls, NY",
      country: "USA",
      description: "A breathtaking aerial perspective of the world's most famous waterfall system, where nature's power meets artistic symmetry.",
      image: "./assets/images/photo-day.jpg"
    };

    card.style.backgroundImage = `url('${resolveImage(dailyPhoto.image)}')`;
    if (title) title.textContent = dailyPhoto.title;
    if (loc) loc.textContent = `${dailyPhoto.location}, ${dailyPhoto.country}`;
    if (desc) desc.textContent = dailyPhoto.description;
    
    if (cta) {
        cta.onclick = () => {
            const photoData = this.photos.find(p => p.id === 'w_niagara') || this.photos[0];
            const index = this.filteredPhotos.indexOf(photoData);
            if (index !== -1) this.openLightbox(index);
        };
    }
  }

  renderFavorites() {
    const grid = document.getElementById("favorites-grid");
    if (!grid) return;
    const favs = this.photos.filter(p => this.favorites.includes(p.id));
    
    if (favs.length === 0) {
      grid.innerHTML = `<p class="muted">No favorites saved yet. Heart some photos!</p>`;
      return;
    }

    grid.innerHTML = favs.map((photo, i) => `
      <div class="favorite-card scroll-reveal" style="transition-delay: ${i * 100}ms">
        <img src="${resolveImage(photo.images.regular)}" alt="${photo.title}">
        <div class="card-info">
          <h6>${photo.title}</h6>
          <p>${photo.location}</p>
        </div>
      </div>
    `).join("");
    
    this.refreshIntersectionObserver();
  }

  // --- Animation Helpers ---
  initIntersectionObserver() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section').forEach(s => this.observer.observe(s));
  }

  refreshIntersectionObserver() {
    if (!this.observer) return;
    document.querySelectorAll('.scroll-reveal').forEach(el => this.observer.observe(el));
  }

  // --- Lightbox ---

  openLightbox(index) {
    this.activeLightboxIndex = index;
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
      lightbox.classList.add("show");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      this.updateLightboxUI();
    }
  }

  closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
      lightbox.classList.remove("show");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "auto";
    }
  }

  moveLightbox(delta) {
    this.activeLightboxIndex = (this.activeLightboxIndex + delta + this.filteredPhotos.length) % this.filteredPhotos.length;
    this.updateLightboxUI();
  }

  updateLightboxUI() {
    const photo = this.filteredPhotos[this.activeLightboxIndex];
    if (!photo) return;

    const img = document.getElementById("lightbox-image");
    if (img) {
      img.style.opacity = 0;
      setTimeout(() => {
        img.src = resolveImage(photo.images.full);
        img.style.opacity = 1;
      }, 200);
    }
    
    document.getElementById("lightbox-title").textContent = photo.title;
    document.getElementById("lightbox-location").textContent = `${photo.location}, ${photo.country}`;
    document.getElementById("lightbox-description").textContent = photo.description;
    
    const cat = document.getElementById("lightbox-category");
    const cred = document.getElementById("lightbox-credit");
    if (cat) cat.textContent = photo.category;
    if (cred) cred.textContent = `Credit: ${photo.credit.name}`;

    this.updateLightboxFavBtn();
  }

  updateLightboxFavBtn() {
    const photo = this.filteredPhotos[this.activeLightboxIndex];
    const btn = document.getElementById("lightbox-fav");
    if (btn && photo) {
      const isFav = this.favorites.includes(photo.id);
      btn.textContent = isFav ? "Remove Favorite" : "Save Favorite";
      btn.classList.toggle("active", isFav);
    }
  }

  // --- Helpers ---

  moveHero(delta) {
    const featured = this.photos.filter(p => p.featured);
    this.currentIndex = (this.currentIndex + delta + featured.length) % featured.length;
    this.updateHeroUI();
  }

  startIntervals() {
    setInterval(() => this.moveHero(1), CONFIG.heroInterval);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.app = new App();
});
