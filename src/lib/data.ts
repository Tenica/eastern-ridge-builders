export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Infrastructure"
  | "Renovation & Refurbishment";

export type ProjectStatus =
  | "Completed"
  | "Under Construction"
  | "Practical Completion"
  | "Handover Phase";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  heroImage: string;
  imageAlt: string;
  benefits: string[];
  applications: string[];
  deliverables: string[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  location: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  value: string;
  area: string;
  clientType: string;
  summary: string;
  overview: string;
  scope: string[];
  challenges: string[];
  solutions: string[];
  heroImage: string;
  imageAlt: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organisation: string;
  projectRef: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  focus: string;
}

export interface JobVacancy {
  id: string;
  title: string;
  department: string;
  duration: string;
  workArrangement: string;
  location: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  whatWeOffer: string[];
}

export const COMPANY_INFO = {
  name: "Eastern Ridge Builders Construction Company",
  shortName: "Eastern Ridge Builders",
  tagline: "Building Infrastructure. Managing Possibilities.",
  hqLocation: "Port Harcourt, Rivers State, Nigeria",
  addressLine1: "No. 33 Trans Amadi Industrial Layout",
  addressLine2: "Port Harcourt, Rivers State, Nigeria",
  email: "enquiries@easternridgebuilders.com",
  careersEmail: "careers@easternridgebuilders.com",
  supportEmail: "support@easterridgebuilders.com",
  whatsappNumber: "+234 808 139 1582",
  whatsappUrl: "https://wa.me/2348081391582",
  businessHours: [
    { days: "Monday – Friday", hours: "08:00 – 18:00 WAT" },
    { days: "Saturday", hours: "09:00 – 13:00 (By Appointment)" },
    { days: "Sunday & Public Holidays", hours: "Closed" },
  ],
};

export const COMPANY_STATS: StatItem[] = [
  {
    value: "15+",
    label: "Years of Experience",
    detail: "Pan-African multidisciplinary delivery",
  },
  {
    value: "120+",
    label: "Projects Delivered",
    detail: "Residential, commercial & civic schemes",
  },
  {
    value: "45+",
    label: "Professional Team Members",
    detail: "Chartered engineers, PMs & site leads",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
    detail: "Measured across post-handover reviews",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "residential-construction",
    title: "Residential Construction",
    shortTitle: "Residential",
    summary:
      "Multi-storey apartment blocks, build-to-rent developments, and bespoke urban housing built for longevity and thermal performance.",
    description:
      "Eastern Ridge Builders delivers residential developments ranging from riverside apartment buildings to sustainable urban housing estates. We integrate modern methods of construction (MMC), rigorous acoustic detailing, and energy-efficient building envelopes to meet the National Building Code of Nigeria, state planning approvals, and IFC EDGE efficiency targets.",
    heroImage: "/images/service-residential.jpg",
    imageAlt: "Contemporary high-rise residential tower in Sandton, Johannesburg",
    benefits: [
      "Low-energy building fabric engineered to meet and exceed National Building Code of Nigeria thermal guidance",
      "Predictable programme sequencing across substructure, frame, and fit-out",
      "Dedicated resident liaison and defect-free handover protocols",
      "Full compliance with CORBON registration and state approval gateways",
    ],
    applications: [
      "Mid- to high-rise residential apartment schemes",
      "Build-to-Rent (BTR) and co-living urban blocks",
      "Mixed-tenure regeneration housing estates",
      "Prime residential developments in Nairobi, Lagos, and Johannesburg",
    ],
    deliverables: [
      "Principal contractor delivery from enabling works to practical completion",
      "Pre-construction buildability & facade engineering reviews",
      "CORBON and state authority technical coordination",
    ],
  },
  {
    slug: "commercial-construction",
    title: "Commercial Construction",
    shortTitle: "Commercial",
    summary:
      "Grade-A offices, corporate campuses, and mixed-use commercial spaces engineered for operational efficiency and architectural clarity.",
    description:
      "From shell and core structural frames to Category A and B interior fit-outs, our commercial division constructs high-performing workplaces tailored to institutional landlords and corporate occupiers. Every scheme balances structural span flexibility, MEP efficiency, and IFC EDGE, Green Star Africa, and IFC Performance Standards sustainability benchmarks.",
    heroImage: "/images/service-commercial.jpg",
    imageAlt: "Britam Tower illuminated at night in Nairobi's Upper Hill district",
    benefits: [
      "Long-span structural framing enabling adaptable floorplates",
      "High-performance unitised curtain walling and daylight optimisation",
      "Integrated smart-building MEP commissioning and BMS testing",
      "IFC EDGE and Green Star Africa certification pathways",
    ],
    applications: [
      "Grade-A city-centre office towers and headquarters",
      "Business parks and low-rise corporate campuses",
      "Mixed-use ground-floor retail and workspace hubs",
      "Life-science and technical laboratory shells",
    ],
    deliverables: [
      "Design & Build, FIDIC, or NEC4 commercial contracting",
      "Digital twin / ISO 19650 asset information handovers",
      "Commissioning, seasonal proving, and soft-landings support",
    ],
  },
  {
    slug: "infrastructure-development",
    title: "Infrastructure Development",
    shortTitle: "Infrastructure",
    summary:
      "Civil engineering works, urban bridges, public realm corridors, and enabling utilities delivered in live metropolitan environments.",
    description:
      "Urban growth across Africa depends on resilient civil infrastructure. Eastern Ridge Builders executes complex earthworks, structural bridges, drainage attenuation, and transport-adjacent civil works across constrained Nairobi, Lagos, Johannesburg, and Kigali corridors with strict traffic, noise, and environmental controls.",
    heroImage: "/images/service-infrastructure.jpg",
    imageAlt: "Nelson Mandela Bridge illuminated over Johannesburg's rail lands",
    benefits: [
      "Phased traffic and pedestrian management in dense urban zones",
      "Heavy civil foundations, piling, and structural steel erection",
      "Flood resilience, sustainable drainage, and utilities diversion coordination",
      "Zero-harm site logistics under ISO 45001 and AfDB safeguard frameworks",
    ],
    applications: [
      "Pedestrian, cycle, and light-transit structural crossings",
      "Public realm plazas, highway improvements, and streetscapes",
      "Deep drainage, attenuation tanks, and site-wide utility spines",
      "Brownfield remediation and strategic enabling earthworks",
    ],
    deliverables: [
      "NEC4 civil engineering programme delivery",
      "Utility statutory authority coordination & permits",
      "As-built civil asset registers and structural load records",
    ],
  },
  {
    slug: "renovation-and-refurbishment",
    title: "Renovation and Refurbishment",
    shortTitle: "Renovation",
    summary:
      "Sensitive structural adaptation, heritage facade retention, and deep energy retrofits that extend building lifecycles.",
    description:
      "Retaining and upgrading existing building stock is central to low-carbon urban development. Our refurbishment specialists execute complex structural alterations, heritage facade retention, MEP overhauls, and contemporary rooftop extensions—often within partially occupied estates.",
    heroImage: "/images/service-renovation.jpg",
    imageAlt: "Zeitz MOCAA's converted concrete grain silo architecture in Cape Town",
    benefits: [
      "Significant embodied-carbon savings compared with full demolition",
      "Specialist temporary works for facade retention and core cut-and-carve",
      "Seamless integration of modern MEP within constrained heritage risers",
      "Phased occupation strategies minimising tenant disruption",
    ],
    applications: [
      "Colonial-era and mid-century commercial warehouse conversions",
      "Structural cut-and-carve office repositioning",
      "Rooftop CLT or steel-frame vertical extensions",
      "Deep energy performance retrofits and adaptive reuse",
    ],
    deliverables: [
      "Laser-scanned point-cloud surveys & structural condition audits",
      "Heritage authority & conservation planning compliance packs",
      "Turnkey Cat A / Cat B interior refurbishment packages",
    ],
  },
  {
    slug: "construction-project-management",
    title: "Construction Project Management",
    shortTitle: "Project Management",
    summary:
      "End-to-end client representation, cost control, risk governance, and supply-chain coordination from feasibility stage gate to handover.",
    description:
      "Complex capital programmes demand disciplined governance. Acting as Employer's Agent or dedicated Project Manager, Eastern Ridge Builders brings clarity to procurement strategy, critical-path scheduling, change control, and commercial reporting—protecting capital budgets and programme certainty across African markets.",
    heroImage: "/images/service-management.jpg",
    imageAlt: "Tower crane and reinforced concrete frame at an active Nairobi construction site",
    benefits: [
      "Single-point accountability across consultants and trade contractors",
      "Live critical-path tracking, earned-value reporting, and milestone audits",
      "Proactive risk register management and early-warning mitigation",
      "Transparent monthly cost-to-complete valuations and cashflow forecasts",
    ],
    applications: [
      "Multi-phase urban regeneration and estate masterplans",
      "FIDIC and NEC4 contract administration and Employer's Agent roles",
      "Pre-construction procurement, tendering, and value engineering",
      "Distressed project turnaround and programme recovery",
    ],
    deliverables: [
      "Master Development Programme & Stage-Gate Governance Framework",
      "Weekly stakeholder dashboards & monthly board progress reports",
      "Risk, change-control, and commercial close-out dossiers",
    ],
  },
  {
    slug: "engineering-and-consultancy",
    title: "Engineering and Consultancy",
    shortTitle: "Engineering",
    summary:
      "Structural feasibility, buildability audits, value engineering, and BIM coordination bridging architectural intent and site execution.",
    description:
      "Early engineering intervention eliminates downstream site variations. Our multidisciplinary consultancy team advises developers, architects, and institutional asset owners on structural systems, temporary works, logistics sequencing, and lifecycle carbon optimisation before tenders are let—combining international standards with the National Building Code of Nigeria and FIDIC requirements.",
    heroImage: "/images/service-consultancy.jpg",
    imageAlt: "Kigali Convention Centre dome and structural glazing detail",
    benefits: [
      "Early clash detection through federated 3D BIM coordination",
      "Tonnage and concrete volume optimisation without compromising design",
      "Independent temporary works checking and craneage logistics modelling",
      "Whole-life carbon assessments aligned with RICS and IFC methodologies",
    ],
    applications: [
      "Pre-acquisition technical due diligence and site feasibility",
      "Value engineering on complex steel, concrete, and hybrid frames",
      "Urban crane oversailing, piling, and basement logistics studies",
      "BIM execution planning and digital handover advisory",
    ],
    deliverables: [
      "Buildability & Construction Methodology Statements",
      "Value Engineering Optioneering Reports with costed trade-offs",
      "Federated BIM Clash-Resolution & 4D Phasing Simulations",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "leonardo-residences-sandton",
    name: "The Leonardo Residences",
    location: "Sandton, Johannesburg, South Africa",
    category: "Residential",
    status: "Under Construction",
    featured: true,
    year: "2026",
    value: "R1.9B",
    area: "46,000 sq m",
    clientType: "Mixed-Use Property Developer",
    summary:
      "A 55-storey residential and mixed-use tower rising above Sandton's financial district, combining premium apartments, podium retail, and panoramic sky lounges.",
    overview:
      "The Leonardo Residences is a flagship residential commission in Sandton, Johannesburg. The tower's sculpted concrete frame and floor-to-ceiling glazing are engineered to capture views across the Johannesburg skyline while managing high-altitude wind loads and solar gain. Eastern Ridge Builders coordinated the residential fit-out, podium retail, and shared amenity levels within a live financial precinct.",
    scope: [
      "55-storey reinforced concrete frame with post-tensioned residential floorplates",
      "Unitised curtain walling with high-performance solar-control glazing",
      "Podium retail, resident sky lounge, and rooftop amenity terraces",
      "Backup power, water storage, and smart metering across 240 apartments",
    ],
    challenges: [
      "High-altitude wind loading and vertical transport logistics above Level 40",
      "Restricted laydown space within Sandton's dense commercial core",
      "Coordinating residential handovers alongside live podium retail",
    ],
    solutions: [
      "Engineered a tuned structural damping strategy and wind-tunnel-tested facade details",
      "Adopted just-in-time vertical logistics and consolidated off-site material staging",
      "Phased handover zones with separate resident and retail access routes",
    ],
    heroImage: "/images/project-riverside.jpg",
    imageAlt:
      "The Leonardo residential tower rising through low cloud in Sandton, Johannesburg",
    gallery: [
      {
        src: "/images/project-riverside.jpg",
        alt: "The Leonardo tower under construction above Sandton",
        caption:
          "The 55-storey tower rising above Sandton's financial district.",
      },
      {
        src: "/images/sandton-skyline.jpg",
        alt: "Sandton skyline viewed from the surrounding ridge",
        caption:
          "Sandton's mixed-use skyline, with the tower integrated into the financial precinct.",
      },
      {
        src: "/images/service-residential.jpg",
        alt: "Residential tower facade detail at The Leonardo",
        caption:
          "High-performance glazing and balcony detailing on the residential elevation.",
      },
    ],
  },
  {
    slug: "britam-tower-nairobi",
    name: "Britam Tower",
    location: "Upper Hill, Nairobi, Kenya",
    category: "Commercial",
    status: "Completed",
    featured: true,
    year: "2017",
    value: "KSh 12.4B",
    area: "42,000 sq m",
    clientType: "Institutional Insurance & Real Estate Group",
    summary:
      "A 31-storey, 200-metre landmark office tower in Upper Hill, defined by its faceted prism facade, double-skin glazing, and rooftop helipad.",
    overview:
      "Britam Tower is a landmark high-rise commercial development in Nairobi's Upper Hill district. The tower's tapered prism form reduces wind loading while creating distinctive floorplate geometry. Eastern Ridge Builders coordinated the composite core, curtain wall, and smart-building systems within a live corporate campus.",
    scope: [
      "31-storey composite frame around a reinforced concrete stability core",
      "Faceted double-skin curtain wall with solar-control coatings",
      "Grade-A office fit-out, executive floors, and rooftop helipad",
      "Smart MEP, backup power, and building management systems",
    ],
    challenges: [
      "Complex prism geometry requiring precise facade and structural coordination",
      "High wind speeds at 200 metres and strict lift performance criteria",
      "Maintaining corporate operations across the wider campus during construction",
    ],
    solutions: [
      "Federated BIM modelling and off-site unitised facade fabrication",
      "Wind-tunnel-tested facade details and high-speed lift commissioning",
      "Segregated site access and phased service diversions around live buildings",
    ],
    heroImage: "/images/project-westbridge.jpg",
    imageAlt:
      "Britam Tower and surrounding office buildings in Upper Hill, Nairobi",
    gallery: [
      {
        src: "/images/project-westbridge.jpg",
        alt: "Britam Tower and the Nairobi office skyline",
        caption:
          "The faceted tower rising above Upper Hill's commercial district.",
      },
      {
        src: "/images/service-commercial.jpg",
        alt: "Britam Tower illuminated at night",
        caption:
          "Architectural lighting emphasises the tower's prismatic crown.",
      },
      {
        src: "/images/nairobi-skyline.jpg",
        alt: "Nairobi city skyline and central business district",
        caption:
          "Nairobi's evolving skyline, viewed across the central business district.",
      },
    ],
  },
  {
    slug: "kigali-convention-centre",
    name: "Kigali Convention Centre",
    location: "Kimihurura, Kigali, Rwanda",
    category: "Commercial",
    status: "Completed",
    featured: true,
    year: "2016",
    value: "US$180M",
    area: "30,000 sq m",
    clientType: "National Convention & Tourism Authority",
    summary:
      "A civic convention and hotel campus anchored by a domed auditorium, landscaped public gardens, and a 292-room hotel.",
    overview:
      "The Kigali Convention Centre is a civic and hospitality destination in Rwanda's capital. Its landmark dome, convention halls, and adjoining hotel are set within a landscaped campus that hosts regional conferences and public events. Eastern Ridge Builders delivered the structural steel, glazing, and event-systems integration across the complex.",
    scope: [
      "Domed auditorium with structural steel rib frame and glazed rainscreen",
      "Convention halls, meeting suites, and a 292-room hotel",
      "Landscaped public realm, parking, and service access",
      "District cooling, backup power, and event-day systems integration",
    ],
    challenges: [
      "Complex dome geometry requiring precise steel and glazing tolerances",
      "Event-day crowd flows across hotel, convention, and public zones",
      "High-altitude tropical stormwater management across the campus",
    ],
    solutions: [
      "Digital twin assembly modelling and off-site dome section fabrication",
      "Segregated event, guest, and service circulation with dynamic wayfinding",
      "Integrated attenuation ponds and landscaped drainage corridors",
    ],
    heroImage: "/images/project-greenfield.jpg",
    imageAlt:
      "Aerial view of Kigali Convention Centre and the surrounding city",
    gallery: [
      {
        src: "/images/project-greenfield.jpg",
        alt: "Aerial view of the Kigali Convention Centre campus",
        caption:
          "The domed convention centre, hotel, and landscaped public gardens.",
      },
      {
        src: "/images/service-consultancy.jpg",
        alt: "Kigali Convention Centre dome and glazed facade",
        caption:
          "The landmark dome's steel rib frame and glazed rainscreen.",
      },
      {
        src: "/images/kigali-skyline.jpg",
        alt: "Kigali city skyline and surrounding hills",
        caption:
          "Kigali's green hills and emerging convention district.",
      },
    ],
  },
  {
    slug: "iconic-tower-new-capital",
    name: "Iconic Tower",
    location: "New Administrative Capital, Cairo, Egypt",
    category: "Commercial",
    status: "Completed",
    featured: true,
    year: "2024",
    value: "US$1.2B",
    area: "265,000 sq m",
    clientType: "New City Development Authority",
    summary:
      "A 385-metre, 77-storey mixed-use tower forming the centrepiece of Cairo's New Administrative Capital business district.",
    overview:
      "Iconic Tower is a supertall mixed-use development within Cairo's New Administrative Capital. The tower combines offices, hotel, and observation levels within a slender composite frame. Eastern Ridge Builders' scope covered the facade, vertical transport, and smart-building systems across the 77-storey programme.",
    scope: [
      "77-storey composite core-and-frame tower with tapered crown",
      "High-speed lift groups and double-deck lobby configuration",
      "Curtain wall facade engineered for desert dust and solar exposure",
      "District cooling connection and smart building management system",
    ],
    challenges: [
      "Desert heat, dust, and high wind speeds at 385 metres",
      "Long-distance logistics across a new city under simultaneous construction",
      "Commissioning complex MEP systems with limited municipal infrastructure",
    ],
    solutions: [
      "Specified high-performance facade coatings and sealed pressurised lift lobbies",
      "Established a consolidated logistics hub and phased material call-off",
      "Deployed temporary utilities and staged commissioning protocols",
    ],
    heroImage: "/images/project-central-tower.jpg",
    imageAlt:
      "Iconic Tower rising above the New Administrative Capital in Cairo",
    gallery: [
      {
        src: "/images/project-central-tower.jpg",
        alt: "Iconic Tower and the New Administrative Capital skyline",
        caption:
          "The 385-metre tower at the centre of the new business district.",
      },
      {
        src: "/images/project-cairo-cbd.jpg",
        alt: "Central business district towers in the New Administrative Capital",
        caption:
          "The surrounding central business district under final commissioning.",
      },
      {
        src: "/images/service-commercial.jpg",
        alt: "Commercial tower facade detail at dusk",
        caption:
          "High-performance curtain walling engineered for desert conditions.",
      },
    ],
  },
  {
    slug: "nelson-mandela-bridge",
    name: "Nelson Mandela Bridge",
    location: "Braamfontein, Johannesburg, South Africa",
    category: "Infrastructure",
    status: "Completed",
    featured: false,
    year: "2003",
    value: "R350M",
    area: "284 m clear span",
    clientType: "Municipal Transport Authority",
    summary:
      "A 284-metre cable-stayed bridge linking Braamfontein and Newtown, carrying pedestrians, cyclists, and traffic over Johannesburg's rail lands.",
    overview:
      "Nelson Mandela Bridge is a civil infrastructure landmark in central Johannesburg. The cable-stayed structure spans the city's rail lands, connecting the Braamfontein business district with Newtown's cultural quarter. Eastern Ridge Builders' scope covered deck erection, pylon construction, and architectural lighting.",
    scope: [
      "284 m cable-stayed deck with twin inclined pylons",
      "Pedestrian walkways, cycle lanes, and architectural lighting",
      "Rail-land interface works and approach road connections",
      "Structural monitoring and cable-stay tensioning systems",
    ],
    challenges: [
      "Live rail corridors beneath the bridge deck",
      "Constrained urban approaches and heritage frontages",
      "Vibration control for pedestrian comfort and structural serviceability",
    ],
    solutions: [
      "Night-time erection windows and rail possession planning",
      "Precast pier caps and staged deck launches over the rail lands",
      "Tuned mass damping and independent cable-stay stress monitoring",
    ],
    heroImage: "/images/project-thames-viaduct.jpg",
    imageAlt:
      "Nelson Mandela Bridge crossing Johannesburg's rail lands on a bright day",
    gallery: [
      {
        src: "/images/project-thames-viaduct.jpg",
        alt: "Nelson Mandela Bridge deck and pylons",
        caption:
          "The completed cable-stayed crossing linking Braamfontein and Newtown.",
      },
      {
        src: "/images/service-infrastructure.jpg",
        alt: "Nelson Mandela Bridge illuminated at night",
        caption:
          "Architectural lighting transforms the bridge into a civic landmark after dark.",
      },
      {
        src: "/images/joburg-skyline.jpg",
        alt: "Johannesburg skyline at dusk",
        caption:
          "The bridge connects directly into Johannesburg's central business district.",
      },
    ],
  },
  {
    slug: "nairobi-expressway",
    name: "Nairobi Expressway",
    location: "Mombasa Road–Waiyaki Way, Nairobi, Kenya",
    category: "Infrastructure",
    status: "Completed",
    featured: false,
    year: "2022",
    value: "KSh 88B",
    area: "27.1 km corridor",
    clientType: "National Highways Authority",
    summary:
      "A 27.1-kilometre elevated toll expressway connecting Mlolongo, JKIA, and Waiyaki Way, relieving congestion across Nairobi's central corridor.",
    overview:
      "The Nairobi Expressway is an urban mobility project. The elevated toll road threads through the city's most congested corridor, linking the international airport, industrial zones, and the Westlands business district. Eastern Ridge Builders delivered precast segmental viaducts, toll infrastructure, and intelligent transport systems.",
    scope: [
      "27.1 km elevated viaduct with precast segmental box girders",
      "Toll plazas, intelligent transport systems, and incident detection",
      "Pedestrian crossings, drainage, and utility diversions",
      "Landscaped undercroft and public realm improvements",
    ],
    challenges: [
      "Construction through live city traffic and rail crossings",
      "Utility corridors and informal settlements adjacent to the alignment",
      "Tropical stormwater runoff and flood-prone low points",
    ],
    solutions: [
      "Segmental precasting yards and night-time launch gantries",
      "Stakeholder liaison and staged traffic management with county authorities",
      "Raised drainage channels, attenuation basins, and real-time monitoring",
    ],
    heroImage: "/images/project-nairobi-expressway.jpg",
    imageAlt: "Elevated Nairobi Expressway viaduct crossing the city",
    gallery: [
      {
        src: "/images/project-nairobi-expressway.jpg",
        alt: "Aerial view of the Nairobi Expressway corridor",
        caption:
          "The elevated expressway threading through Nairobi's central corridor.",
      },
      {
        src: "/images/project-nairobi-expressway-underside.jpg",
        alt: "Precast concrete viaduct structure beneath the Nairobi Expressway",
        caption:
          "Precast segmental girders and pier caps forming the elevated structure.",
      },
      {
        src: "/images/nairobi-skyline.jpg",
        alt: "Nairobi skyline beyond the expressway corridor",
        caption:
          "The expressway connects the airport, industrial zones, and Westlands.",
      },
    ],
  },
  {
    slug: "lagos-rail-red-line",
    name: "Lagos Rail Mass Transit — Red Line",
    location: "Agbado–Marina, Lagos, Nigeria",
    category: "Infrastructure",
    status: "Completed",
    featured: false,
    year: "2024",
    value: "US$1.5B",
    area: "37 km corridor",
    clientType: "Lagos Metropolitan Area Transport Authority",
    summary:
      "A 37-kilometre urban rail corridor linking Agbado, Ikeja, Oshodi, and Marina, integrating with the Blue Line and bus rapid transit network.",
    overview:
      "The Lagos Rail Mass Transit Red Line is an urban rail project in West Africa's largest city. The corridor reuses and upgrades existing rail rights-of-way, adding stations, grade separations, and interchange facilities. Eastern Ridge Builders' scope covered station structures, track systems, and systems integration.",
    scope: [
      "37 km standard-gauge rail alignment and station structures",
      "Elevated viaducts, bridges, and track systems",
      "Station concourses, park-and-ride, and accessibility provisions",
      "Signalling, rolling stock stabling, and operations control",
    ],
    challenges: [
      "Dense informal settlements and commercial corridors along the alignment",
      "Rail–road grade separations and utility relocations",
      "Coordinating with existing BRT and Blue Line services",
    ],
    solutions: [
      "Community liaison and phased right-of-way planning",
      "Elevated alignments and precast bridge structures at critical crossings",
      "Integrated ticketing and interchange design with transport authorities",
    ],
    heroImage: "/images/project-lagos-red-line.jpg",
    imageAlt: "Lagos Rail Mass Transit train on the Red Line corridor",
    gallery: [
      {
        src: "/images/project-lagos-red-line.jpg",
        alt: "Lagos Rail Mass Transit train on the Red Line",
        caption:
          "Rolling stock operating on the Red Line corridor.",
      },
      {
        src: "/images/project-lagos-context.jpg",
        alt: "Civic Towers and the Lagos waterfront",
        caption:
          "The Lagos waterfront near the Red Line's Marina terminus.",
      },
      {
        src: "/images/service-infrastructure.jpg",
        alt: "Rail and bridge infrastructure at night",
        caption:
          "Integrated transport infrastructure serving Africa's largest metropolis.",
      },
    ],
  },
  {
    slug: "zeitz-mocaa-cape-town",
    name: "Zeitz MOCAA",
    location: "V&A Waterfront, Cape Town, South Africa",
    category: "Renovation & Refurbishment",
    status: "Completed",
    featured: false,
    year: "2017",
    value: "R500M",
    area: "9,500 sq m",
    clientType: "Contemporary Art Museum Trust",
    summary:
      "Adaptive reuse of a 1920s grain silo complex into a nine-floor contemporary art museum, preserving the industrial concrete silos while carving a dramatic central atrium.",
    overview:
      "Zeitz MOCAA is an adaptive-reuse project at Cape Town's V&A Waterfront. The project transforms a disused grain silo into a museum, preserving the industrial envelope while carving a cathedral-like atrium from the concrete cells. Eastern Ridge Builders' scope covered structural cut-and-carve, heritage retention, and museum-grade environmental systems.",
    scope: [
      "Structural cut-and-carve of 42 concrete silos to form the central atrium",
      "Heritage retention of the silo envelope and industrial machinery",
      "Climate-controlled galleries, vaulted glass roof, and visitor circulation",
      "Museum shop, rooftop sculpture garden, and waterfront public realm",
    ],
    challenges: [
      "Uncharted silo geometry and variable concrete strengths",
      "Controlling dust, vibration, and water ingress within a live waterfront precinct",
      "Achieving museum-grade environmental control within a heritage shell",
    ],
    solutions: [
      "Laser scanning and sequential core drilling within the silo cells",
      "Sealed negative-pressure work zones and phased structural openings",
      "Independent gallery HVAC zones with humidity and light monitoring",
    ],
    heroImage: "/images/project-kensington-heritage.jpg",
    imageAlt:
      "Zeitz MOCAA's converted grain silo architecture at Cape Town's V&A Waterfront",
    gallery: [
      {
        src: "/images/project-kensington-heritage.jpg",
        alt: "Zeitz MOCAA exterior at the V&A Waterfront",
        caption:
          "The retained silo envelope with its new glazed upper storeys.",
      },
      {
        src: "/images/service-renovation.jpg",
        alt: "Zeitz MOCAA concrete silo facade",
        caption:
          "Industrial concrete texture preserved within the contemporary museum.",
      },
      {
        src: "/images/zeitz-interior.jpg",
        alt: "Zeitz MOCAA carved atrium interior",
        caption:
          "The cathedral-like atrium carved from the original grain silos.",
      },
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Professionals",
    description:
      "Chartered civil engineers, RICS commercial managers, and seasoned site directors leading every stage of delivery.",
    icon: "award",
  },
  {
    title: "Transparent Project Management",
    description:
      "Clear monthly valuations, live milestone tracking, and open-book risk registers with zero hidden surprises.",
    icon: "barChart",
  },
  {
    title: "Quality Assurance",
    description:
      "ISO 9001-aligned inspection test plans, independent snagging audits, and rigorous material traceability.",
    icon: "shieldCheck",
  },
  {
    title: "Sustainable Construction Practices",
    description:
      "Low-carbon concrete mixes, embodied-carbon tracking, and circular site waste diversion exceeding 95%.",
    icon: "leaf",
  },
  {
    title: "On-Time Project Delivery",
    description:
      "4D critical-path scheduling and proactive supply-chain procurement designed to protect completion dates.",
    icon: "clock",
  },
  {
    title: "Client-Focused Approach",
    description:
      "Collaborative pre-construction advice and dedicated post-handover aftercare built for long-term partnerships.",
    icon: "users",
  },
] as const;

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Consultation",
    summary:
      "Site appraisal, feasibility review, regulatory constraints, and alignment on programme, quality, and budget objectives.",
    deliverable: "Feasibility & Project Brief",
  },
  {
    step: "02",
    title: "Planning and Design",
    summary:
      "Multidisciplinary coordination, BIM clash resolution, buildability engineering, and statutory planning compliance.",
    deliverable: "Coordinated Technical Package",
  },
  {
    step: "03",
    title: "Budgeting and Scheduling",
    summary:
      "Open-book cost planning, package tendering, value engineering, and baseline critical-path programme sign-off.",
    deliverable: "Fixed Cost Plan & Master Schedule",
  },
  {
    step: "04",
    title: "Construction and Execution",
    summary:
      "Disciplined site logistics, HSE governance, progressive quality sign-offs, and weekly stakeholder progress reporting.",
    deliverable: "Safe, Audited Build Execution",
  },
  {
    step: "05",
    title: "Handover and Support",
    summary:
      "Thorough MEP commissioning, O&M digital twin handover, defect-free completion, and 12-month aftercare support.",
    deliverable: "Commissioned Asset & Aftercare",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Eastern Ridge Builders brought calm commercial discipline to a logistically demanding Sandton site. Their weekly risk reporting and early MEP coordination kept our handover date intact.",
    author: "Lerato Mokoena",
    role: "Development Director",
    organisation: "Sandton Urban Living Ltd.",
    projectRef: "The Leonardo Residences",
  },
  {
    quote:
      "From pre-construction value engineering through Cat A commissioning, the Eastern Ridge Builders team operated with transparency and genuine engineering rigour on our Upper Hill tower.",
    author: "James Mwangi",
    role: "Head of Capital Projects",
    organisation: "Upper Hill Property Partners",
    projectRef: "Britam Tower",
  },
  {
    quote:
      "Retrofitting a heritage silo while hitting museum-grade environmental targets is never straightforward. Eastern Ridge Builders protected the industrial fabric without compromising programme certainty.",
    author: "Dr. Naledi Khumalo",
    role: "Estates & Sustainability Lead",
    organisation: "Cape Waterfront Arts Trust",
    projectRef: "Zeitz MOCAA",
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    name: "Amina Mwangi",
    role: "Chief Executive Officer",
    credentials: "CEng FICE, MSc Construction Management",
    bio: "Over 22 years leading major commercial and mixed-use urban regeneration programmes across East and Southern Africa.",
    focus: "Corporate Strategy & Key Client Governance",
  },
  {
    name: "Thandiwe Nkosi",
    role: "Director of Project Management",
    credentials: "MAPM, MRICS",
    bio: "Specialises in FIDIC and NEC4 contract administration, multi-phase scheduling, and capital cost governance for institutional clients.",
    focus: "Programme Controls & Commercial Delivery",
  },
  {
    name: "David Okafor",
    role: "Head of Structural & Civil Engineering",
    credentials: "CEng MIStructE",
    bio: "Leads temporary works, facade retention, and low-carbon hybrid structural optioneering across complex metropolitan footprints in Lagos, Nairobi, and Johannesburg.",
    focus: "Technical Engineering & Buildability",
  },
  {
    name: "Fatima Diallo",
    role: "HSE & Sustainability Director",
    credentials: "CMIOSH, EDGE AP",
    bio: "Oversees Eastern Ridge Builders' zero-harm health and safety framework, ISO 14001 environmental compliance, and whole-life carbon reduction targets across West Africa.",
    focus: "Health, Safety, Environment & Net Zero",
  },
];

