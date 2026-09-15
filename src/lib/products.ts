import {
  LOGO_URL as LOGO, IMAGE_CUTOFF, IMAGE_MITER, IMAGE_GENERATOR, IMAGE_ARMATURE, IMAGE_BLADE,
  IMAGE_ROTARY_HAMMER, IMAGE_CORDLESS_DRILL, IMAGE_SAW_CHAIN, IMAGE_ANGLE_GRINDER, IMAGE_IMPACT_DRILL, IMAGE_DEMOLITION_HAMMER,
  IMAGE_STRAIGHT_GRINDER, IMAGE_XPT405_ANGLE_GRINDER, IMAGE_DRYWALL_SANDER, IMAGE_SCREWDRIVER_SET, IMAGE_CONCRETE_VIBRATOR, IMAGE_WELDING_MACHINE,
} from "@/assets/images";

export const BUSINESS_EMAIL = "YOUR_EMAIL_HERE";
export const LOGO_URL = LOGO;

export type Product = {
  id: string;
  productName: string;
  category: string;
  subcategory: string;
  brand?: string;
  model?: string;
  productCode?: string;
  shortDescription: string;
  description: string;
  image: string;
  galleryImages: string[];
  specifications: Record<string, string>;
  features: string[];
  applications: string[];
  availability: string;
  featured: boolean;
  newProduct: boolean;
  keywords: string[];
};

