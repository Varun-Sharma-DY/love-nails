import { ServiceCategory, PackageItem, TestimonialItem, PortfolioItem, ReasonItem } from "./types";

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "gel-biab",
    name: "Gel & BIAB Nails",
    description: "Premium high-shine gel overlays and strength-building BIAB (Builder in a Bottle) for flawless native nail care.",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "g1", name: "Gel Nails (Full Polish Overlay)", price: "£27", note: "Cleanse, cuticle care, custom gel polish & cuticle hydration" },
      { id: "g2", name: "Chrome Nails (High-Mirror Finishes)", price: "£32+", note: "Glistening metallic chrome finish over choice of pigment tone" },
      { id: "g3", name: "French Tips (Classic or Modern Arches)", price: "£32", note: "Precision painted french micro-arches over clear or nude base" },
      { id: "g4", name: "Gel Extensions (Full Classic Set)", price: "£37+", note: "Lightweight, natural-feeling extension tips finished with gel color" }
    ]
  },
  {
    id: "acrylics",
    name: "Acrylics & Structure",
    description: "Robust sculpted sets and high-impact extension designs crafted with premium acrylic polymers for maximum endurance.",
    imageUrl: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "a1", name: "Acrylic Nails (Full Nude Core Set)", price: "£42", note: "Fresh hard-wearing full acrylic set with precision shaping" },
      { id: "a2", name: "Acrylic Extensions (High-Gloss Finish)", price: "£47+", note: "Extremely durable full length sculpted acrylic extensions" },
      { id: "a3", name: "Nail Repair (Single Nail Fix)", price: "£5", note: "Fast, seamless reinforcement or replacement of a single broken nail" }
    ]
  },
  {
    id: "bespoke-art",
    name: "Custom Art & Design",
    description: "Stunning hand-painted illustrations, multi-tonal abstract designs, and statement crystal placements.",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "art1", name: "Custom Nail Art (Minimalist)", price: "£40+", note: "Delicate lines, dynamic dots, negative space, or subtle accents" },
      { id: "art2", name: "Luxury Nail Design", price: "£50+", note: "Intricate creative masterpieces, bespoke colors, and layered hand artwork" },
      { id: "art3", name: "Bridal Nails", price: "£55+", note: "Flawless, elegant wedding-ready finish custom styled to your gown" }
    ]
  },
  {
    id: "hand-foot-care",
    name: "Manicures & Pedicures",
    description: "Luxurious, hydrating treatments designed to soften, exfoliate, and revitalize tired hands and feet.",
    imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "care1", name: "Luxury Manicure", price: "£25", note: "Pro exfoliation, structural shaping, oil hydration, and clear defense layer" },
      { id: "care2", name: "Luxury Pedicure", price: "£35", note: "Premium warm soak, foot file smoothing, luxury massage, and high-shine coat" }
    ]
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "p1",
    name: "The Gel Polish Package",
    price: "£50",
    saving: "£4",
    includes: [
      "Gel Polish Hands Overlay",
      "Gel Polish Toes Overlay",
      "Meticulous Cuticle Care & Realignment",
      "Signature Moisture Infusion Treatment"
    ]
  },
  {
    id: "p2",
    name: "Bespoke Art & Care Trio",
    price: "£65",
    saving: "£7",
    includes: [
      "Full Custom Hand-Painted Art Set",
      "Strength BIAB Strengthening Base",
      "Botanical-Infused Luxury Hand Soak",
      "Precision Cuticle Grooming & Hydration"
    ]
  },
  {
    id: "p3",
    name: "Love Nails Deluxe Bridal Suite",
    price: "£85",
    saving: "£15",
    includes: [
      "Bespoke Bridal Nails Session & Consultation",
      "Coordinating Luxury Foot Pedicure",
      "Moisturizing Warm Oil Hand Treatment",
      "Emergency Travel-Sized Nail Repair Kit"
    ]
  }
];

