// ───────────────────────────────────────────────────────────────
//  MELVORIN INDUSTRIES — single source of truth for site content.
//  Everything on the website is rendered from this file; the admin panel
//  stores overrides/additions in the database and merges them at runtime.
// ───────────────────────────────────────────────────────────────

export const company = {
  name: "MELVORIN INDUSTRIES",
  brand: "MELVORIN",
  tagline: "Driven by Innovation. Built for Progress.",
  slogan: "Driven by Innovation. Built for Progress.",
  established: "2026",
  domain: "melvorin.com",
  url: "https://www.melvorin.com",
  phone: "+880 1775-036334",
  phoneRaw: "8801775036334",
  whatsapp: "https://wa.me/8801775036334",
  email: "info@melvorin.com",
  emails: {
    info: "info@melvorin.com",
    sales: "sales@melvorin.com",
    technical: "technical@melvorin.com",
    support: "support@melvorin.com",
    export: "export@melvorin.com",
    procurement: "procurement@melvorin.com",
  },
  headquarters: "Dhaka, Bangladesh",
  address: "Mirer Bazar, Gazipur, Bangladesh",
  addressLines: ["Mirer Bazar", "Gazipur", "Bangladesh"],
  hours: "Sat – Thu · 9:00 AM – 6:00 PM (BST)",
  social: {
    linkedin: "https://www.linkedin.com/company/melvorin",
    facebook: "https://www.facebook.com/melvorin",
  },
};
export type Company = typeof company;

export const nav = [
  { label: "Home", short: "Home", href: "/" },
  { label: "About Melvorin", short: "About", href: "/about" },
  { label: "Our Business", short: "Our Business", href: "/divisions", dropdown: true },
  { label: "Products & Solutions", short: "Products", href: "/products" },
  { label: "Industries We Serve", short: "Industries", href: "/industries" },
  { label: "Research & Development", short: "R&D", href: "/research-development" },
  { label: "Manufacturing & Quality", short: "Manufacturing & Quality", href: "/manufacturing-quality" },
  { label: "Sustainability", short: "Sustainability", href: "/sustainability" },
  { label: "Career", short: "Career", href: "/career" },
  { label: "Contact Us", short: "Contact", href: "/contact" },
];

// ───────── Divisions ─────────
export type DivisionStatus = "Initial Operational Business" | "Planned Business Expansion" | "Long-Term Business Development" | "Future Expansion";
export type DivisionIcon = "flask" | "building" | "drop" | "bottle" | "sparkles" | "wrench" | "factory" | "compass";
export type Division = {
  slug: string;
  no: string;
  name: string;
  short: string;
  series: string;
  status: DivisionStatus;
  active: boolean; // operational
  visible?: boolean; // shown on the live website (admin controlled)
  icon: DivisionIcon;
  image?: string;
  summary: string;
  detail: string;
  applications: string[];
  categories: { title: string; items: string[] }[];
  audience: string[];
  custom?: boolean;
};

