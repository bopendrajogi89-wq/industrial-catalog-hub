import {
  LOGO_URL as LOGO, IMAGE_CUTOFF, IMAGE_MITER, IMAGE_GENERATOR, IMAGE_ARMATURE, IMAGE_BLADE,
  IMAGE_ROTARY_HAMMER, IMAGE_CORDLESS_DRILL, IMAGE_SAW_CHAIN, IMAGE_ANGLE_GRINDER, IMAGE_IMPACT_DRILL, IMAGE_DEMOLITION_HAMMER,
  IMAGE_STRAIGHT_GRINDER, IMAGE_XPT405_ANGLE_GRINDER, IMAGE_DRYWALL_SANDER, IMAGE_SCREWDRIVER_SET, IMAGE_CONCRETE_VIBRATOR, IMAGE_WELDING_MACHINE,
  IMAGE_LINK_VITRON_DOOR_LOCK, IMAGE_LINK_BIO_TOUCH_PADLOCK, IMAGE_DIVS_PLUS_DIAMOND_CUP_WHEEL, IMAGE_SUN_5800_CHAINSAW,
  IMAGE_DIVS_PRO_ANGLE_GRINDER_STAND, IMAGE_METRAVI_EARTH_TESTER,
} from "@/assets/images";

export const BUSINESS_EMAIL = "vanshdeepagarwal9554@gmail.com";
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
  {
    id: "tra-power-xpt-410-straight-grinder",
    productName: "TRA-POWER XPT 410 Straight Grinder | Professional Heavy-Duty Straight Die Grinder with Wheel Guard",
    category: "Power Tools / Cutting Tools",
    subcategory: "Straight Grinders",
    brand: "TRA-POWER",
    model: "XPT 410",
    shortDescription: "Heavy-duty straight grinder with wheel guard for mounted flap wheels and precision grinding.",
    description: "The TRA-POWER XPT 410 is a professional heavy-duty straight grinder built for power, precision and durability. It features a wheel guard, externally accessible carbon brush holder and a rear power switch, making it ideal for mounted flap wheels and detail grinding work.",
    image: IMAGE_STRAIGHT_GRINDER,
    galleryImages: [IMAGE_STRAIGHT_GRINDER],
    specifications: { Brand: "TRA-POWER", Model: "XPT 410", Type: "Straight Grinder", Guard: "Wheel Guard", Brushes: "External Carbon Brush Holder", Use: "Professional" },
    features: ["High performance", "Durable construction", "Smooth operation", "Mounted flap wheel ready"],
    applications: ["Precision grinding", "Deburring", "Surface finishing", "Professional use"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["straight grinder", "die grinder", "XPT 410", "TRA-POWER", "flap wheel"],
  },
  {
    id: "tra-power-xpt-405-angle-grinder",
    productName: `TRA-POWER XPT 405 Angle Grinder | 405W Heavy-Duty Professional Grinder | 100mm (4") Disc`,
    category: "Power Tools / Cutting Tools",
    subcategory: "Angle Grinders",
    brand: "TRA-POWER",
    model: "XPT 405",
    shortDescription: `405W angle grinder with a 100mm (4") disc, 2-position side handle and efficient cooling.`,
    description: `The TRA-POWER XPT 405 is a heavy-duty professional angle grinder rated at 405W with a 100mm (4") disc. It features a locking pin, 2-position side handle, wheel guard and efficient air inlet/outlet cooling for safe, reliable high-speed operation.`,
    image: IMAGE_XPT405_ANGLE_GRINDER,
    galleryImages: [IMAGE_XPT405_ANGLE_GRINDER],
    specifications: { Brand: "TRA-POWER", Model: "XPT 405", Power: "405W", "Disc Size": `100mm (4")`, Handle: "2-Position Side Handle", Safety: "Wheel Guard & Locking Pin" },
    features: ["Powerful performance", "Durable construction", "Efficient cooling", "Safe & reliable design"],
    applications: ["Grinding", "Metal cutting", "Surface finishing"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["angle grinder", "405W", "100mm", "XPT 405", "TRA-POWER"],
  },
  {
    id: "tra-power-drywall-sander",
    productName: "TRA-POWER Drywall Sander | Variable Speed Wall & Ceiling Sander | LED Light & Dust Extraction",
    category: "Power Tools / Cutting Tools",
    subcategory: "Sanders",
    brand: "TRA-POWER",
    shortDescription: "Variable speed drywall sander with built-in LED light ring and dust-extraction-ready design.",
    description: "The TRA-POWER drywall sander is designed for smooth surfaces with less effort and a professional finish. It offers variable speed control, a switch lock button, an LED light ring around the sanding pad, a vacuum controller for dust extraction and an ergonomic side handle.",
    image: IMAGE_DRYWALL_SANDER,
    galleryImages: [IMAGE_DRYWALL_SANDER],
    specifications: { Brand: "TRA-POWER", Type: "Drywall Sander", Speed: "Variable Speed Control", Lighting: "Built-in LED Light Ring", "Dust Control": "Dust Extraction Ready with Vacuum Controller" },
    features: ["Variable speed", "LED light ring", "Dust extraction ready", "Ergonomic handle"],
    applications: ["Drywall sanding", "Wall putty finishing", "Ceiling sanding", "Smooth surface preparation"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["drywall sander", "wall sander", "ceiling sander", "LED", "dust extraction", "TRA-POWER"],
  },
  {
    id: "evertool-slotted-screwdriver-set",
    productName: "EVERTOOL Slotted Screwdriver Set – Heavy-Duty Flat Head Screwdrivers with Non-Slip Grip",
    category: "Hand Tools",
    subcategory: "Screwdrivers",
    brand: "EVERTOOL",
    shortDescription: "Heavy-duty flat head (slotted) screwdrivers with durable non-slip grip handles and high-strength steel shafts.",
    description: "The EVERTOOL slotted screwdriver set pairs heavy-duty flat head tips with durable, non-slip grip handles and high-strength steel shafts for dependable everyday fastening work.",
    image: IMAGE_SCREWDRIVER_SET,
    galleryImages: [IMAGE_SCREWDRIVER_SET],
    specifications: { Brand: "EVERTOOL", Type: "Flat Head (Slotted) Screwdriver Set", Handle: "Durable Non-Slip Grip", Shaft: "High-Strength Steel" },
    features: ["Durable handle", "Non-slip grip", "High-strength steel shaft", "Flat head (slotted) tip"],
    applications: ["Fastening and loosening slotted screws", "Workshop and site use", "Maintenance work"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["screwdriver", "slotted", "flat head", "EVERTOOL", "hand tool", "set"],
  },
  {
    id: "divs-gold-dg-140-concrete-vibrator",
    productName: "Divs Gold DG 140 Concrete Vibrator | Heavy-Duty Professional Concrete Vibrating Machine",
    category: "Construction Equipment",
    subcategory: "Concrete Vibrators",
    brand: "Divs Gold",
    model: "DG 140",
    shortDescription: "Heavy-duty concrete vibrator with protective roll frame for professional compaction work.",
    description: "The Divs Gold DG 140 is a heavy-duty professional concrete vibrating machine, built with a robust motor body and a full protective roll frame for demanding construction site use.",
    image: IMAGE_CONCRETE_VIBRATOR,
    galleryImages: [IMAGE_CONCRETE_VIBRATOR],
    specifications: { Brand: "Divs Gold", Model: "DG 140", Type: "Concrete Vibrator", Duty: "Heavy Duty", Frame: "Protective Roll Frame" },
    features: ["Heavy-duty motor", "Protective roll frame", "Professional-grade build"],
    applications: ["Concrete compaction", "Construction sites", "Foundations and slabs"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["concrete vibrator", "DG 140", "Divs Gold", "construction", "compaction"],
  },
  {
    id: "skyarc-arc-253t-welding-machine",
    productName: "SKYARC ARC-253T IGBT Inverter Welding Machine – 253A Heavy-Duty Digital Welding Machine",
    category: "Welding Equipment",
    subcategory: "Inverter Welding Machines",
    brand: "SKYARC",
    model: "ARC-253T",
    shortDescription: "253A IGBT inverter welding machine with digital display, overheat protection and portable design.",
    description: "The SKYARC ARC-253T is a heavy-duty IGBT inverter welding machine delivering up to 253A max output. It features a digital display for accurate current control, overheat protection, an efficient cooling system and a lightweight portable design.",
    image: IMAGE_WELDING_MACHINE,
    galleryImages: [IMAGE_WELDING_MACHINE],
    specifications: { Brand: "SKYARC", Model: "ARC-253T", Type: "IGBT Inverter Welding Machine", "Max Output": "253A", Display: "Digital Current Display", Protection: "Overheat Protection" },
    features: ["IGBT technology", "Digital display", "Overheat protection", "Efficient cooling system", "Portable design"],
    applications: ["Industrial use", "Home workshop", "Fabrication", "Repair & maintenance"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["welding machine", "inverter", "IGBT", "ARC-253T", "SKYARC", "253A"],
  },
  {
    id: "link-smart-vitron-smart-door-lock",
    productName: "Link Smart Vitron Smart Door Lock",
    category: "Security Equipment",
    subcategory: "Smart Door Locks",
    brand: "Link Smart",
    model: "Vitron",
    shortDescription: "Digital smart door lock with fingerprint, PIN, RFID card, mobile app and manual-key access.",
    description: "The Link Smart Vitron is a digital smart door lock offering five practical access methods for homes and professional spaces: fingerprint, PIN code, RFID card, mobile app and a manual key backup.",
    image: IMAGE_LINK_VITRON_DOOR_LOCK,
    galleryImages: [IMAGE_LINK_VITRON_DOOR_LOCK],
    specifications: { Brand: "Link Smart", Model: "Vitron", Type: "Smart Door Lock", Access: "Fingerprint, PIN, RFID Card, Mobile App", Backup: "Manual Key" },
    features: ["Fingerprint access", "PIN code access", "RFID card access", "Mobile app control", "Manual key backup"],
    applications: ["Residential doors", "Office doors", "Smart home security"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["smart door lock", "Vitron", "Link Smart", "fingerprint", "PIN", "RFID", "mobile app"],
  },
  {
    id: "link-smart-bio-touch-fingerprint-pad-lock",
    productName: "Link Smart Bio Touch Fingerprint Pad Lock",
    category: "Security Equipment",
    subcategory: "Biometric Padlocks",
    brand: "Link Smart",
    model: "Bio Touch",
    shortDescription: "Keyless biometric padlock with fingerprint unlocking, durable construction and weather resistance.",
    description: "The Link Smart Bio Touch is a portable keyless padlock designed around quick fingerprint access. Its compact body combines long battery life, durable construction, weather resistance and support for multiple users.",
    image: IMAGE_LINK_BIO_TOUCH_PADLOCK,
    galleryImages: [IMAGE_LINK_BIO_TOUCH_PADLOCK],
    specifications: { Brand: "Link Smart", Model: "Bio Touch", Type: "Fingerprint Padlock", Access: "Fingerprint", Design: "Portable", Resistance: "Weather Resistant" },
    features: ["Fingerprint unlock", "Long battery life", "Durable construction", "Weather resistant", "Multiple-user support"],
    applications: ["Personal storage", "Travel luggage", "Lockers", "Portable security"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["fingerprint padlock", "Bio Touch", "Link Smart", "biometric lock", "keyless", "portable security"],
  },
  {
    id: "divs-plus-diamond-cup-wheel",
    productName: "Div’s Plus+ Diamond Cup Wheel",
    category: "Cutting Tools / Diamond Tools",
    subcategory: "Diamond Cup Wheels",
    brand: "Div’s Plus+",
    shortDescription: "Four-segment 4-inch wet diamond cup wheel for marble, granite and tile work.",
    description: "The Div’s Plus+ diamond cup wheel is a four-segment wet-use wheel sized at 105 × 7 × 20mm. It is intended for professional work on marble, granite and tile.",
    image: IMAGE_DIVS_PLUS_DIAMOND_CUP_WHEEL,
    galleryImages: [IMAGE_DIVS_PLUS_DIAMOND_CUP_WHEEL],
    specifications: { Brand: "Div’s Plus+", Size: "105 × 7 × 20mm", Diameter: `4"`, Segments: "4", Use: "Wet", Materials: "Marble, Granite & Tile" },
    features: ["Four-segment design", "Diamond cutting surface", "Wet-use configuration", "105mm diameter"],
    applications: ["Marble work", "Granite work", "Tile work"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["diamond cup wheel", "4 inch", "105mm", "marble", "granite", "tile", "wet cutting"],
  },
  {
    id: "sun-5800-petrol-chainsaw",
    productName: "SUN 5800 Petrol Chainsaw",
    category: "Power Tools / Cutting Tools",
    subcategory: "Chainsaws",
    brand: "SUN",
    model: "5800",
    shortDescription: "Heavy-duty petrol chainsaw with a 58cc engine and 22-inch bar for demanding wood cutting.",
    description: "The SUN 5800 is a high-performance petrol chainsaw built for tough cutting jobs. Its 58cc engine, 22-inch guide bar and .325-inch chain pitch suit tree cutting, wood processing, farm use and construction work.",
    image: IMAGE_SUN_5800_CHAINSAW,
    galleryImages: [IMAGE_SUN_5800_CHAINSAW],
    specifications: { Brand: "SUN", Model: "5800", Engine: "58cc", "Bar Length": `22"`, "Chain Pitch": `.325"`, Fuel: "Petrol" },
    features: ["Powerful engine", "Durable build", "Efficient cutting", "Easy handling"],
    applications: ["Tree cutting", "Wood processing", "Farm and garden use", "Construction work"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["petrol chainsaw", "SUN 5800", "58cc", "22 inch", "wood cutting", "chain saw"],
  },
  {
    id: "divs-pro-angle-grinder-stand",
    productName: "Div’s Pro Angle Grinder Stand",
    category: "Power Tools / Cutting Tools",
    subcategory: "Grinder Stands",
    brand: "Div’s Pro",
    shortDescription: "Heavy-duty adjustable angle grinder stand for stable and precise cutting or grinding work.",
    description: "The Div’s Pro angle grinder stand converts a compatible handheld grinder into a stable bench-mounted cutting setup. Its adjustable work support, spring-return arm and included fittings support precise professional operation.",
    image: IMAGE_DIVS_PRO_ANGLE_GRINDER_STAND,
    galleryImages: [IMAGE_DIVS_PRO_ANGLE_GRINDER_STAND],
    specifications: { Brand: "Div’s Pro", Type: "Angle Grinder Stand", Fit: "Universal Fit", Adjustment: "Adjustable Work Support", Mounting: "Bench-Mounted" },
    features: ["Strong build", "Universal fit", "Precise cutting support", "Easy installation", "Adjustable clamping platform"],
    applications: ["Metal cutting", "Bench grinding support", "Workshop fabrication"],
    availability: "Enquire for availability",
    featured: false,
    newProduct: true,
    keywords: ["angle grinder stand", "Divs Pro", "cutting stand", "grinding stand", "adjustable", "universal fit"],
  },
  {
    id: "metravi-mtr-1522-digital-earth-resistance-tester",
    productName: "METRAVI MTR-1522 Digital Earth Resistance Tester",
    category: "Testing & Measuring Instruments",
    subcategory: "Earth Resistance Testers",
    brand: "METRAVI",
    model: "MTR-1522",
    shortDescription: "Portable digital earth resistance tester kit with test leads, earth stakes and carrying case.",
    description: "The METRAVI MTR-1522 is a digital instrument for earth and ground resistance measurement. It provides a 0.01Ω–2000Ω measurement range, a large digital display and a complete field kit with test leads, earth stakes, instruction manual and carrying case.",
    image: IMAGE_METRAVI_EARTH_TESTER,
    galleryImages: [IMAGE_METRAVI_EARTH_TESTER],
    specifications: { Brand: "METRAVI", Model: "MTR-1522", Type: "Digital Earth Resistance Tester", "Measurement Range": "0.01Ω–2000Ω", Display: "Digital", Rating: "CAT IV 600V" },
    features: ["Wide measurement range", "Large digital display", "Portable carrying case", "Complete test accessories", "Professional-grade measurement"],
    applications: ["Industrial grounding", "Commercial installations", "Residential grounding", "Electrical projects"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["earth resistance tester", "ground resistance meter", "MTR-1522", "METRAVI", "test leads", "earth stakes"],
  },
];

export type Category = { slug: string; name: string; description: string; subcategories: string[] };

const categoryDescriptions: Record<string, string> = {
  "Cutting Tools / Abrasives": "Abrasive cutting products for clean, efficient material removal.",
  "Power Tools / Cutting Tools": "Professional powered cutting equipment for workshop and site use.",
  "Generators / Power Equipment": "Portable power equipment for industrial and professional requirements.",
  "Motor Parts / Electrical Components": "Motor components and electrical replacement parts for industrial equipment.",
  "Cutting Tools / Diamond Tools": "Diamond cutting tools designed for speed and precision.",
  "Power Tools / Drilling & Demolition": "Rotary hammers, impact drills and breakers for drilling and demolition work.",
  "Hand Tools": "Dependable hand tools for workshop, site and maintenance work.",
  "Construction Equipment": "Heavy-duty equipment for concrete and construction site applications.",
  "Welding Equipment": "Professional welding machines for fabrication, repair and industrial use.",
  "Security Equipment": "Smart access and biometric locking products for homes, offices and portable security.",
  "Testing & Measuring Instruments": "Professional electrical testing instruments for accurate field measurement.",
};

export const categories: Category[] = Array.from(new Set(products.map((product) => product.category))).map((name) => ({
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  description: categoryDescriptions[name] ?? "Industrial products for professional requirements.",
  subcategories: Array.from(new Set(products.filter((product) => product.category === name).map((product) => product.subcategory))),
}));

export function getProduct(id: string) { return products.find((product) => product.id === id); }
export function getCategory(slug: string) { return categories.find((category) => category.slug === slug); }
function searchableText(product: Product) {
  return JSON.stringify({ ...product, image: undefined, galleryImages: undefined }).toLowerCase();
}

function editDistance(a: string, b: string) {
  if (a === b) return 0;
  if (!a.length || !b.length) return Math.max(a.length, b.length);
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(row[j - 1]! + 1, prev[j]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length]!;
}

/** Allowed typos scale with word length: 3-4 chars -> 1, 5-7 -> 2, 8+ -> 3. */
function tolerance(word: string) {
  if (word.length <= 2) return 0;
  if (word.length <= 4) return 1;
  if (word.length <= 7) return 2;
  return 3;
}

/** Best fuzzy score for one query word against a haystack: 0 = exact substring, higher = worse. */
function wordScore(word: string, haystack: string, tokens: string[]) {
  if (haystack.includes(word)) return 0;
  const limit = tolerance(word);
  if (!limit) return Infinity;
  let best = Infinity;
  for (const token of tokens) {
    if (Math.abs(token.length - word.length) > limit) {
      // still allow typo inside a longer token via prefix comparison
      if (token.length > word.length) {
        const distance = editDistance(word, token.slice(0, word.length));
        if (distance <= limit) best = Math.min(best, distance + 0.5);
      }
      continue;
    }
    const distance = editDistance(word, token);
    if (distance <= limit) best = Math.min(best, distance);
    if (best === 1) break;
  }
  return best;
}

export function searchProducts(query: string, source = products) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return source;
  const words = normalized.split(/\s+/).filter(Boolean);

  const scored = source
    .map((product) => {
      const haystack = searchableText(product);
      const tokens = Array.from(new Set(haystack.split(/[^a-z0-9]+/).filter((token) => token.length > 1)));
      let total = 0;
      for (const word of words) {
        const score = wordScore(word, haystack, tokens);
        if (score === Infinity) return null;
        total += score;
      }
      // prefer matches in the product name
      const nameBonus = product.productName.toLowerCase().includes(normalized) ? -1 : 0;
      return { product, score: total + nameBonus };
    })
    .filter((entry): entry is { product: Product; score: number } => entry !== null);

  return scored.sort((a, b) => a.score - b.score).map((entry) => entry.product);
}