export const REASONS_DATA: ReasonItem[] = [
  {
    id: "r1",
    title: "Luxury BIAB Specialist",
    description: "Norwich's go-to specialist in Builder Gel (BIAB), helping you grow and maintain extremely strong, beautiful native nails.",
    iconName: "Sparkles"
  },
  {
    id: "r2",
    title: "Award Finalist Recognition",
    description: "Proudly recognized as a UK Hair & Beauty Awards 2022 Finalist for elite salon and safety conventions.",
    iconName: "Award"
  },
  {
    id: "r3",
    title: "Intricate Nail Artistry",
    description: "Delivering gorgeous hand-painted details, brilliant custom chrome, and modern abstract art with stunning accuracy.",
    iconName: "Palette"
  },
  {
    id: "r4",
    title: "Long Lasting Results",
    description: "Meticulous plate prep and premium bonders ensure lifting-free results that keep looking perfect for 4+ weeks.",
    iconName: "FlameKindling"
  },
  {
    id: "r5",
    title: "Clean & Sterile Care",
    description: "Strict clinical-grade sanitization of all stainless metal tools and workspace between every luxury guest booking.",
    iconName: "ShieldCheck"
  },
  {
    id: "r6",
    title: "Welcoming Premium Atmosphere",
    description: "A beautifully appointed, clean, quiet, and private sanctuary designed to make every client feel instantly at home.",
    iconName: "Smile"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t1",
    name: "Mariko Allen",
    review: "Nicole took time to do the intricate design on my nails and the result was amazing. Subtle colour, gorgeous drawing and perfectly positioned stones.",
    rating: 5,
    date: "June 2026",
    avatar: "M"
  },
  {
    id: "t2",
    name: "Maya Pokorska",
    review: "The atmosphere is so nice and the nail technicians are amazing. They recreated a complicated design perfectly and I was so happy with the result.",
    rating: 5,
    date: "June 2026",
    avatar: "M"
  },
  {
    id: "t3",
    name: "Lauren Gimber",
    review: "The salon is quiet, welcoming and professional. They took so much time with my nails and recreated a complicated design beautifully.",
    rating: 5,
    date: "May 2026",
    avatar: "L"
  },
  {
    id: "t4",
    name: "Ellen Reeve",
    review: "I have very short bitten nails and they made me feel comfortable from the beginning. The results were exactly what I hoped for.",
    rating: 5,
    date: "April 2026",
    avatar: "E"
  },
  {
    id: "t5",
    name: "Charlene",
    review: "Absolutely loved my experience. The staff were welcoming and professional. My nails looked stunning with a flawless finish.",
    rating: 5,
    date: "June 2026",
    avatar: "C"
  },
  {
    id: "t6",
    name: "Amy Nichols",
    review: "My gel nails always look amazing, last for weeks and my natural nails have never been healthier.",
    rating: 5,
    date: "May 2026",
    avatar: "A"
  },
  {
    id: "t7",
    name: "Zoe Morley",
    review: "This is the best nail salon I have been to. The salon is extremely clean and hygienic and the results always last.",
    rating: 5,
    date: "June 2026",
    avatar: "Z"
  },
  {
    id: "t8",
    name: "Louise Brown",
    review: "Everyone is friendly, accommodating and fantastic at their job. The quality of work is consistently excellent.",
    rating: 5,
    date: "May 2026",
    avatar: "L"
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "port1",
    title: "Luxury BIAB Nails",
    category: "BIAB Nails",
    imageUrl: "/portfolio/p1.png",
    description: "Premium builder gel base polished to high perfection with durable protection structures."
  },
  {
    id: "port2",
    title: "Creative Nail Artistry",
    category: "Custom Nail Design",
    imageUrl: "/portfolio/p2.png",
    description: "Intricate hand-drawn custom detail design showcasing beautiful floral line artwork."
  },
  {
    id: "port3",
    title: "Acrylic Nail Extensions",
    category: "Acrylic Nail Extensions",
    imageUrl: "/portfolio/p3.png",
    description: "Strong, beautiful full extensions layered with highly glossy, durable topcoat finishes."
  },
  {
    id: "port4",
    title: "Signature Nail Art & Strengthening",
    category: "Signature Nail Art",
    imageUrl: "/portfolio/p4.png",
    description: "Elegant custom brushwork on strong native builder gel overlays for absolute longevity."
  },
  {
    id: "port5",
    title: "Premium Gel Polish Design",
    category: "Premium Gel Nails",
    imageUrl: "/portfolio/p5.png",
    description: "Gorgeous clean lines, smooth high-intensity pigment coats, and flawless cuticle alignment."
  }
];

export const SALON_INFO = {
  name: "Love Nails",
  owner: "Love Nails Team",
  locationName: "Norwich, United Kingdom",
  address: "2 St Gregorys Alley, Norwich NR2 1ER, United Kingdom",
  phone: "+44 7506 598440",
  whatsapp: "447506598440", // Int format for deep-link
  instagramUrl: "https://www.instagram.com/lovenailsnorwich",
  facebookUrl: "https://www.instagram.com/lovenailsnorwich",
  rating: "4.7",
  reviewsCount: "63+",
  stats: {
    experience: "Women-Owned",
    happiness: "98%",
    treatmentsCount: "63+ Reviews"
  }
};

export const OPENING_HOURS = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday", hours: "09:00 - 18:00" },
  { day: "Wednesday", hours: "09:00 - 18:00" },
  { day: "Thursday", hours: "09:00 - 20:00 (Late Night)" },
  { day: "Friday", hours: "09:00 - 18:00" },
  { day: "Saturday", hours: "09:00 - 16:00" },
  { day: "Sunday", hours: "Closed" }
];