export const divisions: Division[] = [
  {
    slug: "textile-chemicals", no: "01", name: "Textile Chemicals", short: "Textile Chemicals", series: "Division 01",
    status: "Initial Operational Business", active: true, icon: "flask", image: "/images/loom.jpg",
    summary: "Our primary business and first commercial focus: textile processing chemicals and specialty textile auxiliaries.",
    detail:
      "Textile Chemicals is the initial operational business of Melvorin Industries. The division develops, manufactures and supplies textile processing chemicals and specialty textile auxiliaries — today through a portfolio of 22 auxiliaries and 10 selected processing raw materials, backed by hands-on technical guidance.",
    applications: ["Knit & woven processing", "Garment washing", "Denim processing", "Finishing"],
    categories: [
      { title: "Textile Pretreatment Chemicals", items: ["Wetting Agents", "Scouring Agents", "Detergent Chemicals", "Sequestering Agents", "Peroxide Stabilizers", "Enzymatic Pretreatment Solutions"] },
      { title: "Textile Dyeing Auxiliaries", items: ["Leveling Agents", "Dispersing Agents", "Dye Fixing Agents", "Anti-Creasing Agents", "Dyeing Process Auxiliaries"] },
      { title: "Textile Washing Chemicals", items: ["Denim Washing Chemicals", "Garment Washing Auxiliaries", "Enzyme Washing Solutions", "Anti-Back Staining Agents", "Desizing Agents", "Bleaching Auxiliaries"] },
      { title: "Textile Finishing Chemicals", items: ["Silicone Softeners", "Hydrophilic Softeners", "Nonionic Softeners", "Hand Feel Modifiers", "Finishing Auxiliaries"] },
      { title: "Specialty Textile Solutions", items: ["Denim Processing Solutions", "Knit Processing Chemicals", "Woven Processing Chemicals", "Garment Washing Solutions", "Customized Textile Formulations"] },
    ],
    audience: ["Textile Mills", "Knit Dyeing Industries", "Woven Dyeing Industries", "Denim Industries", "Garment Washing Factories", "Textile Processing Units"],
  },
  {
    slug: "construction-chemicals-admixtures", no: "02", name: "Construction Chemicals & Admixtures", short: "Construction Chemicals", series: "Division 02",
    status: "Planned Business Expansion", active: false, icon: "building", image: "/images/construction.jpg",
    summary: "A planned division for construction chemicals, concrete technology and building-material solutions.",
    detail: "A planned business expansion covering concrete admixtures, construction chemicals, surface and flooring solutions and specialty construction products. Product ranges will be introduced once technically validated and commercially ready.",
    applications: ["Concrete admixtures", "Waterproofing", "Flooring & coatings"],
    categories: [
      { title: "Concrete Admixtures", items: ["Concrete Plasticizers", "Superplasticizers", "Water Reducing Admixtures", "High-Range Water Reducers", "Retarding Admixtures", "Accelerating Admixtures", "Concrete Workability Enhancers"] },
      { title: "Construction Chemicals", items: ["Waterproofing Chemicals", "Integral Waterproofing Compounds", "Concrete Curing Compounds", "Bonding Agents", "Concrete Repair Solutions", "Grouting Compounds"] },
      { title: "Surface & Flooring Solutions", items: ["Floor Hardening Compounds", "Concrete Surface Treatments", "Industrial Flooring Solutions", "Protective Coatings"] },
      { title: "Specialty Construction Solutions", items: ["Customized Concrete Admixtures", "Cement Additives", "Construction Process Chemicals"] },
    ],
    audience: ["Construction Companies", "Ready-Mix Concrete Plants", "Cement Industries", "Infrastructure Projects", "Real Estate Developers", "Civil Engineering Contractors"],
  },
  {
    slug: "water-treatment-solutions", no: "03", name: "Water Treatment Chemicals & Solutions", short: "Water Treatment", series: "Division 03",
    status: "Planned Business Expansion", active: false, icon: "drop", image: "/images/water.jpg",
    summary: "Planned industrial water treatment, wastewater management and specialized water treatment chemical solutions.",
    detail: "A planned business expansion focused on boiler, cooling, RO and wastewater treatment chemistry, aligned with responsible, resource-efficient industrial operations.",
    applications: ["Boiler & cooling water", "RO & membranes", "Wastewater"],
    categories: [
      { title: "Boiler Water Treatment", items: ["Oxygen Scavengers", "Scale Inhibitors", "Corrosion Inhibitors", "Boiler Treatment Compounds"] },
      { title: "Cooling Water Treatment", items: ["Cooling Tower Chemicals", "Scale Inhibitors", "Corrosion Inhibitors", "Biocides", "Dispersants"] },
      { title: "RO & Membrane Treatment", items: ["RO Antiscalants", "Membrane Cleaning Chemicals", "Membrane Preservation Solutions"] },
      { title: "Wastewater Treatment", items: ["Coagulants", "Flocculants", "pH Adjustment Chemicals", "Sludge Treatment Chemicals", "Industrial Effluent Treatment Solutions"] },
      { title: "General Water Treatment", items: ["Water Clarification Chemicals", "Industrial Water Treatment Solutions", "Customized Water Treatment Formulations"] },
    ],
    audience: ["Textile & Garment Factories", "Power & Utilities", "Industrial Plants", "Effluent Treatment Plants"],
  },
  {
    slug: "toiletries-personal-care", no: "04", name: "Toiletries & Personal Care", short: "Personal Care", series: "Division 04",
    status: "Planned Business Expansion", active: false, icon: "bottle", image: "/images/personal-care.jpg",
    summary: "Planned formulation, development, manufacturing and supply of personal care and daily-use products.",
    detail: "A planned business expansion supporting both branded product presentation and future private-label manufacturing opportunities across personal hygiene and household care.",
    applications: ["Hand wash & liquid soap", "Hair care", "Private label"],
    categories: [{ title: "Potential product categories", items: ["Hand Wash", "Liquid Soap", "Body Wash", "Shampoo", "Hair Care Products", "Personal Hygiene Products", "Household Cleaning Products", "Customized Personal Care Formulations"] }],
    audience: ["Retail & Distribution", "Private-Label Partners", "Institutional Buyers", "Hospitality"],
  },
  {
    slug: "cosmetics-beauty-care", no: "05", name: "Cosmetics & Beauty Care", short: "Cosmetics & Beauty", series: "Division 05",
    status: "Planned Business Expansion", active: false, icon: "sparkles", image: "/images/cosmetics.jpg",
    summary: "Planned cosmetic product development, formulation and manufacturing.",
    detail: "A planned business expansion covering skin care, beauty care and specialized cosmetic formulations. Future development may include contract manufacturing and private-label solutions.",
    applications: ["Skin care", "Beauty care", "Contract manufacturing"],
    categories: [{ title: "Potential product categories", items: ["Skin Care Products", "Face Wash", "Moisturizing Creams", "Body Lotions", "Hair Care Solutions", "Beauty Care Products", "Specialized Cosmetic Formulations"] }],
    audience: ["Beauty Brands", "Private-Label Partners", "Retail & Distribution"],
  },
  {
    slug: "industrial-chemicals-specialty-solutions", no: "06", name: "Industrial Chemicals & Specialty Solutions", short: "Industrial Chemicals", series: "Division 06",
    status: "Planned Business Expansion", active: false, icon: "wrench", image: "/images/lab-flask.jpg",
    summary: "Planned specialty chemicals, industrial process chemicals and customized chemical formulations.",
    detail: "A planned, flexible division designed to accommodate new industrial chemical product categories as the business develops.",
    applications: ["Process chemicals", "Industrial cleaning", "Custom formulation"],
    categories: [{ title: "Potential business areas", items: ["Specialty Industrial Chemicals", "Industrial Cleaning Solutions", "Process Chemicals", "Chemical Formulation Development", "Industrial Additives", "Customized Chemical Manufacturing", "Specialty Chemical Distribution"] }],
    audience: ["General Manufacturing", "Industrial Processing Units", "Distributors"],
  },
  {
    slug: "manufacturing-industrial-solutions", no: "07", name: "Manufacturing & Industrial Solutions", short: "Manufacturing Solutions", series: "Division 07",
    status: "Long-Term Business Development", active: false, icon: "factory", image: "/images/lab-tubes.jpg",
    summary: "Melvorin's long-term ambition to build manufacturing capabilities across different sectors.",
    detail: "This division represents the broader manufacturing and industrial development capabilities Melvorin Industries intends to build over time. Manufacturing infrastructure and capacity are strategic development plans, not claims of current operating capacity.",
    applications: ["Contract manufacturing", "Private label", "Process development"],
    categories: [{ title: "Potential activities", items: ["Contract Manufacturing", "Private Label Manufacturing", "Customized Product Manufacturing", "Industrial Product Development", "Manufacturing Consultancy", "Production Process Development", "Technical & Engineering Support", "Industrial Equipment and Accessories"] }],
    audience: ["Brand Owners", "Industrial Customers", "Business Partners"],
  },
  {
    slug: "future-industrial-ventures", no: "08", name: "Future Industrial Ventures", short: "Future Ventures", series: "Division 08",
    status: "Future Expansion", active: false, icon: "compass", image: "/images/spools.jpg",
    summary: "Possible future entry into additional manufacturing and industrial sectors.",
    detail: "Melvorin Industries may gradually enter additional manufacturing and industrial sectors. These are future opportunities only and are not currently operational businesses.",
    applications: ["Powder coating", "Plastic recycling", "Industrial components"],
    categories: [{ title: "Potential opportunities", items: ["Powder Coating Manufacturing", "Plastic Recycling & Processing", "Industrial Accessories Manufacturing", "New Specialty Manufacturing Units", "Industrial Components", "Other Diversified Manufacturing Activities"] }],
    audience: ["Future Partners", "Investors & Collaborators"],
  },
];

