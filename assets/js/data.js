// VoyageAI - Mock Data and Presets

const mockDestinations = [
  {
    id: "japan",
    name: "Tokyo & Kyoto",
    country: "Japan",
    description: "Experience the perfect harmony of ultra-modern skyscrapers and ancient shinto temples under cherry blossoms.",
    rating: 4.9,
    bestSeason: "Spring (March to May)",
    budgetEstimate: "$$$",
    budgetNumber: 2500,
    tags: ["Culture", "Food", "Technology"],
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    coords: [35.6762, 139.6503], // Tokyo
    attractions: ["Shibuya Crossing", "Fushimi Inari Shrine", "Mount Fuji", "Arashiyama Bamboo Grove"],
    recommendationBadge: "AI Recommended",
    localTips: "Get a JR Pass before entering the country. Tipping is not customary and can be considered offensive."
  },
  {
    id: "switzerland",
    name: "Swiss Alps & Interlaken",
    country: "Switzerland",
    description: "Breathtaking snow-capped peaks, crystal clear lakes, and picture-perfect alpine villages await you.",
    rating: 4.8,
    bestSeason: "Winter (December to March) / Summer (June to August)",
    budgetEstimate: "$$$$",
    budgetNumber: 3500,
    tags: ["Nature", "Adventure", "Luxury"],
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
    coords: [46.6863, 7.8632], // Interlaken
    attractions: ["Jungfraujoch", "Lake Brienz", "Matterhorn", "Lauterbrunnen Waterfalls"],
    recommendationBadge: "Top Rated",
    localTips: "Water from any public fountain is drinkable. Download the SBB Mobile app for precise train schedules."
  },
  {
    id: "maldives",
    name: "Maafushi & Overwater Villas",
    country: "Maldives",
    description: "Escape to private tropical overwater villas floating on sparkling turquoise ocean waters.",
    rating: 4.7,
    bestSeason: "Dry Season (November to April)",
    budgetEstimate: "$$$$$",
    budgetNumber: 4500,
    tags: ["Beaches", "Relaxation", "Honeymoon"],
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    coords: [3.9448, 73.4890], // Maafushi
    attractions: ["Banana Reef", "Bioluminescent Beach", "Maafushi Island", "Male Market"],
    recommendationBadge: "Trending",
    localTips: "Maldives is an Islamic nation; respect local customs when visiting inhabited public islands (modest clothing)."
  },
  {
    id: "iceland",
    name: "Reykjavik & Golden Circle",
    country: "Iceland",
    description: "Witness the dramatic volcanic landscape, bubbling geothermal geysers, glaciers, and the Aurora Borealis.",
    rating: 4.9,
    bestSeason: "Winter (Northern Lights: Oct to Mar) / Summer (Midnight Sun: Jun to Aug)",
    budgetEstimate: "$$$$",
    budgetNumber: 3000,
    tags: ["Nature", "Adventure", "Northern Lights"],
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
    coords: [64.1466, -21.9426], // Reykjavik
    attractions: ["Blue Lagoon", "Gullfoss Waterfall", "Geysir Hot Springs", "Reynisfjara Black Sand Beach"],
    recommendationBadge: "AI Recommended",
    localTips: "Rent a 4WD vehicle if you plan to drive on the F-Roads. Always check road.is for weather updates."
  },
  {
    id: "italy",
    name: "Rome, Florence & Amalfi",
    country: "Italy",
    description: "Savor the world's finest culinary delights while exploring millennia of historic art, culture, and coastlines.",
    rating: 4.8,
    bestSeason: "Spring (April to June) / Autumn (September to October)",
    budgetEstimate: "$$$",
    budgetNumber: 2200,
    tags: ["Culture", "Food", "History"],
    image: "https://images.unsplash.com/photo-1529260830199-44552e02213b?auto=format&fit=crop&w=800&q=80",
    coords: [41.9028, 12.4964], // Rome
    attractions: ["Colosseum", "Vatican Museums", "Positano Beach", "Florence Duomo"],
    recommendationBadge: "Best Value",
    localTips: "Avoid restaurants directly in front of major tourist landmarks. Stand at the bar for cheaper espresso rates."
  },
  {
    id: "egypt",
    name: "Cairo & The Nile Valley",
    country: "Egypt",
    description: "Unravel ancient mysteries of the Pyramids of Giza, the Sphinx, and spectacular Nile cruises.",
    rating: 4.6,
    bestSeason: "Winter (October to April)",
    budgetEstimate: "$$",
    budgetNumber: 1200,
    tags: ["History", "Culture", "Budget Friendly"],
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b31d468?auto=format&fit=crop&w=800&q=80",
    coords: [30.0444, 31.2357], // Cairo
    attractions: ["Pyramids of Giza", "The Egyptian Museum", "Karnak Temple", "Valley of the Kings"],
    recommendationBadge: "Historic Pick",
    localTips: "Always hire a licensed local guide at historical sites. Stay hydrated and dress conservatively."
  }
];

