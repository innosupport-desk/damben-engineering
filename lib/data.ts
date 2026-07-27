export const CONTACT = {
  phones: [
    { label: "0703 131 2639", tel: "+2347031312639" },
    { label: "0904 703 0322", tel: "+2349047030322" },
  ],
  email: "charlesslim2010@gmail.com",
  whatsapp:
    "https://wa.me/2347031312639?text=Hello%20Damben%20Nig.%20Limited%2C%20I%27d%20like%20a%20quote.",
};

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const SERVICES = [
  {
    id: "geophysical-survey",
    tag: "01",
    icon: "radar",
    title: "Geophysical Survey",
    desc: "Underground investigation using electrical resistivity methods to map soil strata and pinpoint the most productive drilling location — before any rig arrives on site.",
  },
  {
    id: "borehole-drilling",
    tag: "02",
    icon: "drill",
    title: "Borehole Drilling",
    desc: "Professional drilling with modern rotary rigs for residential, commercial and industrial clients — cased, developed and tested to standard.",
  },
  {
    id: "borehole-installation",
    tag: "03",
    icon: "pump",
    title: "Borehole Installation",
    desc: "Complete water system setup, engineered for your demand:",
    items: [
      "Submersible & surface pumps",
      "Overhead & surface tanks",
      "Plumbing & reticulation",
      "Solar pumping systems",
      "Control panels",
    ],
  },
  {
    id: "borehole-flushing",
    tag: "04",
    icon: "droplet",
    title: "Borehole Flushing",
    desc: "Professional flushing and rehabilitation to clear sediment, restore yield and improve water quality on existing boreholes.",
  },
  {
    id: "interlock",
    tag: "05",
    icon: "paving",
    title: "Interlock Supply & Installation",
    desc: "Premium interlocking paving stones, supplied and laid for estates, schools, homes and commercial premises — compacted, edged and finished properly.",
  },
  {
    id: "granite",
    tag: "06",
    icon: "granite",
    title: "Granite Supply & Installation",
    desc: "Quality granite aggregates in all standard sizes, delivered to site for foundations, concrete works and road construction.",
  },
];

export const PROCESS = [
  { title: "Consultation", desc: "We listen to your water or construction need, your site conditions and your budget, then advise on the right approach." },
  { title: "Site Inspection", desc: "Our engineers visit your location to assess access, terrain and existing infrastructure." },
  { title: "Geophysical Survey", desc: "Electrical resistivity sounding maps the underground strata and identifies the best drilling point and expected depth." },
  { title: "Quotation", desc: "A transparent, itemized quote based on real survey data — no guesswork, no hidden costs." },
  { title: "Project Execution", desc: "Drilling, installation or civil works carried out by our crew with modern equipment, to schedule." },
  { title: "Quality Inspection", desc: "Yield testing, water quality checks and workmanship review before we call the job done." },
  { title: "Delivery", desc: "Formal handover with guidance on operation and maintenance — and our support after commissioning." },
];

export type ProjectCategory =
  | "borehole"
  | "interlock"
  | "granite"
  | "water"
  | "construction";

export const PROJECT_FILTERS: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "borehole", label: "Borehole" },
  { id: "interlock", label: "Interlocking" },
  { id: "granite", label: "Granite" },
  { id: "water", label: "Water Installations" },
  { id: "construction", label: "Construction" },
];

export const PROJECTS: {
  title: string;
  cat: ProjectCategory;
  catLabel: string;
  meta: string;
  art: "rig" | "tank" | "paving" | "aggregate" | "survey" | "building";
}[] = [
  { title: "Residential Borehole — Lagos", cat: "borehole", catLabel: "Borehole", meta: 'DEPTH 110M · 6" CASING', art: "rig" },
  { title: "Solar Water System — Estate", cat: "water", catLabel: "Water", meta: "SOLAR PUMP · 10,000L", art: "tank" },
  { title: "School Compound Paving", cat: "interlock", catLabel: "Interlock", meta: "1,200 SQM · HERRINGBONE", art: "paving" },
  { title: "Granite Supply — Site Delivery", cat: "granite", catLabel: "Granite", meta: '3/4" AGGREGATE · 40 TONS', art: "aggregate" },
  { title: "Industrial Borehole — Factory", cat: "borehole", catLabel: "Borehole", meta: "INDUSTRIAL · VES SURVEY", art: "survey" },
  { title: "Residential Construction", cat: "construction", catLabel: "Construction", meta: "CIVIL WORKS · DUPLEX", art: "building" },
];

export const TESTIMONIALS = [
  { quote: "Damben Nig. Limited delivered our borehole within schedule. Excellent service.", who: "Estate Client — Lagos" },
  { quote: "Professional team with quality equipment. The survey found water exactly where they said it would be.", who: "Commercial Client — Ibadan" },
  { quote: "They handled our interlocking and drainage neatly, and cleaned up the site properly after handover.", who: "School Proprietor — Ogun State" },
];