// Old URLs → new URLs (kept alive via next.config redirects)
export const divisionRedirects: Record<string, string> = {
  "construction-chemicals": "construction-chemicals-admixtures",
  "water-treatment-chemicals": "water-treatment-solutions",
  "industrial-solutions": "industrial-chemicals-specialty-solutions",
  "manufacturing-production": "manufacturing-industrial-solutions",
  "engineering-technical-solutions": "future-industrial-ventures",
};

// ───────── Product categories ─────────
export type Category = {
  slug: string;
  division?: string;
  name: string;
  prefix: string;
  tone: "blue" | "cyan" | "teal" | "green" | "indigo" | "slate";
  blurb: string;
  count?: number;
};

export const categories: Category[] = [
  { slug: "pre-treatment", name: "Pre-Treatment Chemicals", prefix: "TPT", tone: "blue", blurb: "Prepare fabric for consistent wet processing." },
  { slug: "dyeing", name: "Dyeing Auxiliaries", prefix: "TDY", tone: "cyan", blurb: "Support dye-bath control and fabric handling." },
  { slug: "washing", name: "Washing & After-Treatment", prefix: "TWS", tone: "teal", blurb: "Solutions for garment washing, denim washing and post-process clean-up." },
  { slug: "enzymes", name: "Textile Enzymes", prefix: "TEN", tone: "green", blurb: "Enzyme-assisted products for desizing, biopolishing and denim processing." },
  { slug: "softeners", name: "Softeners & Silicone Emulsions", prefix: "TSS", tone: "indigo", blurb: "Finishing products for fabric softness, smoothness and handle." },
  { slug: "raw-materials", name: "Textile Raw Materials", prefix: "RAW", tone: "slate", blurb: "Selected essential chemicals for textile processing and distribution." },
];

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: string;
  kind: "auxiliary" | "raw";
  form: "can" | "drum" | "bag" | "bottle";
  summary: string;
  application: string;
  industries: string[];
  features: string[];
  // optional, editable from the admin panel
  hidden?: boolean;
  imageUrl?: string;
  availability?: string;
  dosage?: string;
  packaging?: string;
  storage?: string;
  shelfLife?: string;
  safety?: string;
  specs?: string;
  tdsUrl?: string;
  sdsUrl?: string;
  custom?: boolean;
};

