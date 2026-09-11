import logoAsset from "@/assets/image.png.asset.json";
import cutoffAsset from "@/assets/image-2.png.asset.json";
import miterAsset from "@/assets/image-3.png.asset.json";
import generatorAsset from "@/assets/image-4.png.asset.json";
import armatureAsset from "@/assets/image-5.png.asset.json";
import bladeAsset from "@/assets/image-6.png.asset.json";

export const BUSINESS_EMAIL = "YOUR_EMAIL_HERE";
export const LOGO_URL = logoAsset.url;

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
    image: cutoffAsset.url,
    galleryImages: [cutoffAsset.url],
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
    image: miterAsset.url,
    galleryImages: [miterAsset.url],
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
    image: generatorAsset.url,
    galleryImages: [generatorAsset.url],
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
    image: armatureAsset.url,
    galleryImages: [armatureAsset.url],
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
    image: bladeAsset.url,
    galleryImages: [bladeAsset.url],
    specifications: { Brand: "TRA-POWER", Diameter: "150mm", Bore: "22.23mm", Segments: "11" },
    features: ["High Speed", "Precision Cutting"],
    applications: ["Precision cutting"],
    availability: "Enquire for availability",
    featured: true,
    newProduct: true,
    keywords: ["diamond", "saw blade", "150mm", "22.23mm", "11 segments", "TRA-POWER"],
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