const mockItineraries = {
  "japan": {
    days: [
      {
        day: 1,
        title: "Welcome to Tokyo: Neon & Sushi",
        morning: { title: "Explore Senso-ji Temple", desc: "Visit Tokyo's oldest Buddhist temple in Asakusa. Wander down Nakamise shopping street.", cost: 10 },
        afternoon: { title: "Sushi Making Masterclass", desc: "Learn to roll traditional sushi from a licensed chef in Ginza.", cost: 80 },
        evening: { title: "Shibuya Crossing Skyline", desc: "Experience the busiest pedestrian crossing and enjoy a cocktail at a rooftop bar.", cost: 30 },
        hotel: "The Tokyo Edition, Toranomon ($$$$)",
        food: "Ichiran Ramen & Ginza Sushi Masterclass ($$$)",
        budget: 250,
        coords: [35.6762, 139.6503]
      },
      {
        day: 2,
        title: "Modern Pop-Culture & Tech",
        morning: { title: "teamLab Borderless", desc: "Immerse yourself in a digital-only projection art museum in Toyosu.", cost: 35 },
        afternoon: { title: "Akihabara Electric Town", desc: "Browse vintage retro-gaming shops, anime merch, and electronics stores.", cost: 20 },
        evening: { title: "Robot Show & Izakaya Crawl", desc: "Sample Yakitori and local draft beer in Shinjuku's narrow Omoide Yokocho alleys.", cost: 50 },
        hotel: "The Tokyo Edition, Toranomon ($$$$)",
        food: "Local Izakaya Skewers & Matcha Parfaits ($$)",
        budget: 200,
        coords: [35.6938, 139.7034]
      },
      {
        day: 3,
        title: "Bullet Train to Cultural Kyoto",
        morning: { title: "Shinkansen Ride", desc: "Board the high-speed bullet train from Tokyo to Kyoto (approx. 2.5 hours).", cost: 130 },
        afternoon: { title: "Fushimi Inari Shrine Hike", desc: "Hike through thousands of bright red vermilion Torii gates leading up Mount Inari.", cost: 0 },
        evening: { title: "Gion District Evening Walk", desc: "Walk along historic wooden houses and keep an eye out for Geishas heading to appointments.", cost: 15 },
        hotel: "Kyoto Machiya Traditional Ryokan ($$$)",
        food: "Kaiseki Multi-course Dinner ($$$$)",
        budget: 300,
        coords: [34.9671, 135.7727]
      }
    ]
  },
  "switzerland": {
    days: [
      {
        day: 1,
        title: "Arrival in Alpine Interlaken",
        morning: { title: "Walk along Lake Brienz", desc: "Take a scenic stroll along the deep turquoise waters of Lake Brienz.", cost: 0 },
        afternoon: { title: "Harder Kulm Cable Car", desc: "Ascend the mountain to Interlaken's local viewpoint. Dine with panoramic mountain views.", cost: 40 },
        evening: { title: "Traditional Swiss Fondue Night", desc: "Melted cheese fondue paired with local white wine in a historic wooden chalet.", cost: 60 },
        hotel: "Victoria-Jungfrau Grand Hotel & Spa ($$$$$)",
        food: "Swiss Cheese Fondue ($$$)",
        budget: 350,
        coords: [46.6863, 7.8632]
      },
      {
        day: 2,
        title: "Top of Europe: Jungfraujoch Expedition",
        morning: { title: "Eiger Express & Jungfrau Railway", desc: "Ride the state-of-the-art cable car and cogwheel train up to Europe's highest railway station.", cost: 210 },
        afternoon: { title: "Ice Palace & Sphinx Observatory", desc: "Walk through tunnels carved into real glaciers and step onto the snow terrace.", cost: 20 },
        evening: { title: "Cozy Grindelwald Walk", desc: "Explore the valley village of Grindelwald beneath the Eiger North Face.", cost: 10 },
        hotel: "Victoria-Jungfrau Grand Hotel & Spa ($$$$$)",
        food: "Alps Lodge Bistro Dinning ($$$$)",
        budget: 450,
        coords: [46.5475, 7.9820]
      }
    ]
  }
};

