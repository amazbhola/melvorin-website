// ───────────────────────────────────────────────────────────────
//  MELVORIN INDUSTRIES — single source of truth for site content.
//  Everything on the website is rendered from this file so that a CMS
//  (Sanity / Payload / Strapi) can replace it later without touching pages.
// ───────────────────────────────────────────────────────────────

export const company = {
  name: "MELVORIN INDUSTRIES",
  brand: "MELVORIN",
  tagline: "Engineering Solutions. Building Tomorrow.",
  slogan: "Driven by Innovation. Built for Progress.",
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
  address: "Mirer Bazar, Gazipur, Bangladesh",
  addressLines: ["Mirer Bazar", "Gazipur", "Bangladesh"],
  hours: "Sat – Thu · 9:00 AM – 6:00 PM (BST)",
  social: {
    linkedin: "https://www.linkedin.com/company/melvorin",
    facebook: "https://www.facebook.com/melvorin",
  },
};

export const nav = [
  { label: "About Us", href: "/about" },
  { label: "Divisions", href: "/divisions" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Research & Innovation", href: "/research-innovation" },
  { label: "Quality", href: "/quality-sustainability" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

// ───────── Divisions ─────────
export type Division = {
  slug: string;
  name: string;
  series: string;
  status: "Initial Business Focus" | "Planned Expansion" | "Future Division" | "Planned Development";
  active: boolean;
  icon: "flask" | "building" | "cog" | "drop" | "factory" | "wrench";
  summary: string;
  detail: string;
  applications: string[];
};

export const divisions: Division[] = [
  {
    slug: "textile-chemicals",
    name: "Textile Chemicals",
    series: "100 Series",
    status: "Initial Business Focus",
    active: true,
    icon: "flask",
    summary:
      "Textile auxiliaries, enzymes, softeners and selected raw materials for fabric preparation, dyeing, washing and finishing.",
    detail:
      "Our first division serves Bangladesh's textile and garment value chain with a practical portfolio of 22 textile auxiliaries across five categories, supported by 10 selected processing raw materials and hands-on technical guidance.",
    applications: ["Knit & woven processing", "Garment washing", "Denim laundry", "Printing & finishing"],
  },
  {
    slug: "construction-chemicals",
    name: "Construction Chemicals",
    series: "200 Series",
    status: "Planned Expansion",
    active: false,
    icon: "building",
    summary: "Proposed concrete admixtures, waterproofing systems and repair products for construction and infrastructure.",
    detail:
      "A proposed direction subject to capability development, market validation and operational readiness. Product ranges will be introduced only once technically validated.",
    applications: ["Concrete admixtures", "Waterproofing systems", "Repair products"],
  },
  {
    slug: "industrial-solutions",
    name: "Industrial Solutions",
    series: "300 Series",
    status: "Future Division",
    active: false,
    icon: "wrench",
    summary: "Proposed metal treatment, process chemicals and industrial solutions for general manufacturing.",
    detail: "A proposed future division. Scope will be defined as the company's technical and commercial capabilities mature.",
    applications: ["Metal treatment", "Process chemicals", "General manufacturing"],
  },
  {
    slug: "water-treatment-chemicals",
    name: "Water Treatment Chemicals",
    series: "400 Series",
    status: "Future Division",
    active: false,
    icon: "drop",
    summary: "Proposed solutions for industrial water, cooling and effluent treatment.",
    detail: "A proposed future division aligned with responsible industrial development and resource-efficient operations.",
    applications: ["Industrial water", "Cooling systems", "Effluent treatment"],
  },
  {
    slug: "manufacturing-production",
    name: "Manufacturing & Production",
    series: "500 Series",
    status: "Planned Development",
    active: false,
    icon: "factory",
    summary: "Planned production facilities for future chemical product ranges, developed in validated phases.",
    detail:
      "Manufacturing infrastructure and capacity are strategic development plans, not claims of current operating capacity.",
    applications: ["Pilot production", "Scale-up", "Process & quality integration"],
  },
  {
    slug: "engineering-technical-solutions",
    name: "Engineering & Technical Solutions",
    series: "600 Series",
    status: "Future Division",
    active: false,
    icon: "cog",
    summary: "A proposed engineering and technical solutions platform supporting industrial customers.",
    detail: "A proposed future direction, to be developed alongside the company's growing technical expertise.",
    applications: ["Technical consulting", "Process support", "Application engineering"],
  },
];

// ───────── Product categories ─────────
export type Category = {
  slug: string;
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
  {
    slug: "textile-garments",
    name: "Textile & Garments",
    active: true,
    blurb: "Fabric preparation, wet processing and garment manufacturing.",
    detail:
      "From desizing and scouring to bleaching, dyeing and finishing — chemistry that supports consistent processing across Bangladesh's textile and garment manufacturing sector.",
    image: "/images/loom.jpg",
  },
  {
    slug: "denim-laundry",
    name: "Denim & Laundry",
    active: true,
    blurb: "Denim wash-down, garment laundry and finishing.",
    detail:
      "Enzymes, neutralizers, anti-back-staining and post-treatment products for denim abrasion effects, wash-down and laundry clean-up.",
    image: "/images/denim.jpg",
  },
  {
    slug: "printing-finishing",
    name: "Printing & Finishing",
    active: true,
    blurb: "Textile printing, specialty effects and finishing.",
    detail: "Softeners and silicone emulsions that support handle, smoothness and finishing performance.",
    image: "/images/yarns.jpg",
  },
  {
    slug: "knit-woven",
    name: "Knit & Woven Processing",
    active: true,
    blurb: "Knit and woven fabric preparation and processing.",
    detail: "Pre-treatment, dyeing and after-treatment auxiliaries for knit and woven fabric preparation.",
    image: "/images/lab-beakers.jpg",
  },
  { slug: "construction", name: "Construction & Infrastructure", active: false, blurb: "Proposed — concrete, waterproofing and repair.", detail: "A future direction under the Construction Chemicals division." },
  { slug: "water", name: "Industrial Water Treatment", active: false, blurb: "Proposed — industrial, cooling and effluent water.", detail: "A future direction under the Water Treatment Chemicals division." },
  { slug: "metal", name: "Metal & Surface Treatment", active: false, blurb: "Proposed — metal treatment and process chemicals.", detail: "A future direction under the Industrial Solutions division." },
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
  { title: "Formulation Development", text: "Product concepts, raw-material screening and formulation evaluation." },
  { title: "Application Testing", text: "Laboratory assessment and process suitability testing." },
  { title: "Performance Evaluation", text: "Review against target performance and customer requirements." },
  { title: "Customer Trials & Support", text: "Trial planning, technical follow-up and continuous improvement." },
  { title: "Customer-Specific Solutions", text: "Tailored products for specific substrates and process conditions." },
  { title: "Technical Problem Solving", text: "Structured review of process issues and performance." },
];

export const quality = [
  { title: "Raw-Material Quality Control", text: "Incoming materials are checked before they enter any formulation." },
  { title: "In-Process Quality Control", text: "Checks during production to keep processes on target." },
  { title: "Finished-Product Testing", text: "Laboratory verification of finished products against target parameters." },
  { title: "Batch Consistency", text: "Documented procedures aimed at consistent batch-to-batch performance." },
  { title: "Product Safety & Handling", text: "Clear TDS, SDS and handling guidance supplied with each product." },
  { title: "Responsible Chemical Handling", text: "Safe storage, transport and use guidance for every customer." },
  { title: "Environmental Responsibility", text: "Resource-conscious choices in sourcing, packaging and operations." },
  { title: "Sustainable Manufacturing Development", text: "Building sustainability into our planned production facilities from the outset." },
];

export const manufacturingPhases = [
  { n: "01", title: "Manufacturing Development", text: "Facility, equipment and process planning." },
  { n: "02", title: "Pilot Production & Scale-Up", text: "Controlled scale-up following product and process validation." },
  { n: "03", title: "Process & Quality Integration", text: "Documented production, safety and QC controls." },
  { n: "04", title: "Future Production Facilities", text: "Capacity development aligned with business growth." },
];

export const enquiryTypes = [
  { id: "rfq", label: "Request for Quotation", short: "Request a Quote", desc: "Prices, grades, quantities and delivery for products you need." },
  { id: "sample", label: "Product Sample Request", short: "Request a Sample", desc: "Samples for a representative process trial." },
  { id: "technical", label: "Technical Support", short: "Technical Support", desc: "Dosage, process guidance, TDS / SDS and troubleshooting." },
  { id: "custom", label: "Customized Product Development", short: "Custom Solution", desc: "Submit a specific technical requirement for a tailored formulation." },
  { id: "distributor", label: "Distributor & Dealership", short: "Distributor Enquiry", desc: "Partner with us to distribute Melvorin products." },
  { id: "international", label: "International Business Collaboration", short: "International", desc: "Export, sourcing and global partnership enquiries." },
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