export const products: Product[] = [
  {
    id: "divsplus-14-cut-off-wheels",
    productName: `Div’sPlus+ 14" Cut-Off Wheels for Stainless Steel | 20 Pcs | 355×2.5×25.4 mm | High-Speed Cutting Disc`,
    category: "Cutting Tools / Abrasives",
    subcategory: "Cut-Off Wheels",
    brand: "Div’sPlus+",
    shortDescription: "High-speed cut-off wheels supplied as a 20-piece pack for stainless steel cutting.",
    description: "Div’sPlus+ cut-off wheels are intended for high-speed stainless steel cutting. The pack contains 20 discs in the specified 355 × 2.5 × 25.4 mm size.",
    image: IMAGE_CUTOFF,
    galleryImages: [IMAGE_CUTOFF],
    specifications: { Brand: "Div’sPlus+", Size: "355 × 2.5 × 25.4 mm", Quantity: "20 Pcs", Application: "Stainless Steel", Type: "High-Speed Cutting Disc" },
    features: ["High-speed cutting", "20-piece pack"],
    applications: ["Stainless steel cutting"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: false,
    keywords: ["abrasive", "cut off wheel", "cutting disc", "355mm", "stainless steel"],
  },
  {
    id: "heavy-duty-compound-miter-saw",
    productName: "Heavy-Duty Compound Miter Saw | Adjustable Angle Cutting Machine | Precision Wood & Metal Cutting Saw",
    category: "Power Tools / Cutting Tools",
    subcategory: "Miter Saws",
    shortDescription: "A heavy-duty compound miter saw for adjustable-angle precision cutting in wood and metal.",
    description: "This compound miter saw is built for precise wood and metal cutting, with adjustable-angle operation and heavy-duty construction.",
    image: IMAGE_MITER,
    galleryImages: [IMAGE_MITER],
    specifications: { Type: "Compound Miter Saw", Application: "Wood & Metal Cutting" },
    features: ["Adjustable Angle", "Precision Cutting", "Heavy-Duty Construction"],
    applications: ["Wood cutting", "Metal cutting"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: false,
    keywords: ["miter saw", "compound saw", "angle cutting", "wood", "metal"],
  },
  {
    id: "gaocheng-ga-3600e-generator",
    productName: "GAOCHENG GA-3600E 3.0KW Portable Petrol Generator | 230V | Heavy-Duty Power Generator with Wheel Kit",
    category: "Generators / Power Equipment",
    subcategory: "Portable Generators",
    brand: "GAOCHENG",
    model: "GA-3600E",
    shortDescription: "A 3.0KW, 230V portable petrol generator supplied with a wheel kit for industrial power generation.",
    description: "The GAOCHENG GA-3600E is a heavy-duty portable petrol generator rated at 3.0KW and 230V, with a wheel kit for easier movement.",
    image: IMAGE_GENERATOR,
    galleryImages: [IMAGE_GENERATOR],
    specifications: { Brand: "GAOCHENG", Model: "GA-3600E", Power: "3.0KW", Voltage: "230V", Fuel: "Petrol", Type: "Portable Generator", Feature: "Wheel Kit" },
    features: ["Portable design", "Wheel Kit", "Heavy-duty power generation"],
    applications: ["Power generation", "Industrial use"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["generator", "petrol", "3.0KW", "230V", "portable", "GA-3600E"],
  },
  {
    id: "mkr-jumbo-mt0810-armature",
    productName: "MKR JUMBO MT0810 Armature | Heavy-Duty Motor Armature Rotor | Professional Series for Industrial Use",
    category: "Motor Parts / Electrical Components",
    subcategory: "Armatures",
    brand: "MKR JUMBO",
    model: "MT0810",
    shortDescription: "A professional-series heavy-duty motor armature rotor for industrial use.",
    description: "The MKR JUMBO MT0810 is a professional-series armature rotor intended for heavy-duty industrial motor applications.",
    image: IMAGE_ARMATURE,
    galleryImages: [IMAGE_ARMATURE],
    specifications: { Brand: "MKR JUMBO", Model: "MT0810", "Product Type": "Armature Rotor", Series: "Professional Series", Application: "Industrial Use" },
    features: ["Heavy-duty motor component", "Professional Series"],
    applications: ["Industrial use", "Motor armature replacement"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["armature", "rotor", "motor parts", "MT0810", "electrical components"],
  },
  {
    id: "tra-power-150mm-diamond-saw-blade",
    productName: "TRA-POWER 150mm Diamond Saw Blade | 22.23mm Bore | 11 Segments | Extreme Speed & Precision",
    category: "Cutting Tools / Diamond Tools",
    subcategory: "Diamond Saw Blades",
    brand: "TRA-POWER",
    shortDescription: "A 150mm diamond saw blade with a 22.23mm bore and 11 segments for high-speed precision cutting.",
    description: "This TRA-POWER diamond saw blade combines a 150mm diameter, 22.23mm bore and 11 segments for high-speed, precise cutting.",
    image: IMAGE_BLADE,
    galleryImages: [IMAGE_BLADE],
    specifications: { Brand: "TRA-POWER", Diameter: "150mm", Bore: "22.23mm", Segments: "11" },
    features: ["High Speed", "Precision Cutting"],
    applications: ["Precision cutting"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["diamond", "saw blade", "150mm", "22.23mm", "11 segments", "TRA-POWER"],
  },

  {
    id: "divs-rc-heavy-duty-rotary-hammer-drill",
    productName: "Div’s RC Heavy-Duty Rotary Hammer Drill | Electric Demolition & Concrete Drilling Machine | Professional Power Tool",
    category: "Power Tools / Drilling & Demolition",
    subcategory: "Rotary Hammers",
    brand: "Div’s RC",
    shortDescription: "Heavy-duty electric rotary hammer drill for concrete drilling and demolition work.",
    description: "The Div’s RC rotary hammer drill is a professional heavy-duty machine built for concrete drilling and demolition applications, with an anti-vibration (AVT) handle system and a 360° auxiliary handle.",
    image: IMAGE_ROTARY_HAMMER,
    galleryImages: [IMAGE_ROTARY_HAMMER],
    specifications: { Brand: "Div’s RC", Type: "Rotary Hammer Drill", Duty: "Heavy Duty", Handle: "Anti-Vibration (AVT)", "Auxiliary Handle": "360° Rotating", Power: "Electric" },
    features: ["Heavy-duty build", "Anti-vibration handle", "360° rotating auxiliary handle", "Concrete drilling and demolition modes"],
    applications: ["Concrete drilling", "Demolition work", "Construction sites"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["rotary hammer", "demolition", "concrete drilling", "Divs RC", "AVT", "power tool"],
  },
  {
    id: "divs-pro-21v-cordless-impact-drill-kit",
    productName: "Divs Pro 21V Heavy-Duty Cordless Impact Drill Kit | Professional Power Tool Set",
    category: "Power Tools / Drilling & Demolition",
    subcategory: "Cordless Drills",
    brand: "Divs Pro",
    model: "DPT 5011",
    shortDescription: "21V cordless impact drill kit with two Li-ion batteries, charger, bits and carry case.",
    description: "The Divs Pro DPT 5011 is a 21V heavy-duty cordless impact drill kit supplied as a complete professional set with two Li-ion batteries, charger, drill and driver bits, flexible extension and a moulded carry case.",
    image: IMAGE_CORDLESS_DRILL,
    galleryImages: [IMAGE_CORDLESS_DRILL],
    specifications: { Brand: "Divs Pro", Model: "DPT 5011", Voltage: "21V", Battery: "Li-ion, 2 included", Type: "Cordless Impact Drill Kit", Duty: "Heavy Duty", Case: "Moulded Carry Case" },
    features: ["21V Li-ion cordless power", "Two batteries included", "Adjustable torque collar", "Complete bit set and carry case"],
    applications: ["Drilling", "Driving screws", "Workshop and site use"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["cordless drill", "21V", "impact drill", "Divs Pro", "DPT 5011", "kit set", "battery"],
  },
  {
    id: "divs-eco-22-inch-chainsaw-saw-chain",
    productName: "Divs Eco 22-Inch Chainsaw Chain | Replacement Saw Chain for Chainsaws",
    category: "Power Tools / Cutting Tools",
    subcategory: "Saw Chains",
    brand: "Divs Eco",
    shortDescription: "22-inch replacement saw chain for chainsaws, manufactured by an ISO9001 registered company.",
    description: "The Divs Eco 22-inch saw chain is a replacement chainsaw chain supplied in retail packaging and manufactured by an ISO9001 registered company.",
    image: IMAGE_SAW_CHAIN,
    galleryImages: [IMAGE_SAW_CHAIN],
    specifications: { Brand: "Divs Eco", Length: "22 inch", Type: "Chainsaw Saw Chain", Manufacturing: "ISO9001 Registered Company" },
    features: ["22-inch length", "Replacement chainsaw chain", "Retail blister packaging"],
    applications: ["Chainsaw cutting", "Wood cutting", "Chain replacement"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["saw chain", "chainsaw", "22 inch", "Divs Eco", "replacement chain"],
  },
  {
    id: "super-tough-st-2015-angle-grinder",
    productName: "Super Tough ST-2015 800W Angle Grinder | 100mm Disc | 11,000 RPM | Copper Motor | Professional Power Tool",
    category: "Power Tools / Cutting Tools",
    subcategory: "Angle Grinders",
    brand: "Super Tough",
    model: "ST-2015",
    shortDescription: "800W angle grinder with 100mm disc, 11,000 RPM and a copper motor.",
    description: "The Super Tough ST-2015 Soul Series angle grinder delivers 800W on a 220V~50Hz supply with a 100mm disc and 11,000 RPM no-load speed, driven by a copper motor.",
    image: IMAGE_ANGLE_GRINDER,
    galleryImages: [IMAGE_ANGLE_GRINDER],
    specifications: { Brand: "Super Tough", Model: "ST-2015", Series: "Soul Series", Power: "800W", "Disc Size": "100mm", Speed: "11,000 RPM", Supply: "220V~50Hz", Motor: "Copper Motor" },
    features: ["Copper motor", "100mm disc capacity", "11,000 RPM no-load speed", "Side auxiliary handle"],
    applications: ["Grinding", "Metal cutting", "Surface finishing"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["angle grinder", "800W", "100mm", "11000 RPM", "Super Tough", "ST-2015", "copper motor"],
  },
  {
    id: "super-tough-st-2009-impact-drill",
    productName: "Super Tough 750W Impact Drill ST 2009 | Heavy-Duty Professional Power Drill | 13mm Chuck",
    category: "Power Tools / Drilling & Demolition",
    subcategory: "Impact Drills",
    brand: "Super Tough",
    model: "ST 2009",
    shortDescription: "750W heavy-duty impact drill with a 13mm chuck, variable speed and forward/reverse.",
    description: "The Super Tough ST 2009 Soul Series impact drill is a 750W heavy-duty professional drill with a 13mm chuck, variable speed control, forward/reverse operation and a copper motor.",
    image: IMAGE_IMPACT_DRILL,
    galleryImages: [IMAGE_IMPACT_DRILL],
    specifications: { Brand: "Super Tough", Model: "ST 2009", Series: "Soul Series", Power: "750W", "Chuck Size": "13mm", Speed: "Variable Speed", Rotation: "Forward / Reverse", Motor: "Copper Motor" },
    features: ["750W copper motor", "13mm keyed chuck", "Variable speed trigger", "Forward/reverse switch", "Auxiliary side handle"],
    applications: ["Masonry drilling", "Wood and metal drilling", "Site and workshop use"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["impact drill", "750W", "13mm chuck", "Super Tough", "ST 2009", "variable speed"],
  },
  {
    id: "tra-power-xpt-517-demolition-hammer",
    productName: "TRA-POWER XPT 517 Heavy-Duty Demolition Hammer | HEX Tool Holder | Anti-Vibration Handle | Professional Grade",
    category: "Power Tools / Drilling & Demolition",
    subcategory: "Demolition Hammers",
    brand: "TRA-POWER",
    model: "XPT 517",
    shortDescription: "Professional-grade demolition hammer with HEX tool holder and anti-vibration handle.",
    description: "The TRA-POWER XPT 517 is a heavy-duty, professional-grade demolition hammer built for high-impact breaking work, with a HEX tool holder, anti-vibration main handle, 360° auxiliary handle and trigger switch.",
    image: IMAGE_DEMOLITION_HAMMER,
    galleryImages: [IMAGE_DEMOLITION_HAMMER],
    specifications: { Brand: "TRA-POWER", Model: "XPT 517", Type: "Demolition Hammer", "Tool Holder": "HEX", Handle: "Anti-Vibration", "Auxiliary Handle": "360°", Duty: "Heavy Duty" },
    features: ["Powerful motor", "Heavy-duty build", "HEX tool holder", "Anti-vibration handle", "360° auxiliary handle"],
    applications: ["Demolition work", "Concrete breaking", "Construction sites"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["demolition hammer", "XPT 517", "TRA-POWER", "HEX", "anti-vibration", "breaker"],
  },

  // ==================== ADD NEW PRODUCTS HERE ====================
  // Append future Product entries below this marker. Keep existing entries unchanged.
];

export type Category = { slug: string; name: string; description: string; subcategories: string[] };

const categoryDescriptions: Record<string, string> = {
  "Cutting Tools / Abrasives": "Abrasive cutting products for clean, efficient material removal.",
  "Power Tools / Cutting Tools": "Professional powered cutting equipment for workshop and site use.",
  "Generators / Power Equipment": "Portable power equipment for industrial and professional requirements.",
  "Motor Parts / Electrical Components": "Motor components and electrical replacement parts for industrial equipment.",
  "Cutting Tools / Diamond Tools": "Diamond cutting tools designed for speed and precision.",
  "Power Tools / Drilling & Demolition": "Rotary hammers, impact drills and breakers for drilling and demolition work.",
};

export const categories: Category[] = Array.from(new Set(products.map((product) => product.category))).map((name) => ({
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  description: categoryDescriptions[name] ?? "Industrial products for professional requirements.",
  subcategories: Array.from(new Set(products.filter((product) => product.category === name).map((product) => product.subcategory))),
}));

export function getProduct(id: string) { return products.find((product) => product.id === id); }
export function getCategory(slug: string) { return categories.find((category) => category.slug === slug); }
export function searchProducts(query: string, source = products) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return source;
  return source.filter((product) => JSON.stringify({ ...product, image: undefined, galleryImages: undefined }).toLowerCase().includes(normalized));
}