export const WHY_STATS = [
  { value: 250, suffix: "+", label: "Boreholes completed" },
  { value: 120, suffix: "+", label: "Water installations" },
  { value: 85, suffix: "+", label: "Paving & civil projects" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
];

export const WHY_POINTS = [
  "Experienced engineers",
  "Modern equipment",
  "Fast project delivery",
  "Affordable pricing",
  "Quality workmanship",
  "Customer satisfaction",
];

export type FloorPlanRoom = { name: string; dims: string; area: string };

export const FLOOR_PLANS: {
  id: string;
  title: string;
  subtitle: string;
  beds: number;
  baths: number;
  area: string;
  footprint: string;
  scale: string;
  ceilingHeight?: string;
  highlights: string[];
  rooms: FloorPlanRoom[];
  notes?: string[];
}[] = [
  {
    id: "modern-4bed-135",
    title: "Modern 4-Bedroom Apartment",
    subtitle: "Executive family version",
    beds: 4,
    baths: 3,
    area: "135.0 m²",
    footprint: "13.50m × 10.00m",
    scale: "1:100",
    ceilingHeight: "2.7m",
    highlights: [
      "Master bedroom with private ensuite",
      "Bedrooms 2–4 each fitted with a wardrobe",
      "Two additional shared bathrooms",
      "Separate kitchen with dedicated laundry",
      "Living & dining opening to a full-width balcony",
    ],
    rooms: [
      { name: "Bedroom 1 (Master)", dims: "3.6 × 3.4m", area: "12.2 m²" },
      { name: "Bedroom 2", dims: "3.2 × 3.4m", area: "10.9 m²" },
      { name: "Bedroom 3", dims: "3.2 × 3.2m", area: "10.2 m²" },
      { name: "Bedroom 4", dims: "3.0 × 3.2m", area: "9.6 m²" },
      { name: "Ensuite", dims: "1.8 × 2.4m", area: "4.3 m²" },
      { name: "Bath 2", dims: "1.8 × 2.2m", area: "4.0 m²" },
      { name: "Bath 3", dims: "1.8 × 2.2m", area: "4.0 m²" },
      { name: "Living Room", dims: "3.6 × 4.2m", area: "15.1 m²" },
      { name: "Dining", dims: "3.2 × 3.2m", area: "10.2 m²" },
      { name: "Kitchen", dims: "3.2 × 3.0m", area: "9.6 m²" },
      { name: "Laundry", dims: "1.5 × 1.6m", area: "2.4 m²" },
      { name: "Balcony", dims: "5.8 × 1.8m", area: "10.4 m²" },
    ],
    notes: [
      "All ceiling heights 2.7m.",
      "Floors: timber / tiles as noted.",
      "Windows: aluminium frame, double glazed.",
    ],
  },
  {
    id: "modern-3bed-95",
    title: "Modern 3-Bedroom Apartment",
    subtitle: "Ideal for a standard family plot",
    beds: 3,
    baths: 2,
    area: "95.0 m²",
    footprint: "11.80m × 9.60m",
    scale: "1:100",
    highlights: [
      "Master bedroom with private ensuite and walk-in wardrobe",
      "Bedrooms 2 & 3 share Bathroom 2",
      "Open-plan living & dining flowing to a large balcony",
      "Enclosed kitchen, separate from the living area",
      "Central hallway entry keeps the bedroom wing private",
    ],
    rooms: [
      { name: "Bedroom 1 (Master)", dims: "3.6 × 3.2m", area: "11.5 m²" },
      { name: "Bedroom 2", dims: "3.2 × 3.0m", area: "9.6 m²" },
      { name: "Bedroom 3", dims: "3.2 × 3.0m", area: "9.6 m²" },
      { name: "Bathroom 2", dims: "1.8 × 2.0m", area: "3.6 m²" },
      { name: "Living Room", dims: "4.0 × 3.8m", area: "15.2 m²" },
      { name: "Dining Area", dims: "3.0 × 2.8m", area: "8.4 m²" },
      { name: "Kitchen", dims: "2.6 × 2.6m", area: "6.8 m²" },
      { name: "Balcony", dims: "1.4 × 5.6m", area: "7.8 m²" },
    ],
    notes: [
      "Bathroom 1 is a private ensuite off the master bedroom (WC, 0.9 × 0.9m shower, basin/vanity) — not separately dimensioned on the source plan.",
      "Hallway 1.2m wide. Master wardrobe/closet 2.4m, Bedroom 3 wardrobe 1.8m.",
    ],
  },
];
