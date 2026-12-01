const destinationGuides = {
  "munnar": {
    "overview": "Tea estates and cool hill scenery. Base yourself near Munnar town for a first visit.",
    "first": "Start at the Tea Museum and tea gardens, then pair Mattupetty Dam with Echo Point.",
    "food": [
      "Kerala appam with stew",
      "Puttu and kadala curry",
      "Cardamom tea"
    ],
    "culture": [
      "Tea-growing heritage",
      "Estate and market life"
    ],
    "activities": [
      "Tea museum visit",
      "Lakeside stop at Mattupetty",
      "Guided plantation walk"
    ]
  },
  "wayanad": {
    "overview": "A spread-out district of forests, hill roads and lakes. Group nearby stops together.",
    "first": "Pair Lakkidi with Pookode Lake, and give Edakkal Caves a separate outing.",
    "food": [
      "Kerala meals on banana leaf",
      "Pathiri with curry",
      "Malabar biryani"
    ],
    "culture": [
      "Malabar food traditions",
      "Craft and farming communities"
    ],
    "activities": [
      "Edakkal Caves visit",
      "Banasura Sagar Dam outing",
      "Lakeside walk"
    ]
  },
  "varkala": {
    "overview": "A coastal base built around the cliff and beach. A first day can be done at a relaxed pace.",
    "first": "Walk the cliff in the morning, explore the beach, then finish at a cliff café.",
    "food": [
      "Kerala fish curry",
      "Appam with stew",
      "Fresh coconut water"
    ],
    "culture": [
      "Cliff café culture",
      "Janardanaswamy temple traditions"
    ],
    "activities": [
      "Clifftop walk",
      "Papanasam Beach visit",
      "Sunset by the cliffs"
    ]
  },
  "alappuzha": {
    "overview": "Canals, village life and a beach make this a good first stop for the Kerala backwaters.",
    "first": "Begin with a canal trip, then spend the evening at Alappuzha Beach.",
    "food": [
      "Karimeen pollichathu",
      "Appam with fish curry",
      "Kerala sadya"
    ],
    "culture": [
      "Backwater village life",
      "Coir-making heritage"
    ],
    "activities": [
      "Canal cruise",
      "Village walk",
      "Beach sunset"
    ]
  },
  "coorg": {
    "overview": "Coffee country around Madikeri. Allow time for winding roads between sights.",
    "first": "Start at Raja’s Seat and Madikeri, then visit a coffee estate or Abbey Falls.",
    "food": [
      "Akki rotti",
      "Kadambuttu rice dumplings",
      "Pandi curry, a pork dish"
    ],
    "culture": [
      "Kodava culinary traditions",
      "Coffee estate life"
    ],
    "activities": [
      "Coffee estate tour",
      "Abbey Falls walk",
      "Raja’s Seat viewpoint"
    ]
  },
  "gokarna": {
    "overview": "A temple town beside a string of beaches. Choose one or two beaches for your first day.",
    "first": "Explore town first, then visit Om Beach or Kudle Beach.",
    "food": [
      "Coastal fish thali",
      "Neer dosa",
      "Coconut-based vegetable curries"
    ],
    "culture": [
      "Temple-town customs",
      "Coastal Karnataka food traditions"
    ],
    "activities": [
      "Om Beach walk",
      "Kudle sunset",
      "Town market stroll"
    ]
  },
  "delhi": {
    "overview": "Old Delhi lanes and monumental New Delhi offer different sides of the city.",
    "first": "Pair Red Fort with Old Delhi food lanes, then give Qutub Minar a separate outing.",
    "food": [
      "Chole bhature",
      "Parathas",
      "Kebabs"
    ],
    "culture": [
      "Mughal architecture",
      "Old Delhi bazaars"
    ],
    "activities": [
      "Old Delhi heritage walk",
      "Humayun’s Tomb visit",
      "India Gate evening walk"
    ]
  },
  "dubai": {
    "overview": "A city split between the historic Creek area and newer districts of towers and malls.",
    "first": "Visit Al Fahidi and Dubai Creek before heading to the Burj Khalifa area.",
    "food": [
      "Machboos rice",
      "Luqaimat sweet dumplings",
      "Shawarma"
    ],
    "culture": [
      "Creek trading heritage",
      "Emirati hospitality"
    ],
    "activities": [
      "Creek abra ride",
      "Burj Khalifa observation deck",
      "Dubai Marina walk"
    ]
  },
  "singapore": {
    "overview": "A compact city with distinct neighbourhoods, gardens and hawker centres.",
    "first": "Combine Chinatown and a hawker lunch with a Marina Bay evening.",
    "food": [
      "Hainanese chicken rice",
      "Laksa",
      "Kaya toast"
    ],
    "culture": [
      "Hawker-centre food culture",
      "Multicultural neighbourhoods"
    ],
    "activities": [
      "Gardens by the Bay",
      "Marina Bay walk",
      "Chinatown food outing"
    ]
  },
  "tokyo": {
    "overview": "Tokyo is best explored one neighbourhood at a time. Asakusa has temple streets, while Shibuya is a busy shopping and nightlife area.",
    "first": "Start at Sensō-ji in Asakusa, stop for ramen or sushi, then head to Shibuya Crossing in the evening.",
    "food": [
      "Edomae-style sushi",
      "Shoyu ramen with soy-based broth",
      "Tempura seafood or vegetables",
      "Soba buckwheat noodles"
    ],
    "culture": [
      "Temple and shrine visits",
      "Convenience-store and department-store food halls",
      "Izakaya small-plate dining"
    ],
    "activities": [
      "Sensō-ji and Nakamise walk",
      "Shibuya Crossing at dusk",
      "Tokyo Tower viewpoint",
      "Tsukiji Outer Market food browse"
    ]
  },
  "paris": {
    "overview": "Start with the Seine and a few landmarks, then use each neighbourhood as a separate outing.",
    "first": "Pair the Eiffel Tower with a Seine walk, and keep the Louvre for another block of time.",
    "food": [
      "Butter croissant",
      "Buckwheat galette",
      "French onion soup"
    ],
    "culture": [
      "Café terraces",
      "Art and museum culture"
    ],
    "activities": [
      "Seine walk",
      "Louvre visit",
      "Montmartre neighbourhood stroll"
    ]
  },
  "london": {
    "overview": "The Thames helps orient a first-time visitor. Westminster is an easy starting district.",
    "first": "See Westminster, walk the South Bank, then pick one museum or market.",
    "food": [
      "Fish and chips",
      "Sunday roast",
      "Afternoon tea"
    ],
    "culture": [
      "Pub culture",
      "Museums and theatre"
    ],
    "activities": [
      "Westminster riverside walk",
      "British Museum visit",
      "Tower Bridge walk"
    ]
  },
  "rome": {
    "overview": "The ancient centre and the surrounding piazzas can fill several walking days.",
    "first": "Combine the Colosseum and Roman Forum, then visit the Pantheon and nearby streets.",
    "food": [
      "Cacio e pepe",
      "Carbonara, traditionally with cured pork",
      "Supplì rice croquettes"
    ],
    "culture": [
      "Roman ruins",
      "Piazza and espresso-bar culture"
    ],
    "activities": [
      "Roman Forum walk",
      "Trevi Fountain stop",
      "Pantheon visit"
    ]
  },
  "newyork": {
    "overview": "Pick a borough and neighbourhood each day. Lower Manhattan and Midtown work well as separate outings.",
    "first": "Take the harbour outing first, then spend an evening around Brooklyn Bridge or Midtown.",
    "food": [
      "New York–style pizza",
      "Bagel with cream cheese",
      "New York cheesecake"
    ],
    "culture": [
      "Neighbourhood food cultures",
      "Broadway and live theatre"
    ],
    "activities": [
      "Liberty Island outing",
      "Brooklyn Bridge walk",
      "Central Park stroll"
    ]
  },
  "rio": {
    "overview": "The coastline and mountains shape the city. Give viewpoint outings a block of time each.",
    "first": "Choose Sugarloaf Mountain or Christ the Redeemer first, then spend the evening by the water.",
    "food": [
      "Feijoada, usually with pork",
      "Pão de queijo",
      "Açaí bowl"
    ],
    "culture": [
      "Samba and carnival traditions",
      "Beachside social life"
    ],
    "activities": [
      "Sugarloaf cable car",
      "Copacabana walk",
      "Selarón Steps visit"
    ]
  },
  "cairo": {
    "overview": "Divide your time between the Giza pyramids and central or historic Cairo.",
    "first": "Give Giza a morning, then plan a separate historic Cairo or museum outing.",
    "food": [
      "Koshari",
      "Ful medames",
      "Ta’ameya fava-bean fritters"
    ],
    "culture": [
      "Historic bazaar traditions",
      "Ancient Egyptian collections"
    ],
    "activities": [
      "Giza pyramid visit",
      "Khan el-Khalili walk",
      "Citadel visit"
    ]
  },
  "capetown": {
    "overview": "Mountain, coast and city neighbourhoods are the three main anchors for a first visit.",
    "first": "Start with Table Mountain if conditions allow, and finish near the waterfront.",
    "food": [
      "Cape Malay curry",
      "Bobotie",
      "Koeksisters"
    ],
    "culture": [
      "Cape Malay food heritage",
      "Bo-Kaap architecture"
    ],
    "activities": [
      "Table Mountain outing",
      "V&A Waterfront walk",
      "Kirstenbosch gardens"
    ]
  },
  "sydney": {
    "overview": "Start around the harbour, then plan beaches or other districts separately.",
    "first": "Walk around Circular Quay and the Opera House, then visit the Royal Botanic Garden.",
    "food": [
      "Fish and chips",
      "Meat pie",
      "Café brunch"
    ],
    "culture": [
      "Harbour and surf culture",
      "Café traditions"
    ],
    "activities": [
      "Harbour ferry ride",
      "Opera House visit",
      "Bondi coastal walk"
    ]
  },
  "lucerne": {
    "overview": "An old town and lakeside make an easy introduction to Switzerland before a mountain outing.",
    "first": "Cross Chapel Bridge and walk the lakefront, then plan Pilatus as a separate trip.",
    "food": [
      "Cheese fondue",
      "Rösti",
      "Swiss chocolate"
    ],
    "culture": [
      "Old town architecture",
      "Swiss lake and mountain transport"
    ],
    "activities": [
      "Chapel Bridge walk",
      "Lake Lucerne cruise",
      "Mount Pilatus outing"
    ]
  },
  "zermatt": {
    "overview": "A mountain village with views toward the Matterhorn. Build your itinerary around the weather.",
    "first": "Explore the village first, then reserve a clear morning for Gornergrat.",
    "food": [
      "Raclette",
      "Rösti",
      "Valais cheese"
    ],
    "culture": [
      "Alpine village architecture",
      "Mountain railway culture"
    ],
    "activities": [
      "Gornergrat railway",
      "Matterhorn viewpoint",
      "Village walk"
    ]
  },
  "interlaken": {
    "overview": "A base between Lake Thun and Lake Brienz. Use one day for lakes and one for a mountain viewpoint.",
    "first": "Start at Höhematte and Harder Kulm, then choose a lake excursion.",
    "food": [
      "Cheese fondue",
      "Rösti",
      "Birchermüesli"
    ],
    "culture": [
      "Bernese Oberland village traditions",
      "Alpine rail and lake travel"
    ],
    "activities": [
      "Harder Kulm funicular",
      "Lake Brienz outing",
      "Lake Thun shoreline"
    ]
  },
  "marrakesh": {
    "overview": "A medina of lanes and markets, with palaces and gardens dotted around the city.",
    "first": "Begin at Jemaa el-Fnaa and the souks, then use another block for Bahia Palace or Majorelle Garden.",
    "food": [
      "Chicken or vegetable tagine",
      "Couscous",
      "Mint tea"
    ],
    "culture": [
      "Souks and artisan crafts",
      "Riad courtyards"
    ],
    "activities": [
      "Medina walk",
      "Bahia Palace visit",
      "Majorelle Garden visit"
    ]
  },
  "chefchaouen": {
    "overview": "A small hill town known for blue-painted medina lanes. Walk at a relaxed pace.",
    "first": "Explore the medina and the main square, then head to the Spanish Mosque viewpoint.",
    "food": [
      "Tagine",
      "Harira soup",
      "Mint tea"
    ],
    "culture": [
      "Medina craft shops",
      "Rif mountain town life"
    ],
    "activities": [
      "Blue medina walk",
      "Kasbah visit",
      "Viewpoint walk"
    ]
  },
  "fes": {
    "overview": "The old medina is a dense network of lanes, workshops and religious buildings.",
    "first": "Start near Bab Bou Jeloud and explore a manageable section of Fes el Bali.",
    "food": [
      "Pastilla",
      "Tagine",
      "Moroccan pastries"
    ],
    "culture": [
      "Traditional craft workshops",
      "Historic madrasas"
    ],
    "activities": [
      "Fes el Bali walk",
      "Bab Bou Jeloud visit",
      "Chouara Tannery viewpoint"
    ]
  }
};
