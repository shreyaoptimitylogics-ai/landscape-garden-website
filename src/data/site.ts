export const site = {
    name: "Harit Gardens",
    tagline: "Weekly garden care, and new gardens designed and built from scratch.",
    phone: "+1 (512) 555-0143",
    whatsapp: "15125550143",
    email: "hello@haritgardens.com",
    city: "Austin, TX",
};

export const images = {
    hero: "/images/hero-img.jpg",
    heroAlt: "Landscaped home garden with green lawn and plants",
    detailTall: "/images/topiary-garden.webp",
    detailTallAlt: "Garden with neatly shaped topiary shrubs",
    detailRound: "/images/flower-garden.webp",
    detailRoundAlt: "Flower garden in bloom",
};

export const carePlans = [
    {
        id: "basic", name: "Basic", visits: "1 visit a week", price: "$120–180/month",
        includes: ["Lawn mowing", "Dry leaves and waste removed", "Watering and plant check-up"],
    },
    {
        id: "standard", name: "Standard", visits: "2 visits a week", price: "$220–340/month", popular: true,
        includes: ["Everything in Basic", "Monthly fertilizer", "Hedge and shrub trimming", "Pest treatment when needed"],
    },
    {
        id: "custom", name: "Custom", visits: "Visits set around your needs", price: "Priced after a site visit",
        includes: ["HOA and office gardens", "Large lawns and ranch properties", "Visits at times that suit you"],
    },
];

export const landscapeServices = [
    { title: "Garden design", text: "A complete plan for your space, with plants and paths." },
    { title: "Pathways and patios", text: "Stone paths, seating areas and paving." },
    { title: "Terrace and balcony gardens", text: "A green corner, even in a small space." },
    { title: "Drip and sprinkler systems", text: "Automatic watering, so plants never go dry." },
    { title: "Garden lighting", text: "Light that makes the garden usable after sunset." },
];

export const projects = [
    { id: "p1", title: "Topiary garden with seating", tag: "Garden design", image: "/images/stunning-spring-collage.webp", alt: "Garden with shaped topiary plants and a seating area" },
    { id: "p2", title: "Brick pathway through the lawn", tag: "Pathway", image: "/images/Sunlit-cottage-garden-walkway.webp", alt: "Sunlit brick walkway running through a cottage garden lawn" },
    { id: "p3", title: "Stone wall and hedge border", tag: "Hardscape", image: "/images/Sunlit-garden-path-to-patio.webp", alt: "Sunlit garden path leading to a patio, with a stone wall and hedge" },
    { id: "p4", title: "Flower garden with footbridge", tag: "Water feature", image: "/images/Warmly-lit-modern-garden-bridge.webp", alt: "Warmly lit footbridge in a modern flower garden" },
    { id: "p5", title: "Formal garden with fountain", tag: "Landscaping", image: "/images/curtis-and-windham-outdoor-fountain-veranda.webp", alt: "Formal garden with an outdoor fountain beside a veranda" },
];

// Sample reviews for the demo. Replace with real customer reviews before going live.
export const reviews = [
    { name: "Emily R.", type: "Garden care", text: "They turn up on time every week and never rush the job. Our lawn has never looked this neat, and the photos after each visit are a nice touch.", image: "/images/Emily.webp", alt: "Portrait of Emily R." },
    { name: "Michael T.", type: "Landscaping", text: "They turned our empty courtyard into a seating area in three weeks. The design was explained clearly, and the team left the place spotless.", image: "/images/Michael.webp", alt: "Portrait of Michael T." },
    { name: "Sarah W.", type: "Garden care", text: "The team is polite and careful with every plant. They spotted a pest problem early, treated it, and our garden looks healthier than ever.", image: "/images/Sarah.webp", alt: "Portrait of Sarah W." },
    { name: "David K.", type: "Landscaping", text: "The new stone path is beautiful and feels solid underfoot. They kept to the quote and cleaned up everything before they left.", image: "/images/David.webp", alt: "Portrait of David K." },
    { name: "Jessica M.", type: "Garden care", text: "I travel often, so I love getting photos after each visit. The plants are watered, the hedges are trimmed, and I come home to a tidy garden.", image: "/images/Jessica.webp", alt: "Portrait of Jessica M." },
    { name: "Daniel B.", type: "Landscaping", text: "Our balcony was small and bare. They suggested the right plants and pots, and now it is a green corner we use every evening.", image: "/images/Daniel.webp", alt: "Portrait of Daniel B." },
];

export const areas = ["Hyde Park", "Zilker", "Tarrytown", "Mueller"];

export const about = {
    label: "About us",
    title: "Gardens cared for, week after week",
    text: [
        `${site.name} looks after home gardens in ${site.city}, and designs and builds new ones from scratch.`,
        "We start by seeing your space, agree on what it needs, and then do the work on days that are fixed with you.",
    ],
    detailTall: "/images/about.png",
    detailTallAlt: "Gardener planting native plants in an Austin backyard",
    points: [
        "Same days every week",
        "Photos on WhatsApp after every visit",
        "Free site visit and fixed quote",
        "Change or cancel your plan any time",
    ],
};

export const faqs = [
    { q: "How often do you visit?", a: "Once or twice a week, depending on your plan. Custom plans are set around your needs." },
    { q: "What does garden care cost?", a: `${carePlans[0].name} is ${carePlans[0].price} and ${carePlans[1].name} is ${carePlans[1].price}. Custom plans are priced after a site visit.` },
    { q: "Can I change or cancel my plan?", a: "Yes, you can change or cancel your plan any time." },
    { q: "How long does a new garden take?", a: "Usually 2 to 6 weeks, from planning to handover." },
    { q: "How will I know the work is done?", a: "We send you photos on WhatsApp after every visit." },
    { q: "Which areas do you cover?", a: `We cover ${areas.join(", ")} in ${site.city}. If your area is not listed, ask us on WhatsApp.` },
];