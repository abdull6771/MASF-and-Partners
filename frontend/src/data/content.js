// ---------------------------------------------------------------------------
// Single source of truth for all site content.
// Edit copy, projects, credentials and team data here — pages render from it.
// ---------------------------------------------------------------------------
import {
  BadgeCheck,
  Building2,
  Camera,
  ClipboardCheck,
  Droplets,
  Facebook,
  Factory,
  Flame,
  FlaskConical,
  Gauge,
  Hospital,
  Hotel,
  Landmark,
  Leaf,
  Linkedin,
  Network,
  PhoneCall,
  Plane,
  RadioTower,
  Recycle,
  Satellite,
  Scale,
  ShieldCheck,
  Signal,
  Sprout,
  Sun,
  Thermometer,
  TrendingUp,
  Twitter,
  Waves,
  Wifi,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

export const company = {
  name: "MASF & Partners Limited",
  shortName: "MASF & Partners",
  tagline: "Let our services be your advantage.",
  rc: "RC 1161410",
  incorporated: "23 December 2013",
  foundedYear: 2013,
  email: "masfpartnerslimited@gmail.com",
  address: {
    suite: "Suite B21, Business Plaza (formerly Fanaha Plaza)",
    line2: "Behind AP Plaza, Wuse II",
    city: "Abuja",
    country: "Nigeria",
    poBox: "P.O. Box 739, Kubwa, Abuja, FCT",
  },
  phones: [
    { display: "0903 818 7814", href: "tel:+2349038187814" },
    { display: "0805 940 5483", href: "tel:+2348059405483" },
    { display: "0818 718 9622", href: "tel:+2348187189622" },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/masfpartnerslimited", icon: Facebook },
    { label: "X (Twitter)", href: "https://x.com/partnerslimited", icon: Twitter },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/masf-partners", icon: Linkedin },
  ],
  banker: "Jaiz Bank Plc, Opposite Wuse Market, Abuja",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Business+Plaza,+Wuse+II,+Abuja",
  whatsapp: {
    display: "0903 818 7814",
    href: `https://wa.me/2349038187814?text=${encodeURIComponent(
      "Hello MASF & Partners — I'd like to discuss a project."
    )}`,
  },
  profilePdf: "/downloads/MASF-Partners-Company-Profile.pdf",
};

// Client testimonials. The Home page section stays hidden while this list is
// empty — add real, attributable quotes only. Shape:
// { quote: "…", name: "Full Name", role: "Title", organization: "Company" }
export const testimonials = [];

export const stats = [
  { value: "7", label: "Instrument systems", detail: "Company-owned field equipment" },
  { value: "33", label: "Abuja staff", detail: "Technical and support team" },
  { value: "14", label: "Environmental experts", detail: "Multidisciplinary assessment panel" },
  { value: "5", label: "Sectors served", detail: "Government to hospitality" },
];

export const pillars = [
  {
    id: "environmental",
    icon: Leaf,
    title: "Environmental Consultancy",
    image: "/visuals/air-quality-fieldwork.webp",
    summary:
      "Impact assessments, air and water monitoring, and water treatment plant design.",
    intro:
      "Our environmental panel brings together fourteen specialists, including ecologists, chemists, soil scientists and air-quality experts. The team carries out impact assessments, audits and field monitoring.",
    services: [
      {
        name: "Environmental Impact Assessment (EIA)",
        detail:
          "Full-cycle EIA delivery — scoping, baseline studies, impact prediction, mitigation design and reporting — prepared to withstand the scrutiny of federal and state environmental regulators.",
      },
      {
        name: "Environmental Auditing",
        detail:
          "Independent audits of existing facilities and operations, benchmarking practice against statutory requirements and delivering a prioritised corrective-action plan.",
      },
      {
        name: "Energy & Power Audits",
        detail:
          "Measurement-backed analysis of consumption, load profiles and system losses, with recommendations ranked by payback so savings start where they matter most.",
      },
      {
        name: "Ecological Investigations of Energy Facilities",
        detail:
          "Field studies of how energy facility operations affect surrounding flora, fauna and habitats — from baseline surveys to long-term monitoring programmes.",
      },
      {
        name: "New & Renewable Energy Analyses",
        detail:
          "Resource assessments and feasibility studies for solar and other renewable options, grounded in site-specific measurement rather than desktop estimates.",
      },
      {
        name: "Waste Management, Cleaning & Fumigation",
        detail:
          "Structured cleaning, waste management and fumigation programmes for facilities and estates, run to documented schedules and safety procedures.",
      },
      {
        name: "Water Treatment Plants",
        detail:
          "End-to-end delivery of water treatment infrastructure: feasibility, design, procurement, construction, ongoing maintenance and operator training.",
      },
    ],
  },
  {
    id: "power",
    icon: Zap,
    title: "Electrical & Mechanical Engineering",
    image: "/visuals/substation-inspection.webp",
    summary:
      "Overhead lines, transformer installations, switchgear and building services.",
    intro:
      "Our engineers and electricians install and maintain transformers, switchgear, overhead lines and building wiring. In October 2026, NEMSA inspected our transformer installation for a hotel in Lugbe.",
    services: [
      {
        name: "Transformer & Switchgear Installation",
        detail:
          "Installation and commissioning of power and distribution transformers with associated switchgear, from site works and cabling through to energisation.",
      },
      {
        name: "Electro-Mechanical Building Wiring",
        detail:
          "Design and execution of electrical and mechanical building services for new construction and refurbishments — safe, standards-compliant and neatly documented.",
      },
      {
        name: "Sales, Maintenance & Repair",
        detail:
          "Supply, preventive maintenance and repair of transformers, panels and switchgear — keeping unplanned downtime rare and short.",
      },
      {
        name: "Power System Reliability Analyses",
        detail:
          "Network studies that locate weak points, quantify outage risk and set out the upgrades that deliver the biggest reliability gain per naira.",
      },
      {
        name: "33 kV Overhead Line Construction",
        detail:
          "Construction of overhead power lines. Before incorporation, the firm's principals delivered a 7.4 km line for Capital Science Academy in Kuje.",
      },
    ],
  },
  {
    id: "ict",
    icon: Satellite,
    title: "ICT & Telecommunications",
    image: "/visuals/hotel-intercom.webp",
    summary:
      "Wireless broadband, satellite links, building networks and intercoms.",
    intro:
      "We connect operations that cannot afford to be offline — military training facilities, hotels, hospitals and offices — with satellite links, wireless broadband, structured networks and unified communications, installed and supported by our own technologists.",
    services: [
      {
        name: "Computer Networking & IT Systems",
        detail:
          "Structured cabling, network design and IT system deployment for offices and campuses, built for reliability and straightforward administration.",
      },
      {
        name: "VSAT Satellite Installation",
        detail:
          "Supply, installation and commissioning of VSAT satellite equipment — dependable connectivity where terrestrial infrastructure does not reach.",
      },
      {
        name: "Wireless Broadband, WiFi & Point-to-Point",
        detail:
          "Wireless broadband deployment, WiFi coverage and point-to-point antenna links, engineered from site survey through to signal verification.",
      },
      {
        name: "Two-Way Radio Systems",
        detail:
          "Installation and maintenance of walkie-talkie radio systems for security teams, facilities and event operations.",
      },
      {
        name: "PABX / IPBX Intercom & Telephony",
        detail:
          "Intercom and telephone systems for hotels and offices — including a delivered 40-extension hotel installation — with training for on-site staff.",
      },
    ],
  },
  {
    id: "safety",
    icon: ShieldCheck,
    title: "Safety & Security",
    image: "/visuals/security-camera.webp",
    summary:
      "CCTV installation, fire safety systems and operator training.",
    intro:
      "Protection engineered into the building: surveillance that watches what matters, fire and safety systems that respond when it counts, and structured project management that delivers the whole scope on programme.",
    services: [
      {
        name: "CCTV & Security Equipment",
        detail:
          "Design, installation and maintenance of CCTV and security systems — including operator training, so your team runs the system with confidence.",
      },
      {
        name: "Fire & Safety Equipment",
        detail:
          "Installation of fire and safety equipment matched to the risk profile of each facility, maintained to remain ready when it is needed.",
      },
      {
        name: "Project Management",
        detail:
          "Structured delivery management across disciplines — scope, schedule, procurement, HSE and quality — for projects that finish as specified.",
      },
    ],
  },
];

export const serviceOptions = [
  "General enquiry",
  "Environmental Consultancy",
  "Electrical & Mechanical Engineering",
  "ICT & Telecommunications",
  "Safety & Security",
];

export const sectors = [
  {
    icon: Landmark,
    name: "Government & Agencies",
    detail: "Ministries, departments and agencies — tender-ready documentation included.",
  },
  {
    icon: Factory,
    name: "Industrial, Commercial & Real Estate",
    detail: "Plants, retail sites, residential estates and mixed-use developments.",
  },
  {
    icon: Hotel,
    name: "Hotels & Restaurants",
    detail: "Guest communications, connectivity, security and power for hospitality.",
  },
  {
    icon: Hospital,
    name: "Hospitals & Clinics",
    detail: "Dependable power, networks and safety systems for critical care settings.",
  },
  {
    icon: Building2,
    name: "Corporate Offices",
    detail: "Workspaces that stay powered, connected and secure.",
  },
];

export const projectCategories = [
  "Power & Energy",
  "ICT & Telecommunications",
  "Safety & Security",
];

export const projects = [
  {
    id: "abuja-transformer-2026",
    title: "Hotel transformer installation",
    location: "Lugbe, Abuja",
    year: "2026",
    category: "Power & Energy",
    tags: ["100 kVA transformer", "Inspection"],
    description:
      "MASF installed a transformer and feeder pillar for a hotel. On 11 October 2026, NEMSA found the installation satisfactory at the time of inspection.",
    featured: true,
  },
  {
    id: "safara-motel-intercom",
    title: "40-extension motel intercom",
    location: "Niger State",
    year: "2015",
    category: "ICT & Telecommunications",
    tags: ["Hospitality", "Intercom"],
    description:
      "Installed a 40-extension intercom for Safara Motel in January 2015.",
    featured: true,
  },
  {
    title: "Wireless CCTV and staff training",
    location: "Niger State",
    year: "2014",
    category: "Safety & Security",
    tags: ["CCTV", "Training"],
    description:
      "Installed wireless cameras and trained security staff to operate the system in November 2014.",
  },
  {
    title: "Power supply for Hamdala Plaza",
    location: "Asokoro, Abuja",
    year: "2014",
    category: "Power & Energy",
    tags: ["Commercial power", "Underground cable"],
    description:
      "Provided an underground cable supply for the plaza in October 2014.",
  },
  {
    title: "Staff broadband for the Nigerian Army Training Centre",
    location: "Niger State",
    year: "2014",
    category: "ICT & Telecommunications",
    tags: ["Wireless broadband"],
    description:
      "Provided wireless internet access for training centre staff in February 2014.",
  },
  {
    title: "Broadband for an internship training programme",
    location: "Kaduna and Niger states",
    year: "2014",
    category: "ICT & Telecommunications",
    tags: ["Wireless broadband"],
    description:
      "Provided wireless internet access for a US Army internship programme in Nigeria in July 2014.",
  },
  {
    title: "LNG plant installation at Oando stations",
    location: "Wuse and Kubwa, Abuja",
    year: "2009",
    category: "Power & Energy",
    tags: ["LNG", "Retail stations"],
    beforeIncorporation: true,
    description: "Installed LNG plant and accessories at Oando retail stations in April 2009.",
  },
  {
    title: "Electrical upgrade for Oando and Chicken Republic",
    location: "Wuse, Abuja",
    year: "2008",
    category: "Power & Energy",
    tags: ["Transformer", "Security lighting"],
    beforeIncorporation: true,
    description:
      "Installed a transformer and security lighting as part of an upgrade to the filling station and restaurant.",
  },
  {
    id: "kuje-overhead-line",
    title: "Overhead line for Capital Science Academy",
    location: "Kuje, FCT",
    year: "2006",
    category: "Power & Energy",
    tags: ["33 kV", "Overhead line"],
    beforeIncorporation: true,
    description:
      "Constructed a 7.4 km overhead power line to the academy in December 2006.",
    featured: true,
  },
  {
    title: "Transformer relocation and conversion",
    location: "Kuje, FCT",
    year: "2006",
    category: "Power & Energy",
    tags: ["Transformer", "33 kV"],
    beforeIncorporation: true,
    description:
      "Relocated 500 kVA and 300 kVA transformers and converted them for 33 kV supply in November 2006.",
  },
  {
    title: "Power supply for Oando Aviation Depot",
    location: "Abuja, FCT",
    year: "2006",
    category: "Power & Energy",
    tags: ["Aviation", "Transformer"],
    beforeIncorporation: true,
    description:
      "Built an overhead line and installed a 500 kVA transformer for the depot in August 2006.",
  },
  {
    title: "Estate transformer installation",
    location: "Lugbe, Abuja",
    year: "2005",
    category: "Power & Energy",
    tags: ["Residential power", "Transformer"],
    beforeIncorporation: true,
    description: "Installed a 500 kVA transformer substation for a residential estate in January 2005.",
  },
];

export const projectsNote =
  "The company was incorporated in December 2013. The earlier entries record the team's experience before incorporation.";

export const projectApprovals = [
  { scope: "Overhead line diversion", location: "Abuja, FCT", issued: "September 2026" },
  { scope: "Industrial transformer installation", location: "Nasarawa State", issued: "September 2025" },
];

export const equipment = [
  {
    icon: Gauge,
    name: "GrayWolf AdvancedSense™ Environmental Meter",
    image: "/equipment/advanced-sense.webp",
    spec: "Logs readings from connected probes for gases such as carbon dioxide, carbon monoxide and volatile organic compounds.",
    benefit: "Field staff can record air-quality readings and add observations on site.",
  },
  {
    icon: Wind,
    name: "GrayWolf 6-Channel Particle Counters",
    image: "/equipment/particle-counter.webp",
    spec: "Handheld counters covering PM0.5 through PM10 and total suspended particulates.",
    benefit: "Measure airborne dust by particle size and log the results during a survey.",
  },
  {
    icon: Droplets,
    name: "Mobile Water Quality Laboratory",
    image: "/equipment/water-lab.webp",
    spec: "Portable kit for field testing of drinking water and domestic or industrial effluent.",
    benefit: "Assess water-quality parameters at the sampling site.",
  },
  {
    icon: Plane,
    name: "UAV Aerial Survey Drone",
    image: "/equipment/survey-drone.webp",
    spec: "Unmanned aircraft with a ground control station.",
    benefit: "Provides an aerial view of a site during survey work.",
  },
  {
    icon: Thermometer,
    name: "Multifunction Environment Meter",
    image: "/equipment/environment-meter.webp",
    spec: "Sound, light, humidity and temperature measurement in a single handheld unit.",
    benefit: "Check noise levels, illumination and working conditions on site.",
  },
  {
    icon: FlaskConical,
    name: "BOD Testing Equipment",
    image: "/equipment/bod-system.webp",
    spec: "Biochemical oxygen demand analysis for wastewater and effluent studies.",
    benefit: "Measures the oxygen consumed by microorganisms in a water sample.",
  },
  {
    icon: Signal,
    name: "RF Spectrum & EMF Analyser",
    image: "/equipment/rf-analyser.webp",
    spec: "Radio-frequency spectrum and electromagnetic-field measurement with ICNIRP exposure calculations.",
    benefit: "Records field strength for exposure assessments near communications and electrical equipment.",
  },
];

const certificateDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

export const credentials = [
  {
    name: "Certificate of Incorporation",
    issuer: "Corporate Affairs Commission (CAC)",
    badge: "CAC incorporation",
    status: "Incorporated 23 December 2013",
  },
  {
    name: "Tax Clearance Certificate",
    issuer: "Nigeria Revenue Service (NRS)",
    badge: "NRS tax clearance",
    expiresOn: "2026-12-31",
  },
  {
    name: "ECS Compliance Clearance",
    issuer: "Nigeria Social Insurance Trust Fund (NSITF)",
    badge: "NSITF clearance",
    expiresOn: "2026-12-31",
  },
  {
    name: "Pension Clearance Certificate",
    issuer: "National Pension Commission (PENCOM)",
    badge: "PenCom clearance",
    expiresOn: "2026-12-31",
  },
  {
    name: "Certificate of Compliance",
    issuer: "Industrial Training Fund (ITF)",
    badge: "ITF compliance",
    expiresOn: "2026-12-31",
  },
  {
    name: "Interim Registration Report",
    issuer: "Bureau of Public Procurement (BPP)",
    badge: "BPP interim registration",
    expiresOn: "2026-06-30",
  },
  {
    name: "Electrical Installation Contractor Certification",
    issuer: "Nigerian Electricity Management Services Agency (NEMSA)",
    badge: "NEMSA electrical contractor",
    expiresOn: "2027-08-25",
  },
  {
    name: "COREN-Registered Leadership",
    issuer: "Council for the Regulation of Engineering in Nigeria",
    badge: "MD registered with COREN",
    status: "Managing director registered in 2008",
  },
].map((credential) => credential.expiresOn
  ? { ...credential, status: `Certificate expiry ${certificateDate.format(new Date(credential.expiresOn))}` }
  : credential);

// Nigeria uses West Africa Time. A certificate remains valid throughout its final day.
const todayInAbuja = new Date().toLocaleDateString("sv-SE", { timeZone: "Africa/Lagos" });
export const certStrip = credentials
  .filter(({ expiresOn }) => !expiresOn || expiresOn >= todayInAbuja)
  .map(({ badge }) => badge);

export const boardMembers = [
  { name: "Engr. Mukhtar Ado", initials: "MA", portrait: "engr-mukhtar-ado.jpg", credentials: "MNSE, MIEEE, MCIA", role: "Chairman and Managing Director" },
  { name: "Engr. A. M. Lawal", initials: "AL", portrait: "engr-a-m-lawal.jpg", role: "Director" },
  { name: "Alh. Umar Usman", initials: "UU", portrait: "alh-umar-usman.jpg", role: "Director" },
  { name: "Engr. A. M. Ganda", initials: "AG", portrait: "engr-a-m-ganda.jpg", role: "Director" },
  { name: "Mal. Abdu. A. Sule", initials: "AS", portrait: "mal-abdu-a-sule.jpg", role: "Director" },
  { name: "Arc. Sanusi Idriss", initials: "SI", portrait: "arc-sanusi-idriss.jpg", role: "Director" },
  { name: "Bar. U. Dikko", initials: "UD", portrait: "bar-u-dikko.jpg", role: "Company Secretary" },
];

export const coreValues = [
  {
    icon: Scale,
    name: "Integrity, Honesty & Ethical Business",
    detail: "We say what we will do, do what we said, and document both.",
  },
  {
    icon: BadgeCheck,
    name: "Professionalism",
    detail: "Registered engineers, structured methods and deliverables that stand up to review.",
  },
  {
    icon: TrendingUp,
    name: "High Performance",
    detail: "We measure our work against the standard of the best firms in our field.",
  },
  {
    icon: Sprout,
    name: "Respect & Personal Growth",
    detail: "Every individual is respected, developed and given room to grow.",
  },
];

export const mission = [
  "Satisfy clients by providing the best value.",
  "Commit to quality, safety and environmental excellence — promoting leadership and teamwork across our people.",
  "Deliver consistently high standards of service.",
];

export const vision =
  "To be among the top environmental and engineering consulting companies in Nigeria.";

// Icon lookups kept here so pages stay declarative.
export const miscIcons = {
  Camera,
  ClipboardCheck,
  Flame,
  Network,
  PhoneCall,
  RadioTower,
  Recycle,
  Sun,
  Waves,
  Wifi,
  Wrench,
};