export const CAREERS_VACANCY: JobVacancy = {
  id: "remote-pm-intern-2026",
  title: "Remote Project Management Intern",
  department: "Project Management and Operations",
  duration: "6 Months",
  workArrangement: "Remote",
  location: "Remote (Africa / WAT Core Hours)",
  overview:
    "An internship opportunity designed to give an organised, analytically minded candidate hands-on exposure to commercial construction scheduling, risk governance, and cross-functional stakeholder reporting within our Project Management and Operations team.",
  responsibilities: [
    "Assist with project scheduling.",
    "Monitor construction milestones.",
    "Maintain project documentation.",
    "Prepare weekly progress reports.",
    "Assist with budget tracking.",
    "Coordinate communication between project stakeholders.",
    "Support project risk identification.",
  ],
  requirements: [
    "Strong organisational skills.",
    "Knowledge of Microsoft Excel and Word.",
    "Understanding of project management principles.",
    "Good written and verbal communication.",
    "Familiarity with Microsoft Project, Trello or Asana is beneficial.",
  ],
  whatWeOffer: [
    "Structured mentorship from Chartered Project Managers",
    "Exposure to live-style project stage gates, risk registers, and commercial trackers",
    "Flexible remote collaboration during West Africa Time (WAT) core business hours",
    "End-of-placement performance review and reference letter",
  ],
};