const mockPackingChecklists = {
  seasons: {
    summer: ["Sunglasses", "Sunscreen (SPF 50)", "Light T-shirts & Shorts", "Swimwear", "Wide-brimmed Hat", "Sandals/Flip-flops", "Reusable Water Bottle"],
    winter: ["Thermal Underwear", "Heavy Winter Coat", "Woolen Socks", "Gloves & Beanie", "Snow Boots", "Lip Balm", "Scarf", "Hand Warmers"],
    monsoon: ["Windproof Umbrella", "Waterproof Jacket", "Quick-dry Clothes", "Waterproof Backpack Cover", "Anti-slip Footwear", "Mosquito Repellent"]
  },
  styles: {
    adventure: ["Hiking Boots", "Daypack", "Headlamp / Flashlight", "First Aid Kit", "Energy Bars", "Multi-tool", "Microfiber Towel"],
    luxury: ["Formal Wear", "Designer Sunglasses", "Travel Steamer", "Luxury Skincare Set", "Evening Shoes", "Leather Travel Wallet"],
    budget: ["Universal Adapter", "Padlock", "Microfiber Towel", "Eye Mask & Earplugs", "Copies of Documents", "Offline Map Downloaded"]
  }
};

const mockExchangeRates = {
  USD: { symbol: "$", rate: 1.0 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 },
  JPY: { symbol: "¥", rate: 156.42 },
  AUD: { symbol: "A$", rate: 1.51 },
  CAD: { symbol: "C$", rate: 1.36 },
  CHF: { symbol: "CHF", rate: 0.90 },
  INR: { symbol: "₹", rate: 83.45 }
};

const mockWeather = {
  "japan": { temp: 18, condition: "Partly Cloudy", rain: 20, wind: 12, sunrise: "04:50 AM", sunset: "06:45 PM", forecast: [
    { day: "Mon", temp: 19, icon: "⛅" },
    { day: "Tue", temp: 17, icon: "🌧" },
    { day: "Wed", temp: 20, icon: "☀" },
    { day: "Thu", temp: 22, icon: "☀" },
    { day: "Fri", temp: 18, icon: "⛅" }
  ]},
  "switzerland": { temp: 8, condition: "Light Snow", rain: 60, wind: 18, sunrise: "05:30 AM", sunset: "09:15 PM", forecast: [
    { day: "Mon", temp: 6, icon: "❄" },
    { day: "Tue", temp: 5, icon: "❄" },
    { day: "Wed", temp: 8, icon: "⛅" },
    { day: "Thu", temp: 10, icon: "⛅" },
    { day: "Fri", temp: 9, icon: "🌧" }
  ]},
  "maldives": { temp: 31, condition: "Sunny & Warm", rain: 5, wind: 8, sunrise: "06:02 AM", sunset: "06:20 PM", forecast: [
    { day: "Mon", temp: 31, icon: "☀" },
    { day: "Tue", temp: 32, icon: "☀" },
    { day: "Wed", temp: 30, icon: "⛅" },
    { day: "Thu", temp: 31, icon: "☀" },
    { day: "Fri", temp: 31, icon: "⛈" }
  ]},
  "iceland": { temp: 2, condition: "Brisk Windy", rain: 40, wind: 28, sunrise: "02:45 AM", sunset: "11:55 PM", forecast: [
    { day: "Mon", temp: 3, icon: "💨" },
    { day: "Tue", temp: 1, icon: "❄" },
    { day: "Wed", temp: 2, icon: "🌧" },
    { day: "Thu", temp: 4, icon: "⛅" },
    { day: "Fri", temp: 3, icon: "⛅" }
  ]},
  "italy": { temp: 24, condition: "Sunny", rain: 0, wind: 10, sunrise: "05:40 AM", sunset: "08:40 PM", forecast: [
    { day: "Mon", temp: 25, icon: "☀" },
    { day: "Tue", temp: 24, icon: "☀" },
    { day: "Wed", temp: 23, icon: "⛅" },
    { day: "Thu", temp: 26, icon: "☀" },
    { day: "Fri", temp: 27, icon: "☀" }
  ]},
  "egypt": { temp: 36, condition: "Hot & Sunny", rain: 0, wind: 14, sunrise: "04:55 AM", sunset: "07:00 PM", forecast: [
    { day: "Mon", temp: 37, icon: "☀" },
    { day: "Tue", temp: 36, icon: "☀" },
    { day: "Wed", temp: 38, icon: "☀" },
    { day: "Thu", temp: 35, icon: "💨" },
    { day: "Fri", temp: 36, icon: "☀" }
  ]}
};

