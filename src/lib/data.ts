export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  hero: img("1541888946425-d81bb19240f5", 2000),
  intro: img("1504307651254-35680f356dfd"),
  aboutHero: img("1486406146926-c627a92ad1ab", 2000),
  aboutSide: img("1503387762-592deb58ef4e"),
  approach: img("1581094794329-c8112a89af12"),
  servicesHero: img("1531834685032-c34bf0d84c77", 2000),
  projectsHero: img("1460472178825-e5240623afd5", 2000),
  foundersHero: img("1497366216548-37526070297c", 2000),
  contactHero: img("1487958449943-2429e8be8625", 2000),
  cta: img("1429497419816-9ca5cfb4571a", 2000),
  mumbai: img("1566552881560-0be862a7c445", 1200),
  pune: img("1595658658481-d53d3f999875", 1200),
  why: img("1517089596392-fb9a9033e05b"),
};

export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='#14283F'/><path d='M0 450 L200 300 L350 400 L550 220 L800 420 L800 600 L0 600Z' fill='#1f3a5a'/><text x='400' y='310' fill='#E58A32' font-family='sans-serif' font-size='28' text-anchor='middle'>SOLBHA ENERGY LLP</text></svg>`,
  );

export type Service = { id: string; title: string; description: string; image: string };
export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[];
};
export type Founder = { id: string; name: string; designation: string; bio: string; image: string };
export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  status: "New" | "In Progress" | "Closed";
  date: string;
};

export const PROJECT_CATEGORIES = [
  "Residential Projects",
  "Commercial Projects",
  "Industrial Projects",
  "Civil Construction",
  "Infrastructure Projects",
];

export const SERVICES: Service[] = [
  { id: "s1", title: "Residential Construction", description: "Construction of homes and residential buildings with attention to structure, finish and livability.", image: img("1600585154340-be6161a56a0c", 900) },
  { id: "s2", title: "Commercial Construction", description: "Construction for offices, retail and business premises planned around functional, durable spaces.", image: img("1486406146926-c627a92ad1ab", 900) },
  { id: "s3", title: "Industrial Construction", description: "Construction works for industrial facilities, sheds and utility structures built for heavy use.", image: img("1513828583688-c52646db42da", 900) },
  { id: "s4", title: "Building Construction", description: "End-to-end building construction from foundation work through to structural completion.", image: img("1541888946425-d81bb19240f5", 900) },
  { id: "s5", title: "Civil Construction Works", description: "Civil works including earthwork, foundations, drainage and site development activities.", image: img("1580901368919-7738efb0f87e", 900) },
  { id: "s6", title: "Structural Construction", description: "RCC and structural framework construction carried out with disciplined site practices.", image: img("1531834685032-c34bf0d84c77", 900) },
  { id: "s7", title: "Infrastructure Development", description: "Construction activities supporting roads, bridges and public infrastructure development.", image: img("1545558014-8692077e9b5c", 900) },
  { id: "s8", title: "Renovation and Remodeling", description: "Upgrading and remodeling existing structures to restore, modernise and extend their life.", image: img("1584622650111-993a426fbf0a", 900) },
  { id: "s9", title: "Interior and Exterior Construction", description: "Interior fit-out and exterior construction works that complete a building inside and out.", image: img("1618221195710-dd6b41faaea6", 900) },
  { id: "s10", title: "General Contracting", description: "Overall contracting for construction works, coordinating materials, manpower and schedules.", image: img("1504307651254-35680f356dfd", 900) },
  { id: "s11", title: "Project Execution and Coordination", description: "On-site execution and coordination to keep construction activities organised and on track.", image: img("1503387762-592deb58ef4e", 900) },
  { id: "s12", title: "Other Construction Activities", description: "Other construction activities as required by the client's project scope and requirements.", image: img("1621905251189-08b45d6a269e", 900) },
];

export const PROJECTS: Project[] = [
  { id: "p1", title: "Sample Residential Tower", category: "Residential Projects", description: "Illustrative demo of a multi-storey residential building.", images: [img("1600596542815-ffad4c1539a9", 1200), img("1600607687939-ce8a6c25118c", 1200)] },
  { id: "p2", title: "Sample Commercial Complex", category: "Commercial Projects", description: "Illustrative demo of a modern commercial office block.", images: [img("1487958449943-2429e8be8625", 1200), img("1497366216548-37526070297c", 1200)] },
  { id: "p3", title: "Sample Industrial Facility", category: "Industrial Projects", description: "Illustrative demo of an industrial shed and utility structure.", images: [img("1513828583688-c52646db42da", 1200), img("1581094794329-c8112a89af12", 1200)] },
  { id: "p4", title: "Sample Site Development", category: "Civil Construction", description: "Illustrative demo of earthwork and foundation civil works.", images: [img("1580901368919-7738efb0f87e", 1200), img("1621905251189-08b45d6a269e", 1200)] },
  { id: "p5", title: "Sample Bridge Works", category: "Infrastructure Projects", description: "Illustrative demo of bridge and road infrastructure.", images: [img("1545558014-8692077e9b5c", 1200), img("1494522855154-9297ac14b55f", 1200)] },
  { id: "p6", title: "Sample Villa Residence", category: "Residential Projects", description: "Illustrative demo of a contemporary private residence.", images: [img("1600585154340-be6161a56a0c", 1200), img("1448630360428-65456885c650", 1200)] },
  { id: "p7", title: "Sample High-Rise Structure", category: "Commercial Projects", description: "Illustrative demo of high-rise structural framework.", images: [img("1572883454114-1cf0031ede2a", 1200), img("1531834685032-c34bf0d84c77", 1200)] },
  { id: "p8", title: "Sample Urban Infrastructure", category: "Infrastructure Projects", description: "Illustrative demo of urban road and utility works.", images: [img("1558036117-15d82a90b9b1", 1200), img("1507089947368-19c1da9775ae", 1200)] },
];

export const FOUNDERS: Founder[] = [
  { id: "f1", name: "MUJIB ABDULKHALIQUE SAYED", designation: "Founder", bio: "Biography to be added. Verified profile information will be published here once provided.", image: "" },
  { id: "f2", name: "QAMER IQBAL ABDUL KHALIQUE SAYED", designation: "Founder", bio: "Biography to be added. Verified profile information will be published here once provided.", image: "" },
];

export const ENQUIRIES: Enquiry[] = [
  { id: "e1", name: "Demo Enquiry", email: "demo@example.com", phone: "9000000000", service: "Residential Construction", location: "Mumbai", message: "Sample enquiry for demonstration.", status: "New", date: "2026-11-20" },
];

export type SiteContent = {
  heroTitle: string;
  heroText: string;
  aboutIntro: string;
  vision: string;
  mission: string;
  instagram: string;
  whatsapp: string;
  phone: string;
  facebook: string;
  linkedin: string;
};

export const CONTENT: SiteContent = {
  heroTitle: "Building Tomorrow. Creating Lasting Foundations.",
  heroText:
    "SOLBHA ENERGY LLP is focused on construction and infrastructure activities, bringing professional execution and quality-focused construction solutions to Mumbai and Pune.",
  aboutIntro:
    "SOLBHA ENERGY LLP is a construction and infrastructure business operating in Mumbai and Pune, Maharashtra. The firm is engaged in all construction activities, with a focus on professional execution, responsible practices and quality-oriented work.",
  vision: "To contribute to the development of quality construction and infrastructure through responsible and professional execution.",
  mission: "To focus on reliable construction practices, quality-oriented work and client-focused project execution.",
  instagram: "",
  whatsapp: "",
  phone: "",
  facebook: "",
  linkedin: "",
};
