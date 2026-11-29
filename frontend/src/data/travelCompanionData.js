/**
 * Curated Informational Data & Rule-Based Personalization Helpers
 * Supports:
 *  - Task 5: Rule-Based Destination Recommendations (from user preferences)
 *  - Task 12: Hidden Gems Discovery (curated lesser-known spots, no invented live hours)
 *  - Task 13: Local Culture Companion (customs, food traditions, visitor etiquette)
 */

export const CULTURE_GUIDES = {
  India: {
    regionLabel: "India (Regional & Spiritual Etiquette)",
    customs: [
      "Remove footwear before entering temples, shrines, and many traditional homes.",
      "Dress modestly (covering shoulders and knees) at spiritual and heritage sites.",
      "Use your right hand for eating, offering, or receiving items in traditional settings."
    ],
    foodTraditions: [
      "Regional cuisine varies dramatically—from North Indian thalis and tandoor dishes to South Indian fermented dosas and coastal coconut curries.",
      "Vegetarian and sattvic dining options are widely available near pilgrimage towns.",
      "Ask for spice levels ('less spicy') if you are unaccustomed to regional chilies."
    ],
    visitorGuidance: [
      "Carry small denomination cash/UPI for local markets, temple footwear counters, and auto-rickshaws.",
      "Check photography rules at heritage monuments and inner sanctums before taking photos.",
      "Drink sealed bottled or filtered water and stay hydrated during summer months."
    ]
  },
  Japan: {
    regionLabel: "Japan (Cultural Etiquette & Dining)",
    customs: [
      "Bow politely when greeting; tipping is not customary and can cause confusion.",
      "Keep voices low on public trains and refrain from phone calls inside transit cars.",
      "Remove shoes at traditional ryokans, temples, and tatami dining rooms."
    ],
    foodTraditions: [
      "Slurping noodles (ramen/soba) is a sign of appreciation, not rudeness.",
      "Avoid sticking chopsticks upright in a bowl of rice or passing food chopstick-to-chopstick.",
      "Regional kaiseki, matcha tea houses, and izakayas offer distinct seasonal menus."
    ],
    visitorGuidance: [
      "Carry a small coin pouch and cash, as smaller shrines and rural shops may be cash-only.",
      "Carry a small bag for personal trash since public bins are uncommon on streets.",
      "IC transit cards (Suica/Pasmo/ICOCA) simplify local rail and bus travel."
    ]
  },
  Italy: {
    regionLabel: "Italy (Heritage & Dining Norms)",
    customs: [
      "Cover shoulders and knees when visiting historic cathedrals and basilicas.",
      "Greet shopkeepers with 'Buongiorno' or 'Buonasera' upon entering.",
      "Many small family-run shops close briefly for an afternoon riposo."
    ],
    foodTraditions: [
      "Cappuccino is traditionally ordered in the morning; espresso is preferred after meals.",
      "Expect a 'coperto' (cover charge) on sit-down restaurant bills—it is standard, not a hidden fee.",
      "Regional specialties vary by coast and province (fresh seafood in Amalfi, artisanal pasta inland)."
    ],
    visitorGuidance: [
      "Validate regional train tickets at station machines before boarding if using paper tickets.",
      "Reserve major museum entries in advance during peak summer months.",
      "Public drinking fountains ('nasoni') in major historic cities often provide clean water."
    ]
  },
  Switzerland: {
    regionLabel: "Switzerland (Alpine & Rail Etiquette)",
    customs: [
      "Punctuality is deeply valued; trains, buses, and cable cars depart on the exact minute.",
      "Greet hikers along alpine trails with a friendly 'Grüezi' or 'Bonjour'.",
      "Quiet hours are respected in mountain villages during late evenings."
    ],
    foodTraditions: [
      "Cheese fondue, raclette, and rösti are classic alpine comfort dishes.",
      "Swiss bakeries and mountain huts serve hearty soups, pastries, and locally sourced dairy."
    ],
    visitorGuidance: [
      "Mountain weather shifts rapidly—pack layered waterproof outerwear even in summer.",
      "Check Swiss Travel Pass or half-fare options if taking multiple scenic rail routes."
    ]
  },
  default: {
    regionLabel: "General Traveler Culture & Etiquette",
    customs: [
      "Learn basic local greetings ('Hello', 'Please', 'Thank you')—locals appreciate the effort.",
      "Respect religious sites, photography restrictions, and community dress expectations.",
      "Follow Leave No Trace principles in natural parks, beaches, and mountain trails."
    ],
    foodTraditions: [
      "Seek out neighborhood markets and family-run eateries for authentic regional flavors.",
      "Communicate dietary preferences clearly ahead of seating."
    ],
    visitorGuidance: [
      "Keep offline copies of bookings, emergency numbers, and local transit maps.",
      "Verify local museum or monument schedules directly before departing each morning."
    ]
  }
};

export function getCultureGuide(country = "", destinationName = "") {
  const normalizedCountry = (country || "").trim();
  if (CULTURE_GUIDES[normalizedCountry]) {
    return CULTURE_GUIDES[normalizedCountry];
  }
  const lower = `${normalizedCountry} ${destinationName}`.toLowerCase();
  if (lower.includes("india") || lower.includes("kashi") || lower.includes("jaipur") || lower.includes("goa")) {
    return CULTURE_GUIDES.India;
  }
  if (lower.includes("japan") || lower.includes("kyoto") || lower.includes("tokyo")) {
    return CULTURE_GUIDES.Japan;
  }
  if (lower.includes("italy") || lower.includes("amalfi") || lower.includes("rome")) {
    return CULTURE_GUIDES.Italy;
  }
  if (lower.includes("swiss") || lower.includes("switzerland") || lower.includes("alps")) {
    return CULTURE_GUIDES.Switzerland;
  }
  return CULTURE_GUIDES.default;
}