const mockChatReplies = [
  {
    keywords: ["honeymoon", "romantic"],
    response: "✨ **Romantic Honeymoon Recommendations** ✨\n\nFor an unforgettable romantic escape, I highly recommend **The Maldives**. Staying in an overwater villa on a private island provides absolute privacy, private pools, and direct access to crystal-clear lagoons. Another premium option is **Kyoto, Japan**, during the spring cherry blossoms. Walk through glowing bamboo forests and stay at a traditional luxury Ryokan with hot springs (Onsen) for a serene cultural retreat."
  },
  {
    keywords: ["japan", "tokyo", "kyoto"],
    response: "🌸 **Japan Ultimate Travel Tips** 🌸\n\n1. **Best Time to Visit:** Spring (late March to early April) for cherry blossoms, or Autumn (November) for red maple foliage.\n2. **Transit:** Purchase a JR Pass or local IC Card (Suica/Pasmo) for seamless train and subway travel.\n3. **Etiquette:** Walk on the left side of escalators. Do not tip in restaurants, as service charges are built-in."
  },
  {
    keywords: ["europe", "budget", "cheap"],
    response: "🇪🇺 **Affordable European Destinations** 🇪🇺\n\nIf you want to experience European culture on a budget, consider exploring **Eastern & Southern Europe**:\n- **Budapest, Hungary:** Stately architectures, famous thermal baths, and cheap dining options.\n- **Prague, Czech Republic:** Beautiful fairy-tale streets, inexpensive beer, and historic castles.\n- **Portugal (Lisbon/Porto):** Rich history, excellent beaches, and significantly cheaper than France or Switzerland."
  },
  {
    keywords: ["visa", "passport"],
    response: "🛂 **Visa & Travel Document Advice** 🛂\n\nAlways ensure your passport has at least **6 months validity** remaining from your planned departure date. Depending on your nationality:\n- **Schengen Area (Europe):** Allows 90 days visa-free for many passport holders, while others need a pre-approved Schengen Visa.\n- **Japan:** Has eVisa options for several countries.\n- Always check the official consulate/embassy portal of your destination country 4-6 weeks prior to travel."
  },
  {
    keywords: ["hidden gem", "off the beaten path"],
    response: "💎 **Hidden Gems for Conscious Travelers** 💎\n\n- **Lauterbrunnen Valley, Switzerland:** Often bypassed for larger hubs, this valley features 72 roaring waterfalls.\n- **Shirakawa-go, Japan:** A beautiful mountain village famous for its traditional gassho-zukuri farmhouses, especially gorgeous covered in winter snow.\n- **Procida Island, Italy:** A tiny colorful fishing village in the Bay of Naples, much quieter and cheaper than neighboring Capri."
  },
  {
    keywords: ["food", "restaurants", "eat"],
    response: "🍽 **VoyageAI Foodie Guide** 🍽\n\n- **Japan:** Try *Kaiseki* (traditional multi-course dinner) in Kyoto, and *Tonkotsu Ramen* in Tokyo.\n- **Italy:** Order *Pasta Carbonara* in Rome, *Bistecca alla Fiorentina* in Florence, and fresh *limoncello* along the Amalfi Coast.\n- Always check local food review blogs and choose dining venues with long lines of locals rather than tourists."
  },
  {
    keywords: ["safety", "scam", "insurance"],
    response: "🛡 **Travel Safety & Protection Tips** 🛡\n\n1. **Travel Insurance:** Never travel without premium medical travel insurance.\n2. **Common Scams:** Beware of the 'free bracelet' scam in Rome or the 'closed temple' scam in Bangkok.\n3. **Valuables:** Use a cross-body bag with zippers and keep emergency cash tucked away in separate pockets."
  }
];

// Helper to match chats
function getAIChatResponse(message) {
  const cleanMsg = message.toLowerCase();
  for (const item of mockChatReplies) {
    if (item.keywords.some(kw => cleanMsg.includes(kw))) {
      return item.response;
    }
  }
  return "🌍 *That sounds like an amazing travel idea!* I can help you plan that trip. Try asking for specific tips like **'best places in Japan'**, **'romantic honeymoon recommendations'**, **'cheapest Europe trip'**, or **'travel safety tips'**.";
}

// Export modules to window global for simple script loading
window.mockDestinations = mockDestinations;
window.mockItineraries = mockItineraries;
window.mockPackingChecklists = mockPackingChecklists;
window.mockExchangeRates = mockExchangeRates;
window.mockWeather = mockWeather;
window.getAIChatResponse = getAIChatResponse;
