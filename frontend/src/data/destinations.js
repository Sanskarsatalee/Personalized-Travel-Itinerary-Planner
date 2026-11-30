/**
 * Master Destination Catalogue for Personalized Travel Itinerary Planner
 * 
 * Contains 80+ curated domestic (India) and international travel destinations
 * spanning 7 core categories:
 *  1. Temples & Spiritual Places
 *  2. Hill Stations
 *  3. Beaches
 *  4. Nature & Wildlife
 *  5. Adventure & Trekking
 *  6. Heritage & Culture
 *  7. International Destinations
 * 
 * Every record includes backward-compatible aliasing (title = name, style = primary category)
 * for seamless integration with existing UI components.
 */

export const DESTINATION_CATEGORIES = [
  "Temples & Spiritual Places",
  "Hill Stations",
  "Beaches",
  "Nature & Wildlife",
  "Adventure & Trekking",
  "Heritage & Culture",
  "International Destinations"
];

export const TRAVEL_TYPES = [
  "Domestic",
  "International"
];

export const destinations = [
  // =========================================================================
  // 1. INDIAN DESTINATIONS — TEMPLES & SPIRITUAL PLACES
  // =========================================================================
  {
    id: "dest-in-kedarnath",
    name: "Kedarnath",
    title: "Kedarnath",
    country: "India",
    state: "Uttarakhand",
    city: "Kedarnath",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "Temples & Spiritual Places",
    description: "One of the twelve sacred Jyotirlingas, perched at an altitude of 3,584 metres near the Chorabari Glacier and the Mandakini River in the Garhwal Himalayas.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Kedarnath_Temple.jpg/960px-Kedarnath_Temple.jpg",
    imageCredit: "Photo: Shaq774 (Public domain)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Kedarnath_Temple.jpg",
    bestTravelSeason: "May – June & September – October",
    estimatedBudget: "₹15,000 – ₹25,000",
    priceTier: "$$",
    idealDuration: "4–6 Days",
    highlights: [
      "Kedarnath Temple",
      "Bhairavnath Mandir",
      "Mandakini River Valley",
      "Gaurikund to Kedarnath Trek"
    ]
  },
  {
    id: "dest-in-badrinath",
    name: "Badrinath",
    title: "Badrinath",
    country: "India",
    state: "Uttarakhand",
    city: "Badrinath",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Temples & Spiritual Places",
    description: "An ancient pilgrimage shrine dedicated to Lord Vishnu, cradled between the Nar and Narayana mountain ranges alongside the sacred Alaknanda River.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Badrinath_Temple%2C_Uttarakhand_%28Photo-_Vishwanath_Negi%29.jpg/960px-Badrinath_Temple%2C_Uttarakhand_%28Photo-_Vishwanath_Negi%29.jpg",
    imageCredit: "Photo: Vishwanath Negi (CC BY 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Badrinath_Temple,_Uttarakhand_(Photo-_Vishwanath_Negi).jpg",
    bestTravelSeason: "May – June & September – November",
    estimatedBudget: "₹14,000 – ₹22,000",
    priceTier: "$$",
    idealDuration: "4–5 Days",
    highlights: [
      "Badrinath Temple",
      "Tapt Kund Thermal Springs",
      "Mana Village (Last Indian Village)",
      "Vasudhara Falls"
    ]
  },
  {
    id: "dest-in-varanasi",
    name: "Varanasi (Kashi Vishwanath Temple)",
    title: "Varanasi (Kashi Vishwanath Temple)",
    country: "India",
    state: "Uttar Pradesh",
    city: "Varanasi",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "One of the world's oldest continuously inhabited cities, renowned for its timeless sacred ghats on the holy Ganges and the historic Kashi Vishwanath corridor.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Ganga_Mahal_Ghat_Varanasi_1.jpg/960px-Ganga_Mahal_Ghat_Varanasi_1.jpg",
    imageCredit: "Photo: Philip Nalangan (CC BY 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ganga_Mahal_Ghat_Varanasi_1.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹10,000 – ₹18,000",
    priceTier: "$$",
    idealDuration: "3–4 Days",
    highlights: [
      "Kashi Vishwanath Temple",
      "Dashashwamedh Ghat Evening Ganga Aarti",
      "Assi Ghat Sunrise Boat Cruise",
      "Sarnath Buddhist Pilgrimage Site"
    ]
  },
  {
    id: "dest-in-ayodhya",
    name: "Ayodhya (Ram Janmabhoomi Temple)",
    title: "Ayodhya (Ram Janmabhoomi Temple)",
    country: "India",
    state: "Uttar Pradesh",
    city: "Ayodhya",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "The revered birthplace of Lord Rama along the sacred Sarayu River, boasting magnificent Nagara-style temple architecture and rich cultural traditions.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg/960px-Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg",
    imageCredit: "Photo: Prime Minister's Office (GODL-India)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹15,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Shri Ram Janmabhoomi Mandir",
      "Hanuman Garhi Fort Temple",
      "Kanak Bhawan",
      "Ram Ki Paidi on the Sarayu River"
    ]
  },
  {
    id: "dest-in-amritsar",
    name: "Amritsar (Golden Temple)",
    title: "Amritsar (Golden Temple)",
    country: "India",
    state: "Punjab",
    city: "Amritsar",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "The spiritual heart of Sikhism, famous for the gilded Harmandir Sahib surrounded by the Amrit Sarovar sacred pool and the world's largest free community kitchen.",
    image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹16,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Harmandir Sahib (Golden Temple)",
      "Langar Community Kitchen Experience",
      "Jallianwala Bagh Memorial",
      "Attari-Wagah Border Flag Lowering Ceremony"
    ]
  },
  {
    id: "dest-in-tirupati",
    name: "Tirupati (Sri Venkateswara Temple)",
    title: "Tirupati (Sri Venkateswara Temple)",
    country: "India",
    state: "Andhra Pradesh",
    city: "Tirupati",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "Situated on the picturesque Venkatadri hill of the Seshachalam range, this sacred sanctuary of Lord Balaji is one of the most revered and visited temples globally.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Maha_Dwaram_of_Venkateswara_temples%2C_Tirupati.jpg/960px-Maha_Dwaram_of_Venkateswara_temples%2C_Tirupati.jpg",
    imageCredit: "Photo: eclicks_by_bunny (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Maha_Dwaram_of_Venkateswara_temples,_Tirupati.jpg",
    bestTravelSeason: "September – March",
    estimatedBudget: "₹10,000 – ₹20,000",
    priceTier: "$$",
    idealDuration: "2–4 Days",
    highlights: [
      "Sri Venkateswara Swamy Temple (Tirumala)",
      "Silathoranam Natural Geological Arch",
      "Sri Padmavathi Ammavari Temple",
      "Kapila Theertham Waterfalls"
    ]
  },
  {
    id: "dest-in-somnath",
    name: "Somnath Temple",
    title: "Somnath Temple",
    country: "India",
    state: "Gujarat",
    city: "Prabhas Patan",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "The first among the twelve holy Jyotirlinga shrines of Shiva, located right on the rugged Arabian Sea coastline with majestic Chalukya architectural splendor.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Shree_Somnath_Temple.jpg/960px-Shree_Somnath_Temple.jpg",
    imageCredit: "Photo: Prime Minister's Office (GODL-India)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Shree_Somnath_Temple.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹9,000 – ₹17,000",
    priceTier: "$$",
    idealDuration: "2–3 Days",
    highlights: [
      "Somnath Jyotirlinga Temple",
      "Evening Light & Sound Show",
      "Somnath Sea Beach & Promenade",
      "Bhalka Tirth Holy Site"
    ]
  },
  {
    id: "dest-in-rameswaram",
    name: "Rameswaram (Ramanathaswamy Temple)",
    title: "Rameswaram (Ramanathaswamy Temple)",
    country: "India",
    state: "Tamil Nadu",
    city: "Rameswaram",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "An island town revered as part of the Char Dham pilgrimage, famous for its grand Dravidian temple corridor with over 1,200 intricately sculpted pillars.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – April",
    estimatedBudget: "₹10,000 – ₹19,000",
    priceTier: "$$",
    idealDuration: "2–4 Days",
    highlights: [
      "Ramanathaswamy Temple Pillared Corridors",
      "22 Holy Theerthams (Sacred Wells)",
      "Pamban Railway Sea Bridge Vistas",
      "Dhanushkodi Ghost Town & Ram Setu Point"
    ]
  },
  {
    id: "dest-in-thanjavur",
    name: "Thanjavur (Brihadeeswara Temple)",
    title: "Thanjavur (Brihadeeswara Temple)",
    country: "India",
    state: "Tamil Nadu",
    city: "Thanjavur",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Heritage & Culture",
    description: "The royal Chola dynasty capital, celebrated for the 1,000-year-old UNESCO World Heritage Brihadeeswara Temple, crafted entirely from colossal granite blocks.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Thanjavur_Brihadeeswara_Temple_%28Periya_Kovil%29.jpg/960px-Thanjavur_Brihadeeswara_Temple_%28Periya_Kovil%29.jpg",
    imageCredit: "Photo: Ash Kadakkod (CC0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Thanjavur_Brihadeeswara_Temple_(Periya_Kovil).jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹16,000",
    priceTier: "$$",
    idealDuration: "2–3 Days",
    highlights: [
      "Brihadeeswara Great Living Chola Temple",
      "Monolithic Nandi Sculpture",
      "Thanjavur Maratha Palace Complex",
      "Saraswathi Mahal Ancient Manuscript Library"
    ]
  },
  {
    id: "dest-in-puri",
    name: "Puri (Jagannath Temple & Beach)",
    title: "Puri (Jagannath Temple & Beach)",
    country: "India",
    state: "Odisha",
    city: "Puri",
    region: "East India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "A legendary coastal Char Dham pilgrimage centre renowned for the 12th-century Jagannath Temple, the annual Ratha Yatra chariot festival, and Golden Beach.",
    image: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹9,000 – ₹17,000",
    priceTier: "$$",
    idealDuration: "3–4 Days",
    highlights: [
      "Shree Jagannath Temple",
      "Puri Golden Beach (Blue Flag certified)",
      "Konark Sun Temple (nearby UNESCO site)",
      "Chilika Lake Irrawaddy Dolphin Sanctuary"
    ]
  },
  {
    id: "dest-in-vaishno-devi",
    name: "Vaishno Devi (Katra)",
    title: "Vaishno Devi (Katra)",
    country: "India",
    state: "Jammu and Kashmir",
    city: "Katra",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Hill Stations",
      "Adventure & Trekking"
    ],
    style: "Temples & Spiritual Places",
    description: "Nestled in the Trikuta Mountains at 5,200 feet, this holy cavern shrine of Goddess Mahalakshmi, Mahakali, and Mahasaraswati draws millions of spiritual trekkers.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Vaishno_Devi_temple_complex_at_night.jpg/960px-Vaishno_Devi_temple_complex_at_night.jpg",
    imageCredit: "Photo: Ad47n (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Vaishno_Devi_temple_complex_at_night.jpg",
    bestTravelSeason: "March – November",
    estimatedBudget: "₹10,000 – ₹18,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Mata Vaishno Devi Holy Cave Shrine",
      "13-km Scenic Trek from Katra Base",
      "Bhairavnath Ropeway & Temple",
      "Ardhkuwari Holy Cave"
    ]
  },
  {
    id: "dest-in-madurai",
    name: "Madurai (Meenakshi Amman Temple)",
    title: "Madurai (Meenakshi Amman Temple)",
    country: "India",
    state: "Tamil Nadu",
    city: "Madurai",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "The cultural soul of Tamil Nadu, centered around the sprawling Meenakshi-Sundareswarar temple complex with 14 towering multi-tiered gopurams encrusted with colorful sculptures.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Madurai_Meenakshi_Amman_Temple_Gopuram.jpg/960px-Madurai_Meenakshi_Amman_Temple_Gopuram.jpg",
    imageCredit: "Photo: user:deadrat (CC BY-SA 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Madurai_Meenakshi_Amman_Temple_Gopuram.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹16,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Meenakshi Amman Temple & Gopurams",
      "Hall of Thousand Pillars",
      "Thirumalai Nayakkar Mahal",
      "Madurai Street Food & Jigarthanda Trail"
    ]
  },
  {
    id: "dest-in-padmanabhaswamy",
    name: "Thiruvananthapuram (Sree Padmanabhaswamy Temple)",
    title: "Thiruvananthapuram (Sree Padmanabhaswamy Temple)",
    country: "India",
    state: "Kerala",
    city: "Thiruvananthapuram",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Temples & Spiritual Places",
    description: "An architectural marvel blending Chera and Dravidian styles, holding the reclining posture of Lord Anantha Padmanabha upon the thousand-hooded serpent Adishesha.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Sree_Padmanabhaswamy_temple_Thiruvananthapuram%2C.jpg/960px-Sree_Padmanabhaswamy_temple_Thiruvananthapuram%2C.jpg",
    imageCredit: "Photo: Alaisson bennny (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sree_Padmanabhaswamy_temple_Thiruvananthapuram,.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹10,000 – ₹19,000",
    priceTier: "$",
    idealDuration: "2–4 Days",
    highlights: [
      "Sree Padmanabhaswamy Temple",
      "Kuthira Malika (Mansion of Horses)",
      "Napier Museum and Art Gallery",
      "Kovalam Beachfront (close proximity)"
    ]
  },
  {
    id: "dest-in-khajuraho",
    name: "Khajuraho",
    title: "Khajuraho",
    country: "India",
    state: "Madhya Pradesh",
    city: "Khajuraho",
    region: "Central India",
    travelType: "Domestic",
    categories: [
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "Heritage & Culture",
    description: "A UNESCO World Heritage complex of medieval Hindu and Jain temples built by the Chandela rulers, celebrated worldwide for intricate sandstone relief carvings.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Khajuraho_Dulhadeo_2010.jpg/960px-Khajuraho_Dulhadeo_2010.jpg",
    imageCredit: "Photo: Marcin Białek (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Khajuraho_Dulhadeo_2010.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹9,000 – ₹17,000",
    priceTier: "$$",
    idealDuration: "2–3 Days",
    highlights: [
      "Kandariya Mahadeva Temple",
      "Western Group of Temples",
      "Panna National Park Tiger Reserve Safari",
      "Raneh Falls & Ken River Canyon"
    ]
  },

  // =========================================================================
  // 2. INDIAN DESTINATIONS — HILL STATIONS & ADVENTURE
  // =========================================================================
  {
    id: "dest-in-manali",
    name: "Manali",
    title: "Manali",
    country: "India",
    state: "Himachal Pradesh",
    city: "Manali",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "Hill Stations",
    description: "A high-altitude Himalayan resort town nestled in the Beas River Valley, serving as a haven for snow lovers, mountain trekkers, and alpine adventures.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Grass_Deodar_Monsoon_Mist_Manali_Sep20_R16_04026.jpg/960px-Grass_Deodar_Monsoon_Mist_Manali_Sep20_R16_04026.jpg",
    imageCredit: "Photo: Timothy Gonsalves (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Grass_Deodar_Monsoon_Mist_Manali_Sep20_R16_04026.jpg",
    bestTravelSeason: "October – June",
    estimatedBudget: "₹14,000 – ₹24,000",
    priceTier: "$",
    idealDuration: "4–6 Days",
    highlights: [
      "Solang Valley Snow Sports & Paragliding",
      "Rohtang Pass & Atal Tunnel",
      "Old Manali Cafes & Cedar Forests",
      "Hadimba Devi Wooden Temple"
    ]
  },
  {
    id: "dest-in-shimla",
    name: "Shimla",
    title: "Shimla",
    country: "India",
    state: "Himachal Pradesh",
    city: "Shimla",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Heritage & Culture"
    ],
    style: "Hill Stations",
    description: "The former summer capital of British India, set amidst oak and rhododendron forests with colonial Neo-Gothic architecture and panoramic mountain vistas.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Longwood_%28Shimla%29.jpg/960px-Longwood_%28Shimla%29.jpg",
    imageCredit: "Photo: UnpetitproleX (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Longwood_(Shimla).jpg",
    bestTravelSeason: "March – June & December – February",
    estimatedBudget: "₹12,000 – ₹22,000",
    priceTier: "$",
    idealDuration: "3–5 Days",
    highlights: [
      "The Ridge and Historic Mall Road",
      "Kalka-Shimla UNESCO Toy Train",
      "Viceregal Lodge (Indian Institute of Advanced Study)",
      "Jakhu Temple & Hilltop Hanuman Statue"
    ]
  },
  {
    id: "dest-in-munnar",
    name: "Munnar",
    title: "Munnar",
    country: "India",
    state: "Kerala",
    city: "Munnar",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Hill Stations",
    description: "An idyllic hill resort in the Western Ghats famous for rolling emerald tea plantations, mist-covered valleys, and the endangered Nilgiri Tahr mountain goat.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Munnar_-_Tea_Plantations.jpg/960px-Munnar_-_Tea_Plantations.jpg",
    imageCredit: "Photo: Ingo Mehling (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Munnar_-_Tea_Plantations.jpg",
    bestTravelSeason: "September – March",
    estimatedBudget: "₹11,000 – ₹20,000",
    priceTier: "$",
    idealDuration: "3–5 Days",
    highlights: [
      "Eravikulam National Park & Anamudi Peak",
      "Mattupetty Dam & Echo Point",
      "Kolukkumalai High-Altitude Tea Estate",
      "Attukad & Lakkam Waterfalls"
    ]
  },
  {
    id: "dest-in-ooty",
    name: "Ooty",
    title: "Ooty",
    country: "India",
    state: "Tamil Nadu",
    city: "Udhagamandalam",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Hill Stations",
    description: "Queen of the Nilgiri Hills, renowned for picturesque tea hills, eucalyptus groves, botanical gardens, and the charming UNESCO Nilgiri Mountain Railway.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/360_Panorama_-_Aerial_view_of_Sunrise_from_Ithalar_village%2C_Ooty.jpg/960px-360_Panorama_-_Aerial_view_of_Sunrise_from_Ithalar_village%2C_Ooty.jpg",
    imageCredit: "Photo: iMahesh (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:360_Panorama_-_Aerial_view_of_Sunrise_from_Ithalar_village,_Ooty.jpg",
    bestTravelSeason: "October – June",
    estimatedBudget: "₹10,000 – ₹19,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Nilgiri Mountain Railway Toy Train",
      "Government Botanical Gardens & Rose Garden",
      "Doddabetta Peak Viewpoint",
      "Pykara Lake & Boating Waterfalls"
    ]
  },
  {
    id: "dest-in-darjeeling",
    name: "Darjeeling",
    title: "Darjeeling",
    country: "India",
    state: "West Bengal",
    city: "Darjeeling",
    region: "East India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Heritage & Culture"
    ],
    style: "Hill Stations",
    description: "A Himalayan jewel nestled amidst lush world-famous tea gardens, offering breathtaking sunrise views of Mount Kanchenjunga, the world's third highest peak.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "March – May & October – December",
    estimatedBudget: "₹12,000 – ₹21,000",
    priceTier: "$$",
    idealDuration: "3–5 Days",
    highlights: [
      "Tiger Hill Kanchenjunga Sunrise",
      "Darjeeling Himalayan Railway (UNESCO Toy Train)",
      "Happy Valley Tea Estate Tour",
      "Ghoom Monastery & Peace Pagoda"
    ]
  },
  {
    id: "dest-in-mahabaleshwar",
    name: "Mahabaleshwar",
    title: "Mahabaleshwar",
    country: "India",
    state: "Maharashtra",
    city: "Mahabaleshwar",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Hill Stations",
    description: "A plateau hill resort in the Western Ghats celebrated for lush strawberry farms, evergreen canopy, scenic cliff viewpoints, and Venna Lake boating.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mahabaleshwar_-_Panchghani_%285769484311%29.jpg/960px-Mahabaleshwar_-_Panchghani_%285769484311%29.jpg",
    imageCredit: "Photo: B Balaji (CC BY-SA 2.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mahabaleshwar_-_Panchghani_(5769484311).jpg",
    bestTravelSeason: "October – May",
    estimatedBudget: "₹8,000 – ₹16,000",
    priceTier: "$$",
    idealDuration: "2–4 Days",
    highlights: [
      "Arthur's Seat & Wilson Point (Sunrise)",
      "Venna Lake Boating",
      "Mapro Garden Strawberry Tasting",
      "Pratapgad Fort Historical Excursion"
    ]
  },
  {
    id: "dest-in-lonavala",
    name: "Lonavala",
    title: "Lonavala",
    country: "India",
    state: "Maharashtra",
    city: "Lonavala",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Hill Stations",
    description: "A popular Sahyadri hill retreat between Mumbai and Pune, renowned for monsoon waterfalls, misty valleys, rock-cut Buddhist caves, and sweet chikki confectionery.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Lonavala_Hill_Station_Shooting_Range.jpg/960px-Lonavala_Hill_Station_Shooting_Range.jpg",
    imageCredit: "Photo: Raavimohantydelhi (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Lonavala_Hill_Station_Shooting_Range.jpg",
    bestTravelSeason: "June – September (Monsoon) & October – March",
    estimatedBudget: "₹7,000 – ₹14,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Tiger's Leap & Lion's Point",
      "Karla & Bhaja Ancient Buddhist Caves",
      "Bhushi Dam & Waterfall Rapids",
      "Lohagad Fort Trek"
    ]
  },
  {
    id: "dest-in-coorg",
    name: "Coorg (Kodagu)",
    title: "Coorg (Kodagu)",
    country: "India",
    state: "Karnataka",
    city: "Madikeri",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Hill Stations",
    description: "Often heralded as the 'Scotland of India', Coorg is blessed with sprawling coffee estates, aromatic spice plantations, rolling hills, and Kodava culture.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg/960px-Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg",
    imageCredit: "Photo: Timothy Gonsalves (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹11,000 – ₹20,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Abbey & Iruppu Waterfalls",
      "Raja's Seat Sunset Viewpoint",
      "Dubare Elephant Camp & River Rafting",
      "Namdroling Golden Temple Tibetan Monastery"
    ]
  },
  {
    id: "dest-in-mount-abu",
    name: "Mount Abu",
    title: "Mount Abu",
    country: "India",
    state: "Rajasthan",
    city: "Mount Abu",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Temples & Spiritual Places"
    ],
    style: "Hill Stations",
    description: "The sole hill station in Rajasthan, perched in the Aravalli Range and celebrated for the breathtaking marble filigree of the Dilwara Jain Temples.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Nakki_Lake_Mount_Abu_%2844994%29.jpg/960px-Nakki_Lake_Mount_Abu_%2844994%29.jpg",
    imageCredit: "Photo: Hellohappy (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Nakki_Lake_Mount_Abu_(44994).jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹9,000 – ₹17,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Dilwara Marble Jain Temples",
      "Nakki Lake Boating & Toad Rock",
      "Guru Shikhar (Highest Peak in Aravallis)",
      "Sunset Point Vista"
    ]
  },
  {
    id: "dest-in-mussoorie",
    name: "Mussoorie",
    title: "Mussoorie",
    country: "India",
    state: "Uttarakhand",
    city: "Mussoorie",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife"
    ],
    style: "Hill Stations",
    description: "Known as the 'Queen of the Hills', Mussoorie overlooks the Doon Valley and Shivalik ranges, with colonial charm, cascading falls, and brisk mountain air.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Mussoorie_Hill_Station.jpg/960px-Mussoorie_Hill_Station.jpg",
    imageCredit: "Photo: आर्या जोशी (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mussoorie_Hill_Station.jpg",
    bestTravelSeason: "March – June & September – November",
    estimatedBudget: "₹10,000 – ₹19,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Kempty Falls Cascades",
      "Gun Hill Cable Car Ride",
      "Camel's Back Road Nature Walk",
      "Lal Tibba Scenic Viewpoint"
    ]
  },
  {
    id: "dest-in-ladakh",
    name: "Ladakh",
    title: "Ladakh",
    country: "India",
    state: "Ladakh",
    city: "Leh",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "Adventure & Trekking",
    description: "A high-altitude desert wonderland defined by dramatic moonscapes, snow-capped Trans-Himalayan passes, crystal azure lakes, and centuries-old Buddhist gompas.",
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "May – September",
    estimatedBudget: "₹25,000 – ₹45,000",
    priceTier: "$$$",
    idealDuration: "6–9 Days",
    highlights: [
      "Pangong Tso & Tso Moriri High-Altitude Lakes",
      "Nubra Valley Double-Humped Bactrian Camels",
      "Khardung La (One of the World's Highest Motor Roads)",
      "Thiksey & Hemis Monasteries"
    ]
  },
  {
    id: "dest-in-gangtok",
    name: "Gangtok",
    title: "Gangtok",
    country: "India",
    state: "Sikkim",
    city: "Gangtok",
    region: "Northeast India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Nature & Wildlife",
      "Heritage & Culture"
    ],
    style: "Hill Stations",
    description: "The clean, scenic capital of Sikkim perched on cloud-kissed Himalayan ridges, offering pristine views of Mount Kanchenjunga and colorful Buddhist monasteries.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/View_of_Gangtok_City_from_Crown_Prince_Tenzing_Kunzang_Namgyal_Walkway.jpg/960px-View_of_Gangtok_City_from_Crown_Prince_Tenzing_Kunzang_Namgyal_Walkway.jpg",
    imageCredit: "Photo: Subhrajyoti07 (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:View_of_Gangtok_City_from_Crown_Prince_Tenzing_Kunzang_Namgyal_Walkway.jpg",
    bestTravelSeason: "March – May & October – December",
    estimatedBudget: "₹14,000 – ₹24,000",
    priceTier: "$",
    idealDuration: "4–6 Days",
    highlights: [
      "Tsomgo (Changu) Lake & Nathu La Pass",
      "Rumtek Monastery",
      "MG Marg Pedestrian Street",
      "Ban Jhakri Waterfalls & Energy Park"
    ]
  },
  {
    id: "dest-in-tawang",
    name: "Tawang",
    title: "Tawang",
    country: "India",
    state: "Arunachal Pradesh",
    city: "Tawang",
    region: "Northeast India",
    travelType: "Domestic",
    categories: [
      "Hill Stations",
      "Temples & Spiritual Places",
      "Adventure & Trekking"
    ],
    style: "Adventure & Trekking",
    description: "A mystical border haven situated at 3,048m, housing India's largest Buddhist monastery, frozen alpine lakes, and dramatic snow-bound mountain passes.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Buddhist_Statue_inside_Tawang_Monastery%2C_Arunachal_Pradesh%2C_India.jpg/960px-Buddhist_Statue_inside_Tawang_Monastery%2C_Arunachal_Pradesh%2C_India.jpg",
    imageCredit: "Photo: Rohit Sharma (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Buddhist_Statue_inside_Tawang_Monastery,_Arunachal_Pradesh,_India.jpg",
    bestTravelSeason: "March – June & September – October",
    estimatedBudget: "₹18,000 – ₹30,000",
    priceTier: "$$",
    idealDuration: "5–7 Days",
    highlights: [
      "400-Year-Old Tawang Monastery",
      "Sela Pass & Sela Lake at 13,700 ft",
      "Madhuri (Sangetsar) Lake",
      "Nuranang (Bong Bong) Waterfalls"
    ]
  },

  // =========================================================================
  // 3. INDIAN DESTINATIONS — BEACHES & COASTAL RETREATS
  // =========================================================================
  {
    id: "dest-in-goa",
    name: "Goa",
    title: "Goa",
    country: "India",
    state: "Goa",
    city: "Panaji",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Nature & Wildlife",
      "Heritage & Culture"
    ],
    style: "Beaches",
    description: "India's premier coastal haven, combining golden sandy shores, lively beach shacks, water sports, and UNESCO-listed Portuguese colonial churches.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "November – February",
    estimatedBudget: "₹12,000 – ₹25,000",
    priceTier: "$$",
    idealDuration: "4–6 Days",
    highlights: [
      "Palolem, Baga, & Anjuna Beaches",
      "Basilica of Bom Jesus (UNESCO site)",
      "Dudhsagar Jungle Waterfalls",
      "Fontainhas Latin Quarter Heritage Walk"
    ]
  },
  {
    id: "dest-in-gokarna",
    name: "Gokarna",
    title: "Gokarna",
    country: "India",
    state: "Karnataka",
    city: "Gokarna",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Temples & Spiritual Places",
      "Adventure & Trekking"
    ],
    style: "Beaches",
    description: "A tranquil pilgrimage and beach destination on the Arabian Sea, famous for cliff-trail beach trekking connecting Om Beach, Kudle Beach, and Half Moon Beach.",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹9,000 – ₹16,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Om Beach & Sunset Point",
      "Kudle Beach & Beach Shacks",
      "5-Beach Coastal Cliff Trek",
      "Mahabaleshwar Temple (Atmalinga Shrine)"
    ]
  },
  {
    id: "dest-in-varkala",
    name: "Varkala",
    title: "Varkala",
    country: "India",
    state: "Kerala",
    city: "Varkala",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "Beaches",
    description: "Famous for its stunning red laterite cliffs adjoining the Arabian Sea, natural mineral water springs, Bohemian cafes, and the ancient Janardhana Swamy Temple.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Varkala_Cliff_Beach_%28Kerala%2C_India%29.jpg/960px-Varkala_Cliff_Beach_%28Kerala%2C_India%29.jpg",
    imageCredit: "Photo: Pkukreti7 (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Varkala_Cliff_Beach_(Kerala,_India).jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹10,000 – ₹18,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Varkala North Cliff Promenade",
      "Papanasam Beach & Sacred Waters",
      "Kappil Beach & Coastal Backwaters",
      "Anjengo Fort & Historic Lighthouse"
    ]
  },
  {
    id: "dest-in-kovalam",
    name: "Kovalam",
    title: "Kovalam",
    country: "India",
    state: "Kerala",
    city: "Kovalam",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "Beaches",
    description: "An internationally famous coastal town featuring three crescent-shaped beaches sheltered by rocky headlands, known for Ayurvedic rejuvenation and surfing.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Kovalam_beach_trivandrum_kerala.jpg/960px-Kovalam_beach_trivandrum_kerala.jpg",
    imageCredit: "Photo: Georgeumartin (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Kovalam_beach_trivandrum_kerala.jpg",
    bestTravelSeason: "September – March",
    estimatedBudget: "₹10,000 – ₹19,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Lighthouse Beach & Vizhinjam Lighthouse",
      "Hawa Beach & Samudra Beach",
      "Ayurvedic Wellness & Massage Treatments",
      "Vizhinjam Marine Aquarium & Rock-Cut Cave"
    ]
  },
  {
    id: "dest-in-radhanagar",
    name: "Radhanagar Beach (Havelock Island)",
    title: "Radhanagar Beach (Havelock Island)",
    country: "India",
    state: "Andaman and Nicobar Islands",
    city: "Havelock Island (Swaraj Dweep)",
    region: "Islands",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "Beaches",
    description: "Crowned among Asia's best beaches by Time magazine, Radhanagar offers powder-white sands, turquoise waters, and lush tropical rainforest borders.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Havelock_Island%2C_Radhanagar_Beach_before_sunset%2C_Andaman_Islands.jpg/960px-Havelock_Island%2C_Radhanagar_Beach_before_sunset%2C_Andaman_Islands.jpg",
    imageCredit: "Photo: Vyacheslav Argenberg (CC BY 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Havelock_Island,_Radhanagar_Beach_before_sunset,_Andaman_Islands.jpg",
    bestTravelSeason: "October – May",
    estimatedBudget: "₹22,000 – ₹38,000",
    priceTier: "$$",
    idealDuration: "4–6 Days",
    highlights: [
      "Radhanagar Beach Golden Sunset",
      "Elephant Beach Snorkeling & Sea Walking",
      "Kalapathar Turquoise Coast",
      "Scuba Diving at Coral Reefs"
    ]
  },
  {
    id: "dest-in-tarkarli",
    name: "Tarkarli",
    title: "Tarkarli",
    country: "India",
    state: "Maharashtra",
    city: "Malvan",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Adventure & Trekking"
    ],
    style: "Beaches",
    description: "A pristine Konkan seaside escape known for crystal-clear sea waters, thrilling scuba diving and snorkeling adventures, and authentic Malvani seafood.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Tarkarli_Backwaters.jpg/960px-Tarkarli_Backwaters.jpg",
    imageCredit: "Photo: Uttpal Krushna (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Tarkarli_Backwaters.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹16,000",
    priceTier: "$",
    idealDuration: "2–4 Days",
    highlights: [
      "Sindhudurg Island Sea Fort",
      "Tarkarli Scuba Diving & Snorkeling",
      "Karli Backwater River Cruise",
      "Tsunami Island Water Sports"
    ]
  },
  {
    id: "dest-in-alibaug",
    name: "Alibaug",
    title: "Alibaug",
    country: "India",
    state: "Maharashtra",
    city: "Alibaug",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Beaches",
      "Heritage & Culture"
    ],
    style: "Beaches",
    description: "A coastal weekend getaway on the Konkan coast easily accessible by ferry from Mumbai, featuring scenic sandy shores and historical sea fortresses.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Alibaug_Beach.jpg/960px-Alibaug_Beach.jpg",
    imageCredit: "Photo: Rishi Darak (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Alibaug_Beach.jpg",
    bestTravelSeason: "November – March",
    estimatedBudget: "₹7,000 – ₹14,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Kolaba Sea Fort (Walkable during low tide)",
      "Varsoli & Nagaon Beaches",
      "Kashid White Sand Beach",
      "Murud-Janjira Impregnable Sea Fort Excursion"
    ]
  },

  // =========================================================================
  // 4. INDIAN DESTINATIONS — NATURE, WILDLIFE & CULTURE
  // =========================================================================
  {
    id: "dest-in-kashmir",
    name: "Kashmir Valley",
    title: "Kashmir Valley",
    country: "India",
    state: "Jammu and Kashmir",
    city: "Srinagar",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Hill Stations"
    ],
    style: "Nature & Wildlife",
    description: "Renowned as 'Paradise on Earth', the Kashmir Valley enchants travelers with Dal Lake houseboats, Mughal gardens, pine-clad valleys, and snow slopes.",
    image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "March – August (Spring/Summer) & December – February (Snow)",
    estimatedBudget: "₹18,000 – ₹32,000",
    priceTier: "$$$",
    idealDuration: "5–7 Days",
    highlights: [
      "Dal Lake Shikara Ride & Houseboat Stay",
      "Gulmarg Gondola & Alpine Meadows",
      "Pahalgam Betaab Valley & Aru Valley",
      "Shalimar & Nishat Mughal Terraced Gardens"
    ]
  },
  {
    id: "dest-in-spiti",
    name: "Spiti Valley",
    title: "Spiti Valley",
    country: "India",
    state: "Himachal Pradesh",
    city: "Kaza",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Adventure & Trekking",
      "Hill Stations"
    ],
    style: "Adventure & Trekking",
    description: "A cold desert mountain valley set high in the Himalayas, known for millennium-old Tibetan monasteries, fossil villages, and rugged high-altitude trails.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Kee_monastery_Spiti_Valley_%28edited%29.jpg/960px-Kee_monastery_Spiti_Valley_%28edited%29.jpg",
    imageCredit: "Photo: Kulbhushan Singh Suryawanshi; edited by Aristeas (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Kee_monastery_Spiti_Valley_(edited).jpg",
    bestTravelSeason: "June – September",
    estimatedBudget: "₹20,000 – ₹35,000",
    priceTier: "$",
    idealDuration: "6–9 Days",
    highlights: [
      "Key Gompa & Dhankar Monastery",
      "Chandratal (Moon Lake) Camping",
      "Hikkim (World's Highest Post Office)",
      "Kunzum Pass Mountain Crossing"
    ]
  },
  {
    id: "dest-in-meghalaya",
    name: "Meghalaya (Cherrapunji & Mawlynnong)",
    title: "Meghalaya (Cherrapunji & Mawlynnong)",
    country: "India",
    state: "Meghalaya",
    city: "Shillong",
    region: "Northeast India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "Nature & Wildlife",
    description: "The 'Abode of Clouds', famous for incredible bio-engineered living root bridges, the crystal-clear Umngot river in Dawki, and plunging monsoon waterfalls.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Under_Single_Decker_Living_Root_Bridge_%282%29.jpg/960px-Under_Single_Decker_Living_Root_Bridge_%282%29.jpg",
    imageCredit: "Photo: ANKAN (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Under_Single_Decker_Living_Root_Bridge_(2).jpg",
    bestTravelSeason: "October – April",
    estimatedBudget: "₹15,000 – ₹26,000",
    priceTier: "$",
    idealDuration: "5–7 Days",
    highlights: [
      "Nongriat Double Decker Living Root Bridge Trek",
      "Nohkalikai Falls (India's Tallest Plunge)",
      "Dawki Umngot Transparent River Boating",
      "Mawlynnong (Cleanest Village in Asia)"
    ]
  },
  {
    id: "dest-in-valley-of-flowers",
    name: "Valley of Flowers",
    title: "Valley of Flowers",
    country: "India",
    state: "Uttarakhand",
    city: "Joshimath",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "Nature & Wildlife",
    description: "A UNESCO World Heritage national park in the West Himalayas, carpeted with hundreds of species of alpine wildflowers and rare endangered wildlife.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg/960px-Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg",
    imageCredit: "Photo: Rohit Sharma; edited by UnpetitproleX (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Valley_of_flowers_national_park,_Uttarakhand,_India_03_(edit).jpg",
    bestTravelSeason: "July – September (Peak Bloom)",
    estimatedBudget: "₹14,000 – ₹24,000",
    priceTier: "$",
    idealDuration: "5–6 Days",
    highlights: [
      "Wild Alpine Flora Blossom Trail",
      "Hemkund Sahib High-Altitude Lake & Gurudwara",
      "Pushpawati River Canyon Trek",
      "Ghangaria Mountain Base Camp"
    ]
  },
  {
    id: "dest-in-wayanad",
    name: "Wayanad",
    title: "Wayanad",
    country: "India",
    state: "Kerala",
    city: "Kalpetta",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Hill Stations"
    ],
    style: "Nature & Wildlife",
    description: "A verdant upland in the Western Ghats known for spice plantations, prehistoric petroglyphs in Edakkal Caves, waterfalls, and wildlife sanctuaries.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Soochipara_Falls%2C_Wayanad_Kerala%2C_2013_%28Landscape%29.jpeg/960px-Soochipara_Falls%2C_Wayanad_Kerala%2C_2013_%28Landscape%29.jpeg",
    imageCredit: "Photo: Yjenith (CC BY-SA 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Soochipara_Falls,_Wayanad_Kerala,_2013_(Landscape).jpeg",
    bestTravelSeason: "October – May",
    estimatedBudget: "₹10,000 – ₹18,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Edakkal Caves Neolithic Rock Carvings",
      "Banasura Sagar Dam (India's Largest Earth Dam)",
      "Chembra Peak & Heart-Shaped Lake Trek",
      "Wayanad Wildlife Sanctuary Elephant Safari"
    ]
  },
  {
    id: "dest-in-kaziranga",
    name: "Kaziranga National Park",
    title: "Kaziranga National Park",
    country: "India",
    state: "Assam",
    city: "Golaghat",
    region: "Northeast India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife"
    ],
    style: "Nature & Wildlife",
    description: "A prestigious UNESCO World Heritage wilderness on the Brahmaputra floodplains, sheltering two-thirds of the world's great one-horned rhinoceroses.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Indian_rhinoceros_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_06.jpg/960px-Indian_rhinoceros_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_06.jpg",
    imageCredit: "Photo: Tisha Mukherjee (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Indian_rhinoceros_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_06.jpg",
    bestTravelSeason: "November – April",
    estimatedBudget: "₹12,000 – ₹22,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "One-Horned Rhinoceros Jeep Safari",
      "Elephant Grasslands Safari",
      "Brahmaputra River Dolphin Spotting",
      "Kaziranga National Orchid and Biodiversity Park"
    ]
  },
  {
    id: "dest-in-jim-corbett",
    name: "Jim Corbett National Park",
    title: "Jim Corbett National Park",
    country: "India",
    state: "Uttarakhand",
    city: "Ramnagar",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "Nature & Wildlife",
    description: "India's oldest national park and cradle of Project Tiger, featuring dense Sal forests, rolling grasslands, and the pristine Ramganga River.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Morning_Mist_Dhikala_Corbett_Reserve_Dec2019_R16_02285.jpg/960px-Morning_Mist_Dhikala_Corbett_Reserve_Dec2019_R16_02285.jpg",
    imageCredit: "Photo: Timothy Gonsalves (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Morning_Mist_Dhikala_Corbett_Reserve_Dec2019_R16_02285.jpg",
    bestTravelSeason: "November – June",
    estimatedBudget: "₹12,000 – ₹24,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Dhikala Zone Royal Bengal Tiger Safari",
      "Bijrani & Jhirna Wildlife Drives",
      "Ramganga River Fishing & Birding",
      "Corbett Falls & Heritage Museum"
    ]
  },
  {
    id: "dest-in-rishikesh",
    name: "Rishikesh",
    title: "Rishikesh",
    country: "India",
    state: "Uttarakhand",
    city: "Rishikesh",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Nature & Wildlife",
      "Adventure & Trekking",
      "Temples & Spiritual Places"
    ],
    style: "Adventure & Trekking",
    description: "The 'Yoga Capital of the World' nestled in the Himalayan foothills along the emerald Ganges, renowned for white-water rafting, yoga ashrams, and Ganga Aarti.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Rishikesh_%28Ganges_View%29.jpg/960px-Rishikesh_%28Ganges_View%29.jpg",
    imageCredit: "Photo: Arpan Mahajan (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Rishikesh_(Ganges_View).jpg",
    bestTravelSeason: "September – May",
    estimatedBudget: "₹8,000 – ₹17,000",
    priceTier: "$",
    idealDuration: "3–5 Days",
    highlights: [
      "Ganges White-Water Rafting & Cliff Jumping",
      "Triveni Ghat Evening Ganga Aarti",
      "Ram Jhula & Lakshman Jhula Suspension Bridges",
      "The Beatles Ashram (Chaurasi Kutia)"
    ]
  },

  // =========================================================================
  // 5. INDIAN DESTINATIONS — HERITAGE & CULTURE
  // =========================================================================
  {
    id: "dest-in-jaipur",
    name: "Jaipur",
    title: "Jaipur",
    country: "India",
    state: "Rajasthan",
    city: "Jaipur",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture"
    ],
    style: "Heritage & Culture",
    description: "The famed 'Pink City' of Rajasthan, renowned for magnificent hill forts, royal palaces, astronomical observatories, and vibrant handicraft bazaars.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹10,000 – ₹20,000",
    priceTier: "$$",
    idealDuration: "3–4 Days",
    highlights: [
      "Amer Fort & Sheesh Mahal",
      "Hawa Mahal (Palace of Winds)",
      "City Palace & Jantar Mantar (UNESCO)",
      "Nahargarh Fort Sunset View"
    ]
  },
  {
    id: "dest-in-udaipur",
    name: "Udaipur",
    title: "Udaipur",
    country: "India",
    state: "Rajasthan",
    city: "Udaipur",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture"
    ],
    style: "Heritage & Culture",
    description: "The romantic 'City of Lakes', nestled around the shimmering waters of Lake Pichola with majestic Rajput palaces, lakeside havelis, and Mewar heritage.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/City_Palace_Udaipur_Rajasthan_India.JPG/960px-City_Palace_Udaipur_Rajasthan_India.JPG",
    imageCredit: "Photo: Hirumon (CC BY 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:City_Palace_Udaipur_Rajasthan_India.JPG",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹12,000 – ₹24,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Lake Pichola Sunset Boat Cruise",
      "Grand City Palace of Udaipur",
      "Jag Mandir Island Palace",
      "Saheliyon-ki-Bari Royal Gardens"
    ]
  },
  {
    id: "dest-in-agra",
    name: "Agra",
    title: "Agra",
    country: "India",
    state: "Uttar Pradesh",
    city: "Agra",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture"
    ],
    style: "Heritage & Culture",
    description: "Home to the immortal Taj Mahal, Agra sits on the banks of the Yamuna River and displays the apex of Mughal architecture, marble inlay, and imperial forts.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹15,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Taj Mahal Sunrise View (UNESCO)",
      "Agra Fort Imperial Residences",
      "Fatehpur Sikri Mughal Capital City",
      "Mehtab Bagh Moonlight Gardens"
    ]
  },
  {
    id: "dest-in-hampi",
    name: "Hampi",
    title: "Hampi",
    country: "India",
    state: "Karnataka",
    city: "Hosapete",
    region: "South India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture",
      "Temples & Spiritual Places"
    ],
    style: "Heritage & Culture",
    description: "A surreal open-air museum set among boulder-strewn hills along the Tungabhadra River, preserving the magnificent ruins of the 14th-century Vijayanagara Empire.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Hampi_-_Hemakuta_Hill%2C_Virupaksha_Temple.jpg/960px-Hampi_-_Hemakuta_Hill%2C_Virupaksha_Temple.jpg",
    imageCredit: "Photo: Ingo Mehling (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Hampi_-_Hemakuta_Hill,_Virupaksha_Temple.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹8,000 – ₹16,000",
    priceTier: "$",
    idealDuration: "3–4 Days",
    highlights: [
      "Virupaksha Temple & Hampi Bazaar",
      "Vittala Temple Stone Chariot & Musical Pillars",
      "Lotus Mahal & Elephant Stables",
      "Matanga Hill Sunrise Coracle Ride"
    ]
  },
  {
    id: "dest-in-jaisalmer",
    name: "Jaisalmer",
    title: "Jaisalmer",
    country: "India",
    state: "Rajasthan",
    city: "Jaisalmer",
    region: "North India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture",
      "Adventure & Trekking"
    ],
    style: "Heritage & Culture",
    description: "The 'Golden City' rising from the heart of the Thar Desert, distinguished by its living yellow sandstone fort, intricately carved havelis, and desert dunes.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Jaisalmer_Fort_Panorama.jpg/960px-Jaisalmer_Fort_Panorama.jpg",
    imageCredit: "Photo: Ingo Mehling (CC BY-SA 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Jaisalmer_Fort_Panorama.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹11,000 – ₹21,000",
    priceTier: "$$",
    idealDuration: "3–4 Days",
    highlights: [
      "Jaisalmer Golden Living Fort (Sonar Qila)",
      "Sam Sand Dunes Camel Safari & Desert Camping",
      "Patwon Ki Haveli Intricate Carvings",
      "Gadisar Lake Heritage Ghats"
    ]
  },
  {
    id: "dest-in-ajanta-caves",
    name: "Ajanta Caves",
    title: "Ajanta Caves",
    country: "India",
    state: "Maharashtra",
    city: "Chhatrapati Sambhaji Nagar",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture"
    ],
    style: "Heritage & Culture",
    description: "A horseshoe-shaped gorge containing 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE, celebrated for masterpieces of ancient religious mural art.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Cave_26%2C_Ajanta.jpg/960px-Cave_26%2C_Ajanta.jpg",
    imageCredit: "Photo: Dey.sandip (CC BY-SA 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Cave_26,_Ajanta.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹7,000 – ₹15,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Cave 1 & 2 Bodhisattva Wall Murals",
      "Chaitya Hall Stupas & Viharas",
      "Waghora River Gorge Panorama",
      "Viewpoint Overlooking Horseshoe Bend"
    ]
  },
  {
    id: "dest-in-ellora-caves",
    name: "Ellora Caves",
    title: "Ellora Caves",
    country: "India",
    state: "Maharashtra",
    city: "Chhatrapati Sambhaji Nagar",
    region: "West India",
    travelType: "Domestic",
    categories: [
      "Heritage & Culture",
      "Temples & Spiritual Places"
    ],
    style: "Heritage & Culture",
    description: "A monumental UNESCO complex of 34 monasteries and temples carved side by side into the Charanandri hills, featuring the jaw-dropping monolithic Kailash Temple.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Ellora_Caves%2C_India%2C_Kailasa_Temple.jpg/960px-Ellora_Caves%2C_India%2C_Kailasa_Temple.jpg",
    imageCredit: "Photo: Vyacheslav Argenberg (CC BY 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ellora_Caves,_India,_Kailasa_Temple.jpg",
    bestTravelSeason: "October – March",
    estimatedBudget: "₹7,000 – ₹15,000",
    priceTier: "$",
    idealDuration: "2–3 Days",
    highlights: [
      "Kailash Temple (Cave 16 - World's Largest Monolith)",
      "Buddhist Carpenter's Cave (Viswakarma Cave)",
      "Jain Cave 32 (Indra Sabha)",
      "Daulatabad Fort & Bibi Ka Maqbara Excursion"
    ]
  },

  // =========================================================================
  // 6. INTERNATIONAL DESTINATIONS — ASIA
  // =========================================================================
  {
    id: "dest-int-japan",
    name: "Japan (Kyoto & Tokyo)",
    title: "Japan (Kyoto & Tokyo)",
    country: "Japan",
    state: "Kanto & Kansai",
    city: "Tokyo & Kyoto",
    region: "East Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A captivating balance between hyper-futuristic neon metropolises and serene Zen gardens, historic wooden machiya townhouses, and torii-lined mountain shrines.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "March – May (Cherry Blossoms) & October – November (Autumn)",
    estimatedBudget: "₹1,80,000 – ₹2,60,000 (~$2,200 – $3,100)",
    priceTier: "$$$$",
    idealDuration: "7–10 Days",
    highlights: [
      "Fushimi Inari Taisha Vermilion Gates",
      "Kinkaku-ji (Golden Pavilion)",
      "Tokyo Shibuya Crossing & Shinjuku Skytree",
      "Arashiyama Bamboo Grove & Scenic Railway"
    ]
  },
  {
    id: "dest-int-thailand",
    name: "Thailand (Bangkok & Phuket)",
    title: "Thailand (Bangkok & Phuket)",
    country: "Thailand",
    state: "Central & Southern Thailand",
    city: "Bangkok & Phuket",
    region: "Southeast Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The 'Land of Smiles', featuring ornate gilded Buddhist temples, vibrant floating river markets, delectable street food, and emerald Andaman island waters.",
    image: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "November – April",
    estimatedBudget: "₹65,000 – ₹1,10,000 (~$800 – $1,350)",
    priceTier: "$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Bangkok Grand Palace & Wat Pho Giant Reclining Buddha",
      "Phi Phi Islands Speedboat Cruise",
      "Phang Nga Bay James Bond Island",
      "Chao Phraya River Dinner Cruise & Night Markets"
    ]
  },
  {
    id: "dest-int-bali",
    name: "Bali",
    title: "Bali",
    country: "Indonesia",
    state: "Bali Province",
    city: "Ubud & Seminyak",
    region: "Southeast Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The famed Island of the Gods, known for terraced emerald rice paddies, cliffside sea temples, volcanic sunsets, world-class surf breaks, and wellness sanctuaries.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "April – October",
    estimatedBudget: "₹70,000 – ₹1,20,000 (~$850 – $1,450)",
    priceTier: "$$",
    idealDuration: "6–9 Days",
    highlights: [
      "Ubud Tegallalang Rice Terraces & Sacred Monkey Forest",
      "Uluwatu Cliffside Temple Kecak Dance",
      "Tanah Lot Sunset Sea Temple",
      "Nusa Penida Kelingking 'T-Rex' Beach Island Tour"
    ]
  },
  {
    id: "dest-int-singapore",
    name: "Singapore",
    title: "Singapore",
    country: "Singapore",
    state: "Central Region",
    city: "Singapore",
    region: "Southeast Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A visionary city-state in a garden, pioneering futuristic green architecture, Michelin-starred hawker centers, and world-renowned waterfront entertainment.",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "Year-Round (Best: November – February)",
    estimatedBudget: "₹85,000 – ₹1,40,000 (~$1,000 – $1,700)",
    priceTier: "$$$",
    idealDuration: "4–5 Days",
    highlights: [
      "Gardens by the Bay Supertree Grove & Cloud Forest",
      "Marina Bay Sands SkyPark Observation Deck",
      "Sentosa Island & Universal Studios",
      "Changi Jewel Rain Vortex Indoor Waterfall"
    ]
  },
  {
    id: "dest-int-vietnam",
    name: "Vietnam (Ha Long Bay & Da Nang)",
    title: "Vietnam (Ha Long Bay & Da Nang)",
    country: "Vietnam",
    state: "Quang Ninh & Da Nang",
    city: "Hanoi, Da Nang & Hoi An",
    region: "Southeast Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Nature & Wildlife",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A land of breathtaking natural grandeur featuring emerald sea limestone karsts, lantern-lit UNESCO ancient river towns, and rich culinary heritage.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "October – April",
    estimatedBudget: "₹60,000 – ₹1,05,000 (~$720 – $1,250)",
    priceTier: "$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Ha Long Bay Overnight Luxury Cruise",
      "Hoi An Ancient Town Lantern Festival",
      "Ba Na Hills Golden Bridge Held by Giant Hands",
      "Hanoi Old Quarter & Street Food Exploration"
    ]
  },
  {
    id: "dest-int-south-korea",
    name: "South Korea (Seoul)",
    title: "South Korea (Seoul)",
    country: "South Korea",
    state: "Seoul Capital Area",
    city: "Seoul",
    region: "East Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A dynamic cultural powerhouse where centuries-old royal Joseon palaces stand side-by-side with K-pop trends, futuristic smart technology, and bustling night markets.",
    image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "September – November & April – June",
    estimatedBudget: "₹1,30,000 – ₹2,10,000 (~$1,550 – $2,500)",
    priceTier: "$$$",
    idealDuration: "5–7 Days",
    highlights: [
      "Gyeongbokgung Royal Palace & Hanbok Experience",
      "Bukchon Traditional Hanok Village",
      "N Seoul Tower Panoramic City Views",
      "Myeongdong Street Food & K-Beauty Hub"
    ]
  },
  {
    id: "dest-int-malaysia",
    name: "Malaysia (Kuala Lumpur & Langkawi)",
    title: "Malaysia (Kuala Lumpur & Langkawi)",
    country: "Malaysia",
    state: "Federal Territory & Kedah",
    city: "Kuala Lumpur & Langkawi",
    region: "Southeast Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "A multicultural melting pot boasting the iconic Petronas Twin Towers, ancient Batu Caves limestone shrines, and the archipelago beaches of Langkawi.",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "December – April",
    estimatedBudget: "₹65,000 – ₹1,15,000 (~$800 – $1,400)",
    priceTier: "$$",
    idealDuration: "5–7 Days",
    highlights: [
      "Petronas Twin Towers Skybridge",
      "Batu Caves 272 Rainbow Steps & Murugan Statue",
      "Langkawi SkyCab Cable Car & Curved Suspension Bridge",
      "Kilim Geoforest Mangrove & Eagle Safari"
    ]
  },
  {
    id: "dest-int-nepal",
    name: "Nepal (Kathmandu & Pokhara)",
    title: "Nepal (Kathmandu & Pokhara)",
    country: "Nepal",
    state: "Bagmati & Gandaki",
    city: "Kathmandu & Pokhara",
    region: "South Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Adventure & Trekking",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The crown of the Himalayas, blessed with world-renowned Himalayan trekking gateways, ancient Durbar Squares, and tranquil Phewa Lake facing the Annapurna range.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Sadu_Kathmandu_Pashupatinath_2006_Luca_Galuzzi.jpg/960px-Sadu_Kathmandu_Pashupatinath_2006_Luca_Galuzzi.jpg",
    imageCredit: "Photo: Luca Galuzzi (Lucag) (CC BY-SA 2.5)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sadu_Kathmandu_Pashupatinath_2006_Luca_Galuzzi.jpg",
    bestTravelSeason: "October – December & March – May",
    estimatedBudget: "₹35,000 – ₹65,000 (~$420 – $780)",
    priceTier: "$",
    idealDuration: "5–7 Days",
    highlights: [
      "Kathmandu Durbar Square & Swayambhunath Stupa",
      "Pashupatinath Sacred Hindu Temple",
      "Pokhara Phewa Lake Boating & Annapurna Reflections",
      "Sarangkot Himalayan Sunrise Paragliding"
    ]
  },
  {
    id: "dest-int-bhutan",
    name: "Bhutan (Paro & Thimphu)",
    title: "Bhutan (Paro & Thimphu)",
    country: "Bhutan",
    state: "Paro & Thimphu Dzongkhags",
    city: "Paro & Thimphu",
    region: "South Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Temples & Spiritual Places",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The serene Himalayan kingdom that measures success in Gross National Happiness, famed for cliff-hanging fortresses, prayer flags, and untouched mountain forests.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Paro_Taktsang%2C_Bhutan_%28edited%29.jpg/960px-Paro_Taktsang%2C_Bhutan_%28edited%29.jpg",
    imageCredit: "Photo: Nina R; edited by UnpetitproleX (CC BY 2.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Paro_Taktsang,_Bhutan_(edited).jpg",
    bestTravelSeason: "March – May & September – November",
    estimatedBudget: "₹60,000 – ₹1,20,000 (~$720 – $1,450)",
    priceTier: "$",
    idealDuration: "5–7 Days",
    highlights: [
      "Paro Taktsang (Tiger's Nest Cliff Monastery Trek)",
      "Punakha Dzong Architectural Masterpiece",
      "Thimphu Buddha Dordenma Giant Statue",
      "Dochula Pass 108 Memorial Chortens"
    ]
  },
  {
    id: "dest-int-sri-lanka",
    name: "Sri Lanka (Ella & Galle)",
    title: "Sri Lanka (Ella & Galle)",
    country: "Sri Lanka",
    state: "Uva & Southern Province",
    city: "Ella & Galle",
    region: "South Asia",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The 'Pearl of the Indian Ocean', renowned for scenic blue train rides through emerald tea hills, Portuguese and Dutch colonial forts, and golden palm-lined surf coasts.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Ella%2C_Sri_Lanka%2C_Mountains_in_clouds_12.jpg/960px-Ella%2C_Sri_Lanka%2C_Mountains_in_clouds_12.jpg",
    imageCredit: "Photo: Vyacheslav Argenberg (CC BY 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ella,_Sri_Lanka,_Mountains_in_clouds_12.jpg",
    bestTravelSeason: "December – April",
    estimatedBudget: "₹50,000 – ₹95,000 (~$600 – $1,150)",
    priceTier: "$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Kandy to Ella Scenic Blue Train Journey",
      "Nine Arch Demodara Colonial Railway Bridge",
      "UNESCO Galle Dutch Sea Fort & Lighthouse",
      "Mirissa Whale Watching & Golden Beach"
    ]
  },

  // =========================================================================
  // 7. INTERNATIONAL DESTINATIONS — EUROPE
  // =========================================================================
  {
    id: "dest-int-switzerland",
    name: "Switzerland (Interlaken & Zermatt)",
    title: "Switzerland (Interlaken & Zermatt)",
    country: "Switzerland",
    state: "Bernese Oberland & Valais",
    city: "Interlaken & Zermatt",
    region: "Western Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "The alpine playground of Europe, home to jagged peaks including the iconic Matterhorn, cogwheel railways, crystal glacial lakes, and the Jungfraujoch summit.",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "June – September (Hiking) & December – March (Skiing)",
    estimatedBudget: "₹2,20,000 – ₹3,40,000 (~$2,600 – $4,100)",
    priceTier: "$$$$$",
    idealDuration: "6–9 Days",
    highlights: [
      "Jungfraujoch 'Top of Europe' Cogwheel Railway",
      "Matterhorn Glacier Paradise & Gornergrat Bahn",
      "Lauterbrunnen 72 Waterfalls Valley",
      "Lake Thun & Lake Brienz Cruise"
    ]
  },
  {
    id: "dest-int-france",
    name: "France (Paris & Provence)",
    title: "France (Paris & Provence)",
    country: "France",
    state: "Île-de-France & PACA",
    city: "Paris & Nice/Provence",
    region: "Western Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A timeless celebration of art, haute cuisine, and architecture spanning Paris's world-famous landmarks and the lavender fields and sun-drenched vineyards of Provence.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "April – June & September – November",
    estimatedBudget: "₹1,90,000 – ₹2,90,000 (~$2,300 – $3,500)",
    priceTier: "$$$$",
    idealDuration: "7–9 Days",
    highlights: [
      "Eiffel Tower & Seine Sunset River Cruise",
      "Louvre Museum & Musée d'Orsay Art Collections",
      "Palace of Versailles Hall of Mirrors",
      "Provence Lavender Hills & Côte d'Azur Coast"
    ]
  },
  {
    id: "dest-int-italy",
    name: "Italy (Rome & Amalfi Coast)",
    title: "Italy (Rome & Amalfi Coast)",
    country: "Italy",
    state: "Lazio & Campania",
    city: "Rome & Positano",
    region: "Southern Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "From the classical gladiatorial grandeur of the Colosseum to the cliff-hanging pastel villages and azure waters of the Amalfi Coast, Italy offers unmatched romance.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Colosseum_in_Rome-April_2007-1-_copie_2B.jpg/960px-Colosseum_in_Rome-April_2007-1-_copie_2B.jpg",
    imageCredit: "Photo: Diliff (CC BY-SA 2.5)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome-April_2007-1-_copie_2B.jpg",
    bestTravelSeason: "May – June & September – October",
    estimatedBudget: "₹2,00,000 – ₹3,00,000 (~$2,400 – $3,600)",
    priceTier: "$$",
    idealDuration: "7–10 Days",
    highlights: [
      "Colosseum & Roman Forum",
      "Vatican Museums & Sistine Chapel",
      "Positano Cliffside & Amalfi Coast Drive",
      "Capri Island Blue Grotto Boat Tour"
    ]
  },
  {
    id: "dest-int-greece",
    name: "Greece (Santorini & Athens)",
    title: "Greece (Santorini & Athens)",
    country: "Greece",
    state: "Attica & South Aegean",
    city: "Athens & Santorini",
    region: "Southern Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The birthplace of Western civilization, featuring the iconic hilltop Acropolis and the world-renowned whitewashed cycladic caldera sunsets of Santorini.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "April – June & September – October",
    estimatedBudget: "₹1,80,000 – ₹2,70,000 (~$2,200 – $3,250)",
    priceTier: "$$$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Acropolis of Athens & Parthenon",
      "Oia Village Caldera Sunset Views",
      "Santorini Volcanic Wine Tasting",
      "Red Beach & Akrotiri Bronze Age Ruins"
    ]
  },
  {
    id: "dest-int-germany",
    name: "Germany (Bavaria & Munich)",
    title: "Germany (Bavaria & Munich)",
    country: "Germany",
    state: "Bavaria",
    city: "Munich & Füssen",
    region: "Central Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture",
      "Hill Stations"
    ],
    style: "International Destinations",
    description: "The fairytale heart of Central Europe, blessed with the soaring towers of Neuschwanstein Castle, lush Alpine meadows, and Munich's vibrant cultural heritage.",
    image: "https://images.unsplash.com/photo-1595867818082-083862f3d630?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "May – October & December (Christmas Markets)",
    estimatedBudget: "₹1,70,000 – ₹2,50,000 (~$2,050 – $3,000)",
    priceTier: "$$$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Neuschwanstein Fairytale Castle",
      "Munich Marienplatz & Glockenspiel",
      "Eagle's Nest Berchtesgaden Alpine Vista",
      "Romantic Road Historic Towns"
    ]
  },
  {
    id: "dest-int-iceland",
    name: "Iceland (Reykjavik & Golden Circle)",
    title: "Iceland (Reykjavik & Golden Circle)",
    country: "Iceland",
    state: "Capital & Southern Region",
    city: "Reykjavik & Vik",
    region: "Northern Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "The land of fire and ice, showcasing otherworldly geothermal springs, dancing Northern Lights, black basalt sand beaches, and mighty thundering glacial falls.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Sk%C3%B3gafoss_July_2014.JPG/960px-Sk%C3%B3gafoss_July_2014.JPG",
    imageCredit: "Photo: Martin Falbisoner (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sk%C3%B3gafoss_July_2014.JPG",
    bestTravelSeason: "September – March (Northern Lights) & June – August (Midnight Sun)",
    estimatedBudget: "₹2,30,000 – ₹3,50,000 (~$2,750 – $4,200)",
    priceTier: "$$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Golden Circle (Thingvellir, Geysir & Gullfoss)",
      "Blue Lagoon Geothermal Spa",
      "Reynisfjara Black Sand Beach & Basalt Columns",
      "Aurora Borealis Northern Lights Hunting"
    ]
  },
  {
    id: "dest-int-norway",
    name: "Norway (Fjords & Tromsø)",
    title: "Norway (Fjords & Tromsø)",
    country: "Norway",
    state: "Vestland & Troms",
    city: "Bergen & Tromsø",
    region: "Northern Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "A spectacular Nordic paradise dominated by colossal UNESCO fjords, midnight sun panoramas, Arctic wildlife, and dog-sledding under Arctic skies.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/The_Seven_Sisters%2C_Geiranger_Fjord%2C_Norway_LOC_3175013342.jpg/960px-The_Seven_Sisters%2C_Geiranger_Fjord%2C_Norway_LOC_3175013342.jpg",
    imageCredit: "Photo: Library of Congress (No restrictions)",
    imageSource: "https://commons.wikimedia.org/wiki/File:The_Seven_Sisters,_Geiranger_Fjord,_Norway_LOC_3175013342.jpg",
    bestTravelSeason: "May – September (Fjords) & November – March (Winter Lights)",
    estimatedBudget: "₹2,20,000 – ₹3,40,000 (~$2,650 – $4,100)",
    priceTier: "$$$",
    idealDuration: "6–9 Days",
    highlights: [
      "Geirangerfjord & Nærøyfjord Cruise",
      "Bergen Historic Bryggen Hanseatic Wharf",
      "Flåm Railway Steep Fjord Descent",
      "Tromsø Arctic Cathedral & Whale Safari"
    ]
  },
  {
    id: "dest-int-austria",
    name: "Austria (Vienna & Hallstatt)",
    title: "Austria (Vienna & Hallstatt)",
    country: "Austria",
    state: "Vienna & Salzkammergut",
    city: "Vienna & Hallstatt",
    region: "Central Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "An imperial country celebrated for classical music heritage, baroque Habsburg palaces, and the lakeside alpine village of Hallstatt surrounded by mountains.",
    image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "April – October & December",
    estimatedBudget: "₹1,75,000 – ₹2,60,000 (~$2,100 – $3,150)",
    priceTier: "$$$$",
    idealDuration: "5–8 Days",
    highlights: [
      "Schönbrunn Palace & Imperial Gardens",
      "Hallstatt Lakeside Skywalk & Salt Mine",
      "St. Stephen's Cathedral in Vienna",
      "Salzburg Mirabell Palace & Mozart's Birthplace"
    ]
  },
  {
    id: "dest-int-spain",
    name: "Spain (Barcelona & Seville)",
    title: "Spain (Barcelona & Seville)",
    country: "Spain",
    state: "Catalonia & Andalusia",
    city: "Barcelona & Seville",
    region: "Southern Europe",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture",
      "Beaches"
    ],
    style: "International Destinations",
    description: "A vibrant European nation famous for Antoni Gaudí's whimsical modernist architecture, passionate flamenco dancing, tapas culture, and Mediterranean beaches.",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "April – June & September – November",
    estimatedBudget: "₹1,65,000 – ₹2,45,000 (~$2,000 – $2,950)",
    priceTier: "$$$$",
    idealDuration: "6–9 Days",
    highlights: [
      "Sagrada Família & Park Güell by Gaudí",
      "Seville Real Alcázar & Plaza de España",
      "Barceloneta Mediterranean Beach & Tapas Bars",
      "Gothic Quarter Medieval Alleys"
    ]
  },

  // =========================================================================
  // 8. INTERNATIONAL DESTINATIONS — ISLANDS & BEACHES
  // =========================================================================
  {
    id: "dest-int-maldives",
    name: "Maldives",
    title: "Maldives",
    country: "Maldives",
    state: "Kaafu & South Ari Atolls",
    city: "Malé & Atoll Resorts",
    region: "Indian Ocean",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "An archipelagic paradise of 26 coral atolls renowned for iconic overwater private bungalows, radiant turquoise lagoons, and abundant marine biodiversity.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "November – April",
    estimatedBudget: "₹1,40,000 – ₹2,50,000 (~$1,700 – $3,000)",
    priceTier: "$$$$$",
    idealDuration: "4–6 Days",
    highlights: [
      "Private Overwater Lagoon Villa Stay",
      "Manta Ray & Whale Shark Snorkeling",
      "Bioluminescent Beach Night Experience",
      "Sunset Dolphin Cruise & Sandbank Picnic"
    ]
  },
  {
    id: "dest-int-seychelles",
    name: "Seychelles",
    title: "Seychelles",
    country: "Seychelles",
    state: "Mahé, Praslin & La Digue",
    city: "Victoria",
    region: "Indian Ocean",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "An archipelago of 115 granite and coral islands in the Indian Ocean, famous for monumental sculpted pink granite boulders, lush jungles, and giant tortoises.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/La_Digue%2CSeychelles%2C_Anse_Source_d%C2%B4Argent.JPG/960px-La_Digue%2CSeychelles%2C_Anse_Source_d%C2%B4Argent.JPG",
    imageCredit: "Photo: Martin120 (CC BY-SA 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:La_Digue,Seychelles,_Anse_Source_d%C2%B4Argent.JPG",
    bestTravelSeason: "April – May & October – November",
    estimatedBudget: "₹1,80,000 – ₹2,80,000 (~$2,200 – $3,400)",
    priceTier: "$$$",
    idealDuration: "5–8 Days",
    highlights: [
      "Anse Source d'Argent Granite Boulder Beach",
      "Vallée de Mai UNESCO Coco de Mer Palms",
      "Curieuse Island Aldabra Giant Tortoise Colony",
      "Mahé Morne Seychellois Jungle Hike"
    ]
  },
  {
    id: "dest-int-mauritius",
    name: "Mauritius",
    title: "Mauritius",
    country: "Mauritius",
    state: "Flacq & Black River",
    city: "Port Louis",
    region: "Indian Ocean",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "A culturally rich volcanic island nation surrounded by coral reefs, celebrated for the Seven Colored Earths, luxury beach resorts, and sugar cane valleys.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/ROCK_IN_THE_LAGOON_IN_FRONT_OF_LE_MORNE_MOUNTAIN%2C_OCTOBER_2013_-_panoramio.jpg/960px-ROCK_IN_THE_LAGOON_IN_FRONT_OF_LE_MORNE_MOUNTAIN%2C_OCTOBER_2013_-_panoramio.jpg",
    imageCredit: "Photo: otterboris (CC BY 3.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:ROCK_IN_THE_LAGOON_IN_FRONT_OF_LE_MORNE_MOUNTAIN,_OCTOBER_2013_-_panoramio.jpg",
    bestTravelSeason: "May – December",
    estimatedBudget: "₹1,20,000 – ₹2,10,000 (~$1,450 – $2,550)",
    priceTier: "$$",
    idealDuration: "5–7 Days",
    highlights: [
      "Chamarel Seven Coloured Earth Geopark & Waterfall",
      "Le Morne Brabant UNESCO Peninsula Mountain",
      "Île aux Cerfs Catamaran Cruise & Parasailing",
      "Black River Gorges National Park"
    ]
  },
  {
    id: "dest-int-fiji",
    name: "Fiji",
    title: "Fiji",
    country: "Fiji",
    state: "Viti Levu & Mamanuca Islands",
    city: "Nadi & Suva",
    region: "South Pacific",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "A South Pacific archipelago of more than 300 islands, famous for warm Polynesian hospitality, rugged landscapes, soft coral dive sites, and palm-lined beaches.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Beqa_Lagoon_-_Fiji.jpg/960px-Beqa_Lagoon_-_Fiji.jpg",
    imageCredit: "Photo: Mark Heard (CC BY 2.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Beqa_Lagoon_-_Fiji.jpg",
    bestTravelSeason: "May – October",
    estimatedBudget: "₹1,90,000 – ₹3,00,000 (~$2,300 – $3,600)",
    priceTier: "$$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Mamanuca Islands Coral Reef Snorkeling",
      "Yasawa Islands Volcanic Beach Trekking",
      "Traditional Kava Ceremony & Fijian Feast",
      "Garden of the Sleeping Giant Orchid Valley"
    ]
  },
  {
    id: "dest-int-bora-bora",
    name: "Bora Bora",
    title: "Bora Bora",
    country: "French Polynesia",
    state: "Leeward Islands",
    city: "Vaitape",
    region: "South Pacific",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "The jewel of the South Seas, centered around the dormant volcanic Mount Otemanu rising dramatically from an ethereal turquoise barrier reef lagoon.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Mount_Otemanu_Bora_Bora.jpg/960px-Mount_Otemanu_Bora_Bora.jpg",
    imageCredit: "Photo: Athos33320 (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Mount_Otemanu_Bora_Bora.jpg",
    bestTravelSeason: "May – October",
    estimatedBudget: "₹3,50,000 – ₹5,50,000 (~$4,200 – $6,600)",
    priceTier: "$$$",
    idealDuration: "5–7 Days",
    highlights: [
      "Mount Otemanu Lagoon Backdrop",
      "Lagoon Snorkeling with Stingrays & Blacktip Sharks",
      "Matira Beach White Sand Relaxation",
      "Polynesian Outrigger Canoe Excursions"
    ]
  },

  // =========================================================================
  // 9. INTERNATIONAL DESTINATIONS — MIDDLE EAST
  // =========================================================================
  {
    id: "dest-int-dubai",
    name: "Dubai",
    title: "Dubai",
    country: "United Arab Emirates",
    state: "Emirate of Dubai",
    city: "Dubai",
    region: "Middle East",
    travelType: "International",
    categories: [
      "International Destinations",
      "Adventure & Trekking",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A world-renowned city of superlatives featuring the Burj Khalifa, man-made Palm islands, desert dune safaris, and ultra-luxurious shopping spectacles.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "November – March",
    estimatedBudget: "₹75,000 – ₹1,35,000 (~$900 – $1,650)",
    priceTier: "$$$",
    idealDuration: "4–6 Days",
    highlights: [
      "Burj Khalifa 124th/148th Floor Observation Deck",
      "Desert 4x4 Dune Bashing Safari & BBQ Camp",
      "The Dubai Mall & Dubai Fountain Show",
      "Museum of the Future & Dubai Frame"
    ]
  },
  {
    id: "dest-int-abu-dhabi",
    name: "Abu Dhabi",
    title: "Abu Dhabi",
    country: "United Arab Emirates",
    state: "Emirate of Abu Dhabi",
    city: "Abu Dhabi",
    region: "Middle East",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The capital of the UAE, blending serene Islamic architectural masterpieces like the Sheikh Zayed Grand Mosque with world-class museums and Formula 1 glamour.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/CultureSummit_2017.jpg/960px-CultureSummit_2017.jpg",
    imageCredit: "Photo: Cameron602 (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:CultureSummit_2017.jpg",
    bestTravelSeason: "November – March",
    estimatedBudget: "₹75,000 – ₹1,30,000 (~$900 – $1,550)",
    priceTier: "$$",
    idealDuration: "3–4 Days",
    highlights: [
      "Sheikh Zayed Grand Mosque Pure White Marble Domes",
      "Louvre Abu Dhabi Floating Dome Art Museum",
      "Qasr Al Watan Presidential Palace",
      "Ferrari World Yas Island Theme Park"
    ]
  },
  {
    id: "dest-int-oman",
    name: "Oman (Muscat & Wahiba Sands)",
    title: "Oman (Muscat & Wahiba Sands)",
    country: "Oman",
    state: "Muscat & Ash Sharqiyah",
    city: "Muscat",
    region: "Middle East",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "An authentic Arabian gem featuring mountain wadis with emerald swimming pools, towering golden desert dunes, historic forts, and traditional frankincense souqs.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Camels_in_Wahiba_Sands_03.jpg/960px-Camels_in_Wahiba_Sands_03.jpg",
    imageCredit: "Photo: albinfo (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Camels_in_Wahiba_Sands_03.jpg",
    bestTravelSeason: "October – April",
    estimatedBudget: "₹95,000 – ₹1,60,000 (~$1,150 – $1,950)",
    priceTier: "$$",
    idealDuration: "5–7 Days",
    highlights: [
      "Sultan Qaboos Grand Mosque",
      "Wadi Shab Emerald Canyon & Cave Waterfall Swim",
      "Wahiba Sands Desert Bedouin Camping",
      "Nizwa Fort & Friday Cattle Market"
    ]
  },
  {
    id: "dest-int-jordan",
    name: "Jordan (Petra & Wadi Rum)",
    title: "Jordan (Petra & Wadi Rum)",
    country: "Jordan",
    state: "Ma'an & Aqaba",
    city: "Petra & Wadi Rum",
    region: "Middle East",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "An ancient kingdom crowned by the rose-red Nabataean city of Petra carved into sandstone canyons, and the red Martian landscapes of Wadi Rum.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Al_Khazneh_Petra_edit_2.jpg/960px-Al_Khazneh_Petra_edit_2.jpg",
    imageCredit: "Photo: Graham Racher; edited by MrPanyGoff (CC BY-SA 2.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Al_Khazneh_Petra_edit_2.jpg",
    bestTravelSeason: "March – May & September – November",
    estimatedBudget: "₹1,40,000 – ₹2,20,000 (~$1,700 – $2,650)",
    priceTier: "$$",
    idealDuration: "5–7 Days",
    highlights: [
      "The Siq & Treasury (Al-Khazneh) at Petra",
      "Wadi Rum 4x4 Jeep Safari & Stargazing Camp",
      "Dead Sea Float & Mineral Mud Bath",
      "Jerash Roman City Ruins"
    ]
  },
  {
    id: "dest-int-qatar",
    name: "Qatar (Doha)",
    title: "Qatar (Doha)",
    country: "Qatar",
    state: "Ad Dawhah",
    city: "Doha",
    region: "Middle East",
    travelType: "International",
    categories: [
      "International Destinations",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A sparkling Arabian Gulf metropolis showcasing I.M. Pei's Museum of Islamic Art, vibrant spice and falcon alleys in Souq Waqif, and scenic Corniche skyline views.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Doha_skyline_at_night%2C_near_Museum_of_Islamic_art_%2843162846111%29.jpg/960px-Doha_skyline_at_night%2C_near_Museum_of_Islamic_art_%2843162846111%29.jpg",
    imageCredit: "Photo: Šarūnas Burdulis (CC BY-SA 2.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Doha_skyline_at_night,_near_Museum_of_Islamic_art_(43162846111).jpg",
    bestTravelSeason: "November – March",
    estimatedBudget: "₹75,000 – ₹1,30,000 (~$900 – $1,550)",
    priceTier: "$$",
    idealDuration: "3–4 Days",
    highlights: [
      "Museum of Islamic Art & Dhow Harbor",
      "Souq Waqif Traditional Markets & Falcon Souq",
      "Katara Cultural Village & Amphitheatre",
      "Khor Al Adaid Inland Sea Desert Safari"
    ]
  },

  // =========================================================================
  // 10. INTERNATIONAL DESTINATIONS — AMERICAS & OCEANIA
  // =========================================================================
  {
    id: "dest-int-usa",
    name: "USA (New York & Grand Canyon)",
    title: "USA (New York & Grand Canyon)",
    country: "United States",
    state: "New York & Arizona",
    city: "New York City & Flagstaff",
    region: "North America",
    travelType: "International",
    categories: [
      "International Destinations",
      "Nature & Wildlife",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "From the electrifying urban pulse of New York City's skyscrapers and Broadway to the awe-inspiring geological magnitude of the Grand Canyon.",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "April – June & September – November",
    estimatedBudget: "₹2,60,000 – ₹4,00,000 (~$3,100 – $4,800)",
    priceTier: "$$$$$",
    idealDuration: "8–12 Days",
    highlights: [
      "Grand Canyon South Rim Helicopter Tour",
      "Statue of Liberty & Ellis Island",
      "Central Park & Times Square Manhattan",
      "Empire State Building & Summit One Vanderbilt"
    ]
  },
  {
    id: "dest-int-canada",
    name: "Canada (Banff & Vancouver)",
    title: "Canada (Banff & Vancouver)",
    country: "Canada",
    state: "Alberta & British Columbia",
    city: "Banff & Vancouver",
    region: "North America",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "A breathtaking Canadian journey connecting the cosmopolitan coastal Pacific city of Vancouver with the glacial turquoise lakes and jagged Rockies of Banff.",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "June – September (Hiking) & December – March (Snow)",
    estimatedBudget: "₹2,40,000 – ₹3,80,000 (~$2,900 – $4,600)",
    priceTier: "$$$$$",
    idealDuration: "7–10 Days",
    highlights: [
      "Lake Louise & Moraine Lake Glacial Reflections",
      "Icefields Parkway & Columbia Icefield Explorer",
      "Banff Gondola & Sulphur Mountain Boardwalk",
      "Vancouver Stanley Park Seawall & Capilano Suspension Bridge"
    ]
  },
  {
    id: "dest-int-brazil",
    name: "Brazil (Rio de Janeiro)",
    title: "Brazil (Rio de Janeiro)",
    country: "Brazil",
    state: "Rio de Janeiro State",
    city: "Rio de Janeiro",
    region: "South America",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "The 'Cidade Maravilhosa', world-famous for the Christ the Redeemer statue atop Corcovado mountain, Copacabana beach, Samba music, and dramatic coastal granite peaks.",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "December – March (Summer/Carnival) & May – September",
    estimatedBudget: "₹2,10,000 – ₹3,20,000 (~$2,500 – $3,850)",
    priceTier: "$$$$",
    idealDuration: "6–8 Days",
    highlights: [
      "Christ the Redeemer Statue on Corcovado Peak",
      "Sugarloaf Mountain (Pão de Açúcar) Cable Car",
      "Copacabana & Ipanema Famous Beachfronts",
      "Selarón Steps (Escadaria Selarón) Mosaic Art"
    ]
  },
  {
    id: "dest-int-mexico",
    name: "Mexico (Cancun & Oaxaca)",
    title: "Mexico (Cancun & Oaxaca)",
    country: "Mexico",
    state: "Quintana Roo & Oaxaca",
    city: "Cancun & Oaxaca City",
    region: "North America",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Heritage & Culture"
    ],
    style: "International Destinations",
    description: "A rich tapestry uniting the turquoise Caribbean waters and Maya pyramids of the Yucatan Peninsula with the culinary traditions, mezcal, and indigenous crafts of Oaxaca.",
    image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "November – April",
    estimatedBudget: "₹1,80,000 – ₹2,80,000 (~$2,200 – $3,400)",
    priceTier: "$$$$",
    idealDuration: "7–9 Days",
    highlights: [
      "Chichen Itza Mayan Pyramid (Wonder of the World)",
      "Cenote Ik Kil Natural Limestone Sinkhole Swim",
      "Riviera Maya & Tulum Beach Ruins",
      "Oaxaca Historic Centre & Monte Albán Zapotec Ruins"
    ]
  },
  {
    id: "dest-int-australia",
    name: "Australia (Sydney & Great Barrier Reef)",
    title: "Australia (Sydney & Great Barrier Reef)",
    country: "Australia",
    state: "New South Wales & Queensland",
    city: "Sydney & Cairns",
    region: "Oceania",
    travelType: "International",
    categories: [
      "International Destinations",
      "Beaches",
      "Nature & Wildlife"
    ],
    style: "International Destinations",
    description: "An incredible Australian odyssey showcasing the world's largest living coral reef ecosystem alongside Sydney's iconic harbor, Opera House, and golden surf beaches.",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    bestTravelSeason: "September – November & March – May",
    estimatedBudget: "₹2,50,000 – ₹3,80,000 (~$3,000 – $4,600)",
    priceTier: "$$$$$",
    idealDuration: "8–11 Days",
    highlights: [
      "Sydney Opera House & Harbour Bridge Climb",
      "Great Barrier Reef Outer Reef Snorkel & Dive",
      "Bondi Beach to Coogee Coastal Walk",
      "Daintree Rainforest Ancient Ecosystem Tour"
    ]
  },
  {
    id: "dest-int-new-zealand",
    name: "New Zealand (Queenstown & Milford Sound)",
    title: "New Zealand (Queenstown & Milford Sound)",
    country: "New Zealand",
    state: "Otago & Southland",
    city: "Queenstown",
    region: "Oceania",
    travelType: "International",
    categories: [
      "International Destinations",
      "Hill Stations",
      "Nature & Wildlife",
      "Adventure & Trekking"
    ],
    style: "International Destinations",
    description: "The adventure capital of the Southern Hemisphere, enveloped by the Remarkables mountain range, Lake Wakatipu, and the majestic waterfalls of Milford Sound fjord.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Milford_Sound_New_Zealand_2016.jpg/960px-Milford_Sound_New_Zealand_2016.jpg",
    imageCredit: "Photo: Bernard Spragg. NZ (Public domain)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Milford_Sound_New_Zealand_2016.jpg",
    bestTravelSeason: "December – March (Summer) & June – August (Winter/Ski)",
    estimatedBudget: "₹2,60,000 – ₹3,90,000 (~$3,150 – $4,700)",
    priceTier: "$$$",
    idealDuration: "7–10 Days",
    highlights: [
      "Milford Sound Fjord Nature Cruise & Mitre Peak",
      "Queenstown Skyline Gondola & Luge Tracks",
      "Lake Wakatipu TSS Earnslaw Steamship",
      "Shotover River Jet Boat Canyon Canyoning"
    ]
  }
].map((destination) => {
  if (
    !destination.image ||
    !destination.image.startsWith("https://images.unsplash.com/") ||
    (destination.imageCredit && destination.imageSource)
  ) {
    return destination;
  }

  return {
    ...destination,
    imageCredit: "Unsplash (Unsplash License)",
    imageSource: "https://unsplash.com/license",
  };
});

export default destinations;