export const HIDDEN_GEMS = [
  {
    id: "gem-1",
    name: "Mawlynnong & Living Root Trails",
    location: "Meghalaya, India",
    category: "Nature & Eco-Village",
    description: "A tranquil Khasi village surrounded by bamboo walkways, misty ridges, and centuries-old living root bridges.",
    whyRecommended: "Offers slow, community-led eco-tourism far quieter than mainstream hill stations."
  },
  {
    id: "gem-2",
    name: "Dhanushkodi Ghost Town & Sandbar",
    location: "Rameswaram, Tamil Nadu, India",
    category: "Coastal Heritage",
    description: "A dramatic narrow spit of land where the Bay of Bengal meets the Indian Ocean beside weathered historic ruins.",
    whyRecommended: "Breathtaking dual-ocean horizon views ideal for serene morning visits."
  },
  {
    id: "gem-3",
    name: "Bundi Stepwells & Blue Alleys",
    location: "Rajasthan, India",
    category: "Heritage & Culture",
    description: "An unhurried Hadoti town dotted with intricate ancient baoris (stepwells) and hilltop palace murals.",
    whyRecommended: "Delivers authentic Rajput architecture without the heavy crowds of larger cities."
  },
  {
    id: "gem-4",
    name: "Ziro Valley Pine Terraces",
    location: "Arunachal Pradesh, India",
    category: "Hill Stations & Culture",
    description: "High-altitude valley of emerald paddy fields and pine-covered hills home to the Apatani community.",
    whyRecommended: "Ideal for travelers seeking offbeat Himalayan calm and sustainable village culture."
  },
  {
    id: "gem-5",
    name: "Philosopher's Path Side Shrines",
    location: "Kyoto, Japan",
    category: "Cultural & Quiet Walk",
    description: "Stone canal path lined with small neighborhood shrines and independent matcha cafés away from main bus routes.",
    whyRecommended: "Captures peaceful Kyoto mornings with minimal foot traffic."
  },
  {
    id: "gem-6",
    name: "Ravello Terrace Gardens",
    location: "Amalfi Coast, Italy",
    category: "Scenic Heritage",
    description: "Clifftop medieval village overlooking the Tyrrhenian Sea, celebrated for quiet villa gardens and coastal panoramas.",
    whyRecommended: "Much calmer than beachfront towns while offering the widest coastal views."
  }
];

export function getMatchingHiddenGems(destinationName = "", travelType = "All") {
  const q = (destinationName || "").toLowerCase();
  if (q) {
    const direct = HIDDEN_GEMS.filter(
      (g) =>
        g.location.toLowerCase().includes(q) ||
        g.name.toLowerCase().includes(q) ||
        (q.includes("india") && g.location.toLowerCase().includes("india"))
    );
    return direct;
  }
  if (travelType === "Domestic") {
    return HIDDEN_GEMS.filter((g) => g.location.toLowerCase().includes("india"));
  }
  if (travelType === "International") {
    return HIDDEN_GEMS.filter((g) => !g.location.toLowerCase().includes("india"));
  }
  return HIDDEN_GEMS.slice(0, 4);
}

/**
 * Transparent Rule-Based Destination Recommender (Task 5)
 * Matches destinations against the user's saved Supabase preferences.
 */
export function getRecommendedDestinations(allDestinations, preferences, limit = 3) {
  if (!Array.isArray(allDestinations) || allDestinations.length === 0) {
    return [];
  }

  const style = (preferences?.travel_style || "Cultural Heritage").toLowerCase();
  const budgetTier = preferences?.preferred_budget_tier || "$$";
  const pace = (preferences?.pace_preference || "Moderate").toLowerCase();

  const styleKeywordMap = {
    "cultural heritage": ["heritage", "culture", "temple", "spiritual"],
    "scenic nature": ["nature", "wildlife", "hill", "alpine"],
    "culinary & wine": ["heritage", "international", "coastal", "culture"],
    "leisure & relaxation": ["beach", "hill", "island", "coastal"],
    "adventure": ["adventure", "trekking", "nature", "alpine"],
  };

  const keywords = styleKeywordMap[style] || ["culture", "nature"];

  const scored = allDestinations.map((dest) => {
    let score = 0;
    const reasons = [];

    const catText = [...(dest.categories || []), dest.style || ""].join(" ").toLowerCase();
    const matchedKeywords = keywords.filter((kw) => catText.includes(kw));
    if (matchedKeywords.length > 0) {
      score += 40 + matchedKeywords.length * 10;
      reasons.push(`Matches your ${preferences?.travel_style || "Cultural Heritage"} style`);
    }

    if (dest.priceTier === budgetTier) {
      score += 25;
      reasons.push(`Fits your ${budgetTier} budget tier`);
    } else if (
      dest.priceTier &&
      Math.abs(dest.priceTier.length - budgetTier.length) <= 1
    ) {
      score += 10;
    }

    if (pace === "relaxed" && (catText.includes("beach") || catText.includes("hill"))) {
      score += 15;
      reasons.push("Well-suited for a relaxed pace");
    } else if (pace === "fast-paced" && (catText.includes("adventure") || catText.includes("heritage"))) {
      score += 15;
      reasons.push("Rich itinerary density for a fast pace");
    }

    return {
      ...dest,
      matchScore: score,
      matchReason:
        reasons.length > 0
          ? reasons.join(" • ")
          : "Popular destination with balanced sightseeing",
    };
  });

  return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
}