const P = (
  code: string,
  name: string,
  category: string,
  summary: string,
  application: string,
  features: string[],
  form: Product["form"] = "can",
  industries: string[] = ["textile-garments"],
  kind: Product["kind"] = "auxiliary"
): Product => ({ slug: code.toLowerCase(), code, name, category, kind, form, summary, application, industries, features });

export const products: Product[] = [
  // PRE-TREATMENT
  P("MLV-TPT-03", "Low Foam Wetting Agent", "pre-treatment",
    "Helps water spread quickly and evenly through the fabric, supporting uniform wetting while keeping unwanted foam under control.",
    "Fabric wetting before subsequent wet-processing steps.",
    ["Rapid, even wetting", "Controlled foam", "Supports uniform processing"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TPT-14", "Oil & Grease Removing Agent", "pre-treatment",
    "Helps remove oils, grease and processing lubricants that may remain on textile material and interfere with later processing.",
    "Cleaning of oily or greasy residues from textile material.",
    ["Removes processing lubricants", "Cleaner substrate for later steps", "Suited to preparation stages"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TPT-21", "Sequestering Agent", "pre-treatment",
    "Binds water-hardness ions and helps control metal-ion interference in the process bath.",
    "Processes where hardness or metal ions may affect bath performance.",
    ["Controls hardness ions", "Reduces metal-ion interference", "Supports stable bath performance"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TPT-25", "Hydrogen Peroxide Stabilizer", "pre-treatment",
    "Helps control hydrogen peroxide decomposition during bleaching for more controlled peroxide processing.",
    "Hydrogen peroxide bleaching.",
    ["Controls peroxide decomposition", "More controlled bleaching", "Designed for peroxide baths"], "can", ["textile-garments", "knit-woven"]),
  // DYEING
  P("MLV-TDY-14", "Anti-Creasing Agent", "dyeing",
    "Helps reduce crease formation and rope marks while fabric moves through wet-processing baths.",
    "Wet processing where fabric creasing or rope marks are a concern.",
    ["Helps reduce rope marks", "Supports smoother fabric movement", "For wet-processing baths"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TDY-15", "Anti-Foaming Agent", "dyeing",
    "Controls excessive foam in textile processing baths, helping maintain manageable bath conditions during operation.",
    "Textile baths where unwanted foam develops.",
    ["Controls excessive foam", "Manageable bath conditions", "Broad process compatibility"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TDY-24", "Formaldehyde-Free Dye Fixing Agent", "dyeing",
    "Designed to improve wet fastness on suitable dyed cellulosic fabrics. A formaldehyde-free option for compatible dye-fixing applications.",
    "After-treatment of suitable dyed cellulosic fabrics.",
    ["Formaldehyde-free", "Supports wet-fastness improvement", "For dyed cellulosic fabrics"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TDY-33", "Acid Buffering Agent", "dyeing",
    "Helps maintain the required pH in suitable dyeing processes by supporting bath pH control.",
    "Dyeing processes requiring pH maintenance.",
    ["Supports pH control", "Helps maintain target pH", "For suitable dyeing processes"], "can", ["textile-garments", "knit-woven"]),
  // WASHING
  P("MLV-TWS-04", "Polymer-Based Soaping Agent", "washing",
    "Helps remove unfixed dye from dyed material during after-washing, supporting the clean-up stage after dyeing.",
    "After-washing to remove unfixed dye.",
    ["Removes unfixed dye", "Supports post-dyeing clean-up", "Polymer-based chemistry"], "can", ["textile-garments", "knit-woven"]),
  P("MLV-TWS-12", "Anti-Back Staining Agent", "washing",
    "Helps reduce dye redeposition onto garments during denim washing, helping control unwanted staining from released dye.",
    "Denim washing where back-staining control is required.",
    ["Reduces dye redeposition", "Helps control back-staining", "Developed for denim washing"], "can", ["denim-laundry", "textile-garments"]),
  P("MLV-TWS-16", "Garment Washing Detergent", "washing",
    "Supports removal of soil, oils and process residues during garment-washing operations.",
    "Cleaning support during garment washing.",
    ["Removes soil and oils", "Clears process residues", "For garment-washing operations"], "can", ["denim-laundry", "textile-garments"]),
  P("MLV-TWS-26", "Garment Neutralizing Agent", "washing",
    "Helps adjust residual alkalinity and garment-bath pH after alkaline processing steps.",
    "Neutralization after alkaline garment treatments.",
    ["Adjusts residual alkalinity", "Helps set bath pH", "Post-alkaline processing"], "can", ["denim-laundry", "textile-garments"]),
  P("MLV-TWS-29", "Anti-Chlorine Agent", "washing",
    "Helps remove residual active chlorine after bleaching as part of the post-bleach treatment sequence.",
    "After chlorine bleaching.",
    ["Removes residual active chlorine", "Part of post-bleach treatment", "Garment & denim processing"], "can", ["denim-laundry", "textile-garments"]),
  P("MLV-TWS-30", "Potassium Permanganate Neutralizer", "washing",
    "Helps remove residual permanganate-related staining after treatment, supporting the clean-up stage following potassium permanganate use.",
    "After potassium permanganate treatment.",
    ["Removes permanganate-related staining", "Supports post-treatment clean-up", "For denim fading processes"], "can", ["denim-laundry"]),
  // ENZYMES
  P("MLV-TEN-01", "Alpha-Amylase Desizing Enzyme", "enzymes",
    "Breaks down starch-based sizing materials applied to yarns during weaving, making the size easier to remove during desizing.",
    "Removal of starch-based size before subsequent wet processing.",
    ["Breaks down starch-based size", "Supports efficient desizing", "Enzyme-assisted processing"], "bottle", ["textile-garments", "knit-woven"]),
  P("MLV-TEN-09", "Liquid Biopolishing Enzyme", "enzymes",
    "Helps remove surface fuzz and loose surface fibres from cellulosic fabrics for a cleaner fabric surface.",
    "Biopolishing of cellulosic fabrics.",
    ["Reduces surface fuzz", "Cleaner fabric surface", "For cellulosic fabrics"], "bottle", ["textile-garments", "knit-woven"]),
  P("MLV-TEN-13", "Neutral Denim Washing Enzyme", "enzymes",
    "Supports denim abrasion and wash-down effects under neutral washing conditions.",
    "Neutral denim washing.",
    ["Supports abrasion effects", "Neutral washing conditions", "Denim wash-down"], "bottle", ["denim-laundry"]),
  P("MLV-TEN-16", "Liquid Catalase Enzyme", "enzymes",
    "Decomposes residual hydrogen peroxide remaining after bleaching, helping prepare the material for a suitable next process.",
    "Removal of residual peroxide after bleaching.",
    ["Decomposes residual peroxide", "Prepares material for next step", "Post-bleaching processing"], "bottle", ["textile-garments", "knit-woven"]),
  // SOFTENERS
  P("MLV-TSS-01", "Cationic Softener Flakes", "softeners",
    "Cationic softener supplied in flake form for preparing textile softening baths or dispersions before application.",
    "Preparation of cationic softening baths or dispersions.",
    ["Supplied in flake form", "For softening bath preparation", "Cationic chemistry"], "bag", ["textile-garments", "printing-finishing"]),
  P("MLV-TSS-08", "Cationic Liquid Softener", "softeners",
    "Liquid cationic softener that imparts a softer handle to compatible textile materials during finishing.",
    "Softening of compatible textiles.",
    ["Soft handle", "Ready-to-use liquid", "Finishing applications"], "can", ["textile-garments", "printing-finishing"]),
  P("MLV-TSS-18", "Micro Silicone Emulsion", "softeners",
    "Silicone emulsion that supports fabric smoothness, softness and handle in suitable textile-finishing applications.",
    "Finishing where smoothness and soft handle are desired.",
    ["Smoothness and softness", "Improved fabric handle", "Silicone emulsion"], "drum", ["textile-garments", "printing-finishing"]),
  P("MLV-TSS-20", "Hydrophilic Silicone Softener", "softeners",
    "Designed to provide a soft fabric handle while retaining wettability for applications where both characteristics are important.",
    "Finishing requiring softness with retained wettability.",
    ["Soft handle", "Retained wettability", "Hydrophilic silicone"], "drum", ["textile-garments", "printing-finishing"]),
];

// Raw materials (distribution)
const R = (n: number, name: string, summary: string, form: Product["form"] = "bag"): Product =>
  P(`MLV-RAW-${String(n).padStart(2, "0")}`, name, "raw-materials", summary, "For quotations, specify required grade, quantity, packaging and delivery location.",
    ["Selected textile-processing material", "Grade, quantity & packaging on request", "Delivery location specified at quotation"],
    form, ["textile-garments", "knit-woven", "denim-laundry"], "raw");

products.push(
  R(1, "Caustic Soda Flakes", "Alkali for scouring, alkalinity control and other suitable textile-processing operations."),
  R(2, "Soda Ash Light", "Alkaline material used in suitable reactive-dyeing processes for dye fixation and pH control."),
  R(3, "Glauber’s Salt", "Electrolyte used in suitable textile dyeing processes."),
  R(4, "Common Salt", "Electrolyte used in dyeing processes where salt addition is required."),
  R(5, "Hydrogen Peroxide", "Oxidizing chemical used for bleaching in suitable textile processes.", "drum"),
  R(6, "Acetic Acid", "Used for pH adjustment and neutralization in suitable processing stages.", "can"),
  R(7, "Sodium Metabisulphite", "Reducing agent used in suitable reducing and dechlorination applications."),
  R(8, "Sodium Hypochlorite", "Oxidizing chemical used for bleaching in suitable textile processes.", "drum"),
  R(9, "Potassium Permanganate", "Oxidizing chemical used for controlled denim oxidation and fading effects.", "can"),
  R(10, "Glycerin", "Humectant and formulation ingredient for relevant chemical formulations.", "can")
);

categories.forEach((c) => (c.count = products.filter((p) => p.category === c.slug).length));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

// ───────── Industries ─────────
export type Industry = {
  slug: string;
  name: string;
  active: boolean;
  blurb: string;
  detail: string;
  image?: string;
};

export const industries: Industry[] = [
  { slug: "textile-garments", name: "Textile & Garments", active: true, blurb: "Fabric preparation, wet processing and garment manufacturing.",
    detail: "From desizing and scouring to bleaching, dyeing and finishing — chemistry that supports consistent processing across Bangladesh's textile and garment manufacturing sector.", image: "/images/loom.jpg" },
  { slug: "denim-laundry", name: "Denim & Garment Washing", active: true, blurb: "Denim wash-down, garment laundry and finishing.",
    detail: "Enzymes, neutralizers, anti-back-staining and post-treatment products for denim abrasion effects, wash-down and laundry clean-up.", image: "/images/denim.jpg" },
  { slug: "knit-woven", name: "Knit & Woven Processing", active: true, blurb: "Knit and woven fabric preparation and processing.",
    detail: "Pre-treatment, dyeing and after-treatment auxiliaries for knit and woven fabric preparation.", image: "/images/lab-beakers.jpg" },
  { slug: "printing-finishing", name: "Printing & Finishing", active: true, blurb: "Textile printing, specialty effects and finishing.",
    detail: "Softeners and silicone emulsions that support handle, smoothness and finishing performance.", image: "/images/yarns.jpg" },
  { slug: "construction-infrastructure", name: "Construction & Infrastructure", active: false, blurb: "Planned — concrete, waterproofing and repair.",
    detail: "A planned direction under the Construction Chemicals & Admixtures division.", image: "/images/construction.jpg" },
  { slug: "ready-mix-concrete", name: "Ready-Mix Concrete", active: false, blurb: "Planned — admixtures for ready-mix plants.",
    detail: "A planned direction for concrete admixtures supplied to ready-mix concrete producers.", image: "/images/construction.jpg" },
  { slug: "water-treatment-utilities", name: "Water Treatment & Utilities", active: false, blurb: "Planned — boiler, cooling, RO and effluent treatment.",
    detail: "A planned direction under the Water Treatment Chemicals & Solutions division.", image: "/images/water.jpg" },
  { slug: "personal-care-cosmetics", name: "Personal Care & Cosmetics", active: false, blurb: "Planned — personal care, beauty and household products.",
    detail: "A planned direction under the Toiletries & Personal Care and Cosmetics & Beauty Care divisions.", image: "/images/cosmetics.jpg" },
  { slug: "general-manufacturing", name: "General Manufacturing", active: false, blurb: "Planned — process chemicals for manufacturers.",
    detail: "A planned direction for industrial and specialty chemical solutions supporting general manufacturing.", image: "/images/lab-flask.jpg" },
  { slug: "industrial-processing", name: "Industrial Processing", active: false, blurb: "Planned — specialty solutions for industrial processing.",
    detail: "A planned direction for process chemicals, additives and customized formulations for industrial processing units.", image: "/images/lab-tubes.jpg" },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

// ───────── Roadmap ─────────
export const roadmap = [
  { year: "2026", title: "Launch & Market Entry", text: "Textile Chemicals initial portfolio, brand establishment and Bangladesh market development.", state: "now" },
  { year: "2027–2028", title: "Capability Development", text: "Product expansion, customer base development and stronger application support.", state: "next" },
  { year: "2029–2030", title: "Manufacturing Setup", text: "Planned own production facilities, process integration and a wider product range.", state: "later" },
  { year: "Beyond 2030", title: "Diversified Growth", text: "Potential expansion into construction, industrial solutions, water treatment and new ventures.", state: "later" },
];

export const values = [
  { title: "Innovation", text: "Continuous learning and practical ideas." },
  { title: "Quality", text: "Consistent standards and improvement." },
  { title: "Partnership", text: "Long-term customer relationships." },
  { title: "Sustainability", text: "Responsible business and resource use." },
  { title: "Integrity", text: "Honesty and accountability." },
  { title: "Trust", text: "Reliable commitments, delivered consistently." },
];

export const whyUs = [
  { title: "Quality-focused", text: "Raw-material, in-process and finished-product checks guide every batch we stand behind." },
  { title: "Customer-oriented solutions", text: "Product selection built around your substrate, process and target result." },
  { title: "Research & innovation", text: "Formulation development, laboratory assessment and application testing." },
  { title: "Technical support", text: "TDS, SDS, handling guidance and structured trial follow-up." },
  { title: "Responsible development", text: "Safe handling and environmentally conscious growth from day one." },
  { title: "Long-term partnerships", text: "Building lasting relationships with mills, laundries and distributors." },
];

export const research = [
  { title: "Chemical Formulation Development", text: "Product concepts, formulation design and evaluation for defined performance targets." },
  { title: "Laboratory Research", text: "Bench-scale research and experimentation supporting new and improved products." },
  { title: "Product Innovation", text: "Continuous improvement of existing products and development of new solutions." },
  { title: "Raw Material Evaluation", text: "Screening and assessment of raw materials for quality, performance and consistency." },
  { title: "Application Testing", text: "Laboratory assessment and process-suitability testing under realistic conditions." },
  { title: "Quality Testing", text: "Verification of finished products against target parameters and customer requirements." },
  { title: "Customized Formulation Development", text: "Tailored products for specific substrates, processes and customer needs." },
  { title: "Process Optimization", text: "Structured review of processes to improve efficiency, consistency and results." },
];

export const quality = [
  { title: "Manufacturing Facilities", text: "Planned facilities developed in validated phases — presented as existing only once verified and operational." },
  { title: "Production Capabilities", text: "Process, equipment and capacity planning aligned with product development and business growth." },
  { title: "Quality Control Laboratory", text: "Laboratory testing capability for raw materials, in-process samples and finished products." },
  { title: "Raw Material Inspection", text: "Incoming materials are checked before they enter any formulation." },
  { title: "In-Process Quality Control", text: "Checks during production to keep processes on target." },
  { title: "Finished Product Testing", text: "Laboratory verification of finished products against target parameters." },
  { title: "Batch Consistency", text: "Documented procedures aimed at consistent batch-to-batch performance." },
  { title: "Packaging & Delivery", text: "Appropriate packaging, labelling and dependable delivery with clear handling guidance." },
  { title: "Quality Documentation", text: "TDS, SDS, batch records and quality documentation supplied and maintained for customers." },
];

export const manufacturingPhases = [
  { n: "01", title: "Manufacturing Development", text: "Facility, equipment and process planning." },
  { n: "02", title: "Pilot Production & Scale-Up", text: "Controlled scale-up following product and process validation." },
  { n: "03", title: "Process & Quality Integration", text: "Documented production, safety and QC controls." },
  { n: "04", title: "Future Production Facilities", text: "Capacity development aligned with business growth." },
];

export const philosophy = [
  { title: "Innovation first", text: "We invest in understanding the process behind every product, so improvements are practical and measurable." },
  { title: "Trust through delivery", text: "We would rather earn trust step by step than promise what we have not yet delivered." },
  { title: "Long-term partnerships", text: "Customers, suppliers and partners are collaborators in a shared, multi-decade journey." },
  { title: "Responsible growth", text: "Quality, safety and sustainability are built into how we choose, make and deliver products." },
];

export const strategy = [
  { n: "01", title: "Establish", text: "Build a trusted Textile Chemicals business with a practical portfolio and strong technical support." },
  { n: "02", title: "Strengthen", text: "Develop formulation, laboratory and quality capabilities, and grow the customer base." },
  { n: "03", title: "Manufacture", text: "Plan and validate own manufacturing capacity in measured phases." },
  { n: "04", title: "Diversify", text: "Introduce new divisions as capability, validation and market readiness allow — under one master brand." },
];

export const globalVision = {
  title: "From Bangladesh to international markets.",
  text: "Melvorin Industries is being built as an internationally oriented industrial group originating from Bangladesh — serving local manufacturers today and preparing to work with global distributors, importers, exporters and industrial partners tomorrow.",
  points: [
    { title: "Export-ready mindset", text: "Documentation, quality discipline and communication standards designed for international B2B buyers." },
    { title: "Global partnerships", text: "Open to distributors, principals and technology collaborators who share our standards." },
    { title: "Language-ready platform", text: "An English-first website architecture prepared for additional languages, starting with Bangla." },
  ],
};

export const sustainability = [
  { title: "Responsible chemistry", text: "Preference for safer, resource-efficient formulations wherever performance allows." },
  { title: "Safe handling & transport", text: "Clear TDS, SDS and handling guidance to protect people at every step." },
  { title: "Resource efficiency", text: "Helping customers reduce water, energy and rework through process-appropriate products." },
  { title: "Cleaner manufacturing by design", text: "Environmental and safety considerations built into our planned production facilities from the outset." },
  { title: "People & community", text: "Fair, safe workplaces and long-term opportunity in the communities where we operate." },
  { title: "Transparent progress", text: "We will report sustainability claims and certifications only after they are verified." },
];

export type NewsItem = { id: string; date: string; title: string; summary: string; category: string; link?: string };
export const defaultNews: NewsItem[] = [
  { id: "n-launch", date: "2026-12-24", title: "Melvorin Industries launches its corporate website", summary: "Our new website presents the company, the textile chemicals portfolio and the divisions we plan to build over time.", category: "Corporate" },
];

export const careerAreas = [
  { title: "Research & Formulation", text: "Chemists and technologists developing and evaluating products." },
  { title: "Quality & Laboratory", text: "Quality control, testing and documentation." },
  { title: "Sales & Technical Service", text: "Customer-facing teams who help mills and laundries run better processes." },
  { title: "Operations & Supply Chain", text: "Procurement, warehousing, logistics and future production." },
];

export const enquiryTypes = [
  { id: "rfq", label: "Request for Quotation", short: "Request a Quote", desc: "Prices, grades, quantities and delivery for products you need." },
  { id: "sample", label: "Product Sample Request", short: "Request a Sample", desc: "Samples for a representative process trial." },
  { id: "technical", label: "Technical Support", short: "Technical Support", desc: "Dosage, process guidance, TDS / SDS and troubleshooting." },
  { id: "custom", label: "Customized Product Development", short: "Custom Solution", desc: "Submit a specific technical requirement for a tailored formulation." },
  { id: "distributor", label: "Distributor & Dealership", short: "Distributor Enquiry", desc: "Partner with us to distribute Melvorin products." },
  { id: "international", label: "International Business Collaboration", short: "International", desc: "Export, sourcing and global partnership enquiries." },
  { id: "career", label: "Career / Job Application", short: "Career", desc: "Tell us about yourself and the role you are interested in. Attach your CV (PDF, max 4 MB)." },
  { id: "general", label: "General Business Enquiry", short: "General Enquiry", desc: "Anything else — we will route it to the right team." },
] as const;

export type EnquiryTypeId = (typeof enquiryTypes)[number]["id"];

// ───────── Resources (documents are published only once validated) ─────────
export const resources = [
  { title: "Company Profile 2026", type: "PDF", desc: "Corporate overview, business architecture and growth roadmap.", status: "Available on request" },
  { title: "Textile Product Portfolio 2026", type: "PDF", desc: "22 textile auxiliaries and 10 selected raw materials.", status: "Available on request" },
  { title: "Technical Data Sheets (TDS)", type: "PDF", desc: "Product-specific data sheets, issued per product on request.", status: "On request" },
  { title: "Safety Data Sheets (SDS)", type: "PDF", desc: "Product-specific safety data sheets, issued per product on request.", status: "On request" },
  { title: "Application Guides", type: "Guide", desc: "Process-stage guidance for pre-treatment, dyeing, washing and finishing.", status: "In preparation" },
  { title: "Technical Articles", type: "Article", desc: "Practical notes for textile wet-processing teams.", status: "In preparation" },
];
