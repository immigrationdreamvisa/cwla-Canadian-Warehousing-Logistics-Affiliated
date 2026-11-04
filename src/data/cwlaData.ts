import { ArticleItem, CertificationPrinciple, CityHub, ServiceItem } from '../types';

export const CWLA_INFO = {
  name: 'Canadian Warehousing Logistics Affiliated',
  shortName: 'CWLA',
  tagline: 'Reliable Warehousing & 3PL Solutions Across Canada',
  subheadline: 'Discover trusted Canadian warehousing, fulfillment, co-packing and logistics partners for your business.',
  address: {
    street: '1188 West Georgia Street',
    city: 'Vancouver',
    province: 'BC',
    postalCode: 'V6E 4A2',
    country: 'Canada',
    fullFormatted: '1188 West Georgia Street, Vancouver, BC V6E 4A2, Canada'
  },
  email: 'info@cwla.ca',
  hours: 'Monday to Friday: 9:00 AM – 5:00 PM PST',
  copyright: '© Copyright 1999-2026 Canadian Warehousing Logistics Affiliated. All rights reserved.',
  disclaimer: 'Canadian Warehousing Logistics Affiliated is not an association. It is owned by a limited company and is a for-profit business that provides goods and services to customers.',
  vision: 'To be Canada’s most impactful provider of knowledge that helps Canadian Warehousing and Logistics companies thrive.',
  mission: 'To empower Canadian Warehousing and Logistics companies through knowledge.',
  certificationFee: {
    initial: '$5,885',
    annual: '$1,285'
  },
  linkedinUrl: 'https://www.linkedin.com/company/canadian-warehousing-logistics-association/',
  logoSvg: '/images/CWLA-logo-2022.svg',
  logoReverseSvg: '/images/CWLA-reverse.svg',
  goldSealSvg: '/images/gold-certified-certification-seal.svg',
  bronzeSealPng: '/images/CWLAcertificationsealbronze_1.png',
  heroForkliftImg: '/uploads/content/forkliftdriver.jpg',
  certBannerImg: '/uploads/banners/CertificationBannerCWLA.jpg',
  heroWarehouseInteriorImg: 'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=1600&q=85',
  aboutWarehouseImg: 'https://images.unsplash.com/photo-1684695749267-233af13276d0?auto=format&fit=crop&w=1200&q=85',
  certificationAuditImg: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80',
  vendorFacilityImg: 'https://images.unsplash.com/photo-1672552226255-7ef3996d4814?auto=format&fit=crop&w=1200&q=80'
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'dry-warehouse',
    name: 'Dry Warehousing',
    slug: 'find-a-dry-warehouse',
    tagline: 'Secure ambient storage & high-density pallet racking',
    description: 'High-cube, secure ambient facilities equipped with state-of-the-art inventory management. Ideal for consumer goods, electronics, industrial parts, and non-perishables.',
    imageUrl: 'https://images.unsplash.com/photo-1592085198739-ffcad7f36b54?auto=format&fit=crop&w=1200&q=80',
    features: [
      'High-bay selective & push-back racking',
      '24/7 CCTV surveillance and fire suppression',
      'Real-time WMS barcoded inventory control',
      'Dedicated staging and transload areas'
    ],
    specs: [
      { label: 'Temperature', value: 'Ambient (15°C – 22°C)' },
      { label: 'Security', value: 'Level 1 Biometric / C-TPAT' },
      { label: 'Ceiling Clearance', value: '32 ft to 40 ft Clear' }
    ]
  },
  {
    id: 'co-packing',
    name: 'Co-Packing & Contract Packaging',
    slug: 'find-a-co-packing-facility',
    tagline: 'Retail-ready packaging, kitting & bilingual labeling',
    description: 'Turnkey contract packaging and rework services tailored for Canadian retail compliance. From shrink-wrapping and bundle packing to bilingual French/English carton labeling.',
    imageUrl: 'https://images.unsplash.com/photo-1684695747561-9372850cf165?auto=format&fit=crop&w=1200&q=80',
    features: [
      'High-speed shrink-wrapping and multi-packing',
      'Club-store display assembly and pallet palletization',
      'Canadian bilingual labeling & nutritional compliance',
      'Lot coding, expiry stamping & quality assurance'
    ],
    specs: [
      { label: 'Packaging Types', value: 'Shrink, Blister, Kitting' },
      { label: 'Compliance', value: 'CFIA & Health Canada' },
      { label: 'Turnaround', value: '24-48 Hour Rush Available' }
    ]
  },
  {
    id: 'fulfillment',
    name: 'Fulfillment Warehousing',
    slug: 'find-a-fulfillment-warehouse',
    tagline: 'Omnichannel B2C & B2B pick, pack and ground shipping',
    description: 'Fast, accurate e-commerce and retail fulfillment. Connects directly with Shopify, Amazon, and ERP systems for same-day dispatch across Vancouver, Toronto, and all Canadian postal codes.',
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    features: [
      '99.9% order pick accuracy with RF gun validation',
      'Same-day cut-off for major Canadian ground carriers',
      'Reverse logistics & returns inspection processing',
      'Custom branded unboxing and marketing inserts'
    ],
    specs: [
      { label: 'Integrations', value: 'Shopify, EDI, WooCommerce' },
      { label: 'Order Cutoff', value: '2:00 PM Local Time' },
      { label: 'Delivery Reach', value: 'Coast-to-Coast 1-3 Days' }
    ]
  },
  {
    id: 'refrigerated',
    name: 'Refrigerated Warehousing',
    slug: 'find-a-refrigerated-warehouse',
    tagline: 'Certified cold chain, cooler & deep freeze facilities',
    description: 'Strict temperature-controlled environments for perishable foods, pharmaceuticals, and temperature-sensitive botanicals. Continuous digital telemetry guarantees cold chain integrity.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxVoTGBDybBYxqK6FK3FYyq6nUd_QePsOUvRyAb03swhQpUa8C1yK-StcL&s=10',
    features: [
      'Multi-zone coolers (0°C to 4°C) and deep freezers (-25°C)',
      'HACCP and CFIA certified food-safe sanitation protocols',
      '24/7 automated temperature telemetry & alert systems',
      'Refrigerated loading docks to prevent thermal shock'
    ],
    specs: [
      { label: 'Temp Ranges', value: '-25°C to +4°C' },
      { label: 'Audits', value: 'CFIA, SQF, HACCP' },
      { label: 'Backup', value: 'Dual Industrial Generators' }
    ]
  },
  {
    id: '3pl-logistics',
    name: 'Third-Party Logistics (3PL)',
    slug: '3pl-warehousing',
    tagline: 'Integrated freight, inventory management & distribution',
    description: 'Comprehensive 3PL management uniting storage, domestic transportation, customs clearance, and EDI supply chain automation under one transparent operational umbrella.',
    imageUrl: 'https://flowium.com/wp-content/uploads/2022/08/third-party-logistics-in-6-steps.png',
    features: [
      'LTL, FTL, and intermodal freight brokerage across Canada',
      'Dedicated account executives and custom SLA reporting',
      'Advanced Cloud WMS with live client customer portal',
      'Vendor-managed inventory (VMI) programs'
    ],
    specs: [
      { label: 'Freight Modes', value: 'LTL, FTL, Rail & Drayage' },
      { label: 'Coverage', value: 'All 10 Provinces & Territories' },
      { label: 'Reporting', value: 'Live 24/7 Web Portal' }
    ]
  },
  {
    id: 'cross-docking',
    name: 'Cross-Docking & Distribution',
    slug: 'cross-docking-distribution',
    tagline: 'Rapid transloading, destuffing & short-dwell dispatch',
    description: 'Zero-dwell and short-dwell cross-docking strategically situated near major Canadian port terminals and highway corridors. Minimizes storage overhead and accelerates delivery.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWay4XgmotH5ggC64LGsZOmnP8i55pAQxy1lO3s57H5yzQqGsBa9gRKGMk&s=10',
    features: [
      'Direct ocean container destuffing & palletization',
      'Same-day transloading to outbound long-haul trailers',
      'Short-term overflow and emergency buffer staging',
      'Strategic access to Deltaport, Port of Montreal & CP Rail'
    ],
    specs: [
      { label: 'Dwell Time', value: 'Under 12-24 Hours' },
      { label: 'Dock Doors', value: 'Up to 60+ Cross-Dock Doors' },
      { label: 'Equipment', value: 'Slip-Sheet, Clamp, Heavy Forklifts' }
    ]
  }
];

export const CERTIFICATION_PRINCIPLES: CertificationPrinciple[] = [
  {
    number: 1,
    title: 'Ethics in Business Practices',
    shortDesc: 'Transparent contractual agreements, honest billing, and uncompromising corporate integrity.',
    fullDesc: 'Ensuring all participating facilities adhere to standard commercial codes of ethics, fair labor standards, conflict-of-interest prohibitions, and open accounting disclosure in customer interactions.',
    auditChecklist: [
      'Clear, written rate schedules with no hidden accessorial fees',
      'Transparent contract termination and cargo release clauses',
      'Anti-bribery and fair commercial competition policy',
      'Client nondisclosure and data confidentiality safeguards'
    ]
  },
  {
    number: 2,
    title: 'Safety',
    shortDesc: 'Rigorous provincial OH&S compliance, material handling safety, and zero-accident culture.',
    fullDesc: 'Mandatory workplace safety systems including certified forklift operator training, floor marking protocols, spill containment kits, and periodic structural rack load inspections.',
    auditChecklist: [
      'Current provincial WorkSafeBC / WSIB safety compliance certifications',
      'Documented daily equipment pre-shift inspection logs',
      'Engineered seismic racking certifications and capacity plaques',
      'Comprehensive fire evacuation and chemical hazard emergency drills'
    ]
  },
  {
    number: 3,
    title: 'Cleanliness',
    shortDesc: 'Pristine facility sanitation, active pest prevention, and dust-free environments.',
    fullDesc: 'Maintaining high physical plant standards to ensure stored goods are shielded from environmental contamination, pests, moisture, and dust degradation.',
    auditChecklist: [
      'Licensed third-party integrated pest management (IPM) contracts and trap maps',
      'Scheduled mechanical floor scrubbing logs and aisle maintenance',
      'Trash segregation, hazardous waste handling, and perimeter debris control',
      'Food-grade wall-to-pallet buffer zones (18-inch inspection clearance)'
    ]
  },
  {
    number: 4,
    title: 'Accounting Accuracy',
    shortDesc: 'Precise inventory cycle counts, audit-proof billing, and accurate reporting.',
    fullDesc: 'Verification of systemic accounting reliability. Billing statements must tie directly to verified receiving documents, bill of ladings (BOLs), and physical inventory counts.',
    auditChecklist: [
      'Documented quarterly cycle count variance records under 0.2%',
      'Detailed itemized invoicing mapped to validated rate sheets',
      'Audited accounts payable and liability insurance coverage certificates',
      'Digital proof-of-delivery (POD) archive systems'
    ]
  },
  {
    number: 5,
    title: 'Environment',
    shortDesc: 'Sustainable supply chain operations, energy conservation, and recycling programs.',
    fullDesc: 'Encouraging Canadian logistics providers to actively reduce their carbon footprint through high-efficiency LED lighting, electric material handling fleets, and packaging waste diversion.',
    auditChecklist: [
      'Facility-wide motion-activated LED lighting fixtures',
      '100% electric or zero-emission lithium-ion forklift fleets',
      'Comprehensive cardboard, stretch film, and wooden pallet recycling streams',
      'Energy benchmarking and carbon reduction tracking initiatives'
    ]
  },
  {
    number: 6,
    title: 'Procedures and Policies',
    shortDesc: 'Standard Operating Procedures (SOPs) governing every step from inbound to dispatch.',
    fullDesc: 'Well-documented, regularly trained procedures that govern dock receiving, quarantine holding, item bin allocation, picking methodologies, and damaged goods quarantine.',
    auditChecklist: [
      'Formalized written SOP manuals for warehouse staff onboarding',
      'Documented quarantine procedures for damaged or suspect goods',
      'Standardized return-to-vendor (RTV) and reverse logistics workflows',
      'Formal chain-of-custody protocols for high-value merchandise'
    ]
  },
  {
    number: 7,
    title: 'Documentation and Record Keeping',
    shortDesc: 'Traceable lot numbers, digital bills of lading, and multi-year audit archives.',
    fullDesc: 'Ensuring that all supply chain transactions are backed by complete, easily retrievable digital records capable of withstanding regulatory, customs, and tax audits.',
    auditChecklist: [
      'Electronic lot, batch, and serial number tracking capabilities',
      'Minimum 7-year secure cloud retention of bills of lading and manifests',
      'Tamper-evident temperature data loggers for cold storage facilities',
      'Instant computerized product recall simulation capabilities'
    ]
  }
];

export const CWLA_ARTICLES: ArticleItem[] = [
  {
    id: 'best-3pl-warehouses-canada',
    title: 'Best 3PL Warehouses in Canada',
    category: '3PL',
    readTime: '6 min read',
    date: 'March 2026',
    excerpt: 'An authoritative review of what sets top Canadian third-party logistics facilities apart in terms of strategic location, automation, and customer satisfaction.',
    imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=80',
    content: [
      'Selecting the right Third-Party Logistics (3PL) warehouse in Canada can define the success of your distribution operations. Canadian geography presents unique challenges—vast distances between major urban centers, distinct provincial regulations, and harsh winter transit conditions.',
      'The best Canadian 3PL facilities differentiate themselves through rigorous operational standards, modern Warehouse Management Systems (WMS), and flexible scalability during peak holiday volumes.',
      'Through the CWLA Certification program, Canadian businesses can quickly verify whether prospective 3PL providers demonstrate verified adherence to business ethics, safety, cleanliness, and accounting precision.'
    ]
  },
  {
    id: 'maximizing-storage-distribution',
    title: 'Maximizing Storage and Distribution: The Impact of 3PL Warehousing in Canada',
    category: 'Warehousing',
    readTime: '5 min read',
    date: 'February 2026',
    excerpt: 'How modern racking configurations, cross-docking, and inventory slotting strategies transform fixed overhead into dynamic variable logistics cost.',
    imageUrl: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1000&q=80',
    content: [
      'Industrial real estate across major Canadian markets such as Greater Vancouver and the Greater Toronto Area (GTA) has seen historically low vacancy rates. As a result, businesses cannot afford wasted vertical space.',
      'By partnering with specialized 3PL warehouses that employ narrow-aisle wire-guided reach trucks, automated push-back systems, and dynamic slotting algorithms, brands can significantly lower their per-pallet storage overhead.',
      'CWLA helps enterprises find facilities that maximize storage density while maintaining swift outbound fulfillment velocity.'
    ]
  },
  {
    id: 'advantages-outsourcing-fulfillment',
    title: 'The Advantages of Outsourcing Fulfillment to a 3PL in Canada’s Major Cities',
    category: '3PL',
    readTime: '7 min read',
    date: 'January 2026',
    excerpt: 'Why positioning inventory in Vancouver, Calgary, and Toronto delivers critical 1-to-2 day ground delivery to over 85% of Canadian consumers.',
    imageUrl: 'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1000&q=80',
    content: [
      'Canadian e-commerce consumers expect prompt, affordable delivery. Yet operating proprietary warehouses in multiple provinces requires steep capital expenditure.',
      'Outsourcing to verified 3PL nodes in Vancouver (West Coast gateway), Calgary (Prairies hub), and Toronto/Montreal (Eastern corridor) enables dual-node or tri-node fulfillment.',
      'This multi-hub distribution strategy cuts transit times by 48 hours and dramatically slashes postal zone surcharges.'
    ]
  },
  {
    id: 'handling-allergens-shared-food-storage',
    title: 'Best Practices For Handling Allergens In Shared Food Storage Facilities',
    category: 'Food Storage',
    readTime: '6 min read',
    date: 'December 2025',
    excerpt: 'Critical protocols for preventing cross-contact of common Canadian food allergens (peanuts, tree nuts, gluten, dairy) in multi-tenant warehouses.',
    imageUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1000&q=80',
    content: [
      'Shared warehousing for consumer packaged goods and dry foodstuffs requires strict allergen management protocols to satisfy Canadian Food Inspection Agency (CFIA) requirements.',
      'Best-in-class facilities designate distinct allergen zones, place allergenic products on lower racking shelves to prevent accidental dust fallout, and mandate color-coded cleanup equipment.',
      'CWLA’s 7 principles specifically address cleanliness and standard operating policies to ensure partner warehouses protect consumer health.'
    ]
  },
  {
    id: 'technology-warehousing-urban-centers',
    title: 'The Role of Technology in Enhancing Warehousing Operations in Urban Centers',
    category: 'Technology',
    readTime: '5 min read',
    date: 'November 2025',
    excerpt: 'From voice-directed picking and RFID gates to Cloud WMS integrations: how Canadian urban facilities stay ahead.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    content: [
      'High labor costs in Canadian metro areas make technology adoption essential for logistics efficiency. Facilities adopting voice-picking and barcode scanning routinely achieve 99.9% picking accuracy.',
      'Real-time API integrations between warehouse software and client ERPs provide total inventory visibility, allowing stock balancing before stockouts occur.',
      'CWLA helps connect shippers with tech-forward logistics providers capable of automated EDI order processing.'
    ]
  },
  {
    id: 'custom-solutions-diverse-industries',
    title: 'Custom Solutions for Diverse Industries from Electronics to Consumer-Packaged Goods',
    category: 'Warehousing',
    readTime: '6 min read',
    date: 'October 2025',
    excerpt: 'How leading Canadian 3PLs tailor temperature, security, and packaging procedures to meet unique industry-specific compliance requirements.',
    imageUrl: 'https://images.unsplash.com/photo-1739204618173-3e89def7140f?auto=format&fit=crop&w=1000&q=80',
    content: [
      'No two supply chains are identical. High-value electronics demand bonded cages and biometric access, whereas dietary supplements require climate-controlled dry storage and lot traceability.',
      'The CWLA network includes vetted specialists with specific experience handling hazmat, automotive parts, apparel, and fast-moving retail goods.',
      'Specifying your exact cargo attributes through our warehouse inquiry form ensures you are introduced only to facilities with proper equipment and insurance.'
    ]
  },
  {
    id: 'environmental-stewardship-warehousing',
    title: 'Environmental Stewardship in Canada’s Warehousing Industry',
    category: 'Sustainability',
    readTime: '5 min read',
    date: 'September 2025',
    excerpt: 'Vancouver warehouses leading the transition to green logistics: solar roofing, zero-emission forklift fleets, and circular packaging.',
    imageUrl: 'https://images.unsplash.com/photo-1726776230760-ae81dc9d4e55?auto=format&fit=crop&w=1000&q=80',
    content: [
      'Environmental stewardship has shifted from a corporate buzzword to a core evaluation metric in Canadian warehousing and supply chain tenders.',
      'Vancouver and British Columbia facilities have been at the forefront of adopting clean hydroelectric power, full electric material handling machinery, and zero-landfill packaging programs.',
      'Principle 5 of CWLA Certification audits environmental compliance, rewarding operations that invest in sustainability.'
    ]
  },
  {
    id: 'navigating-canadas-logistics-landscape',
    title: 'Navigating Canada\'s Logistics Landscape: The Role of 3PL and Warehousing',
    category: '3PL',
    readTime: '7 min read',
    date: 'August 2025',
    excerpt: 'A comprehensive guide to Canadian transportation corridors, cross-border customs bonded warehousing, and multi-province distribution.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    content: [
      'Canada spans six time zones and thousands of kilometers of highway. Navigating this vast logistics territory requires strong partnerships with localized warehouse operators.',
      'From the Port of Vancouver on the Pacific to Halifax on the Atlantic, having dependable warehousing nodes prevents bottlenecks caused by weather and seasonal congestion.',
      'Canadian Warehousing Logistics Affiliated serves as the premier bridge connecting businesses seeking storage with vetted, reliable logistics operators nationwide.'
    ]
  }
];

export const CANADIAN_HUBS: CityHub[] = [
  {
    name: 'Vancouver',
    province: 'British Columbia',
    headline: 'Canada\'s Premier Pacific Gateway',
    strategicImportance: 'Direct proximity to Port of Vancouver (Deltaport, Burrard Inlet), connecting Asian imports with the national rail corridors (CPKC & CN).',
    facilityTypes: ['Dry Storage', 'Transloading / Cross-Dock', 'Refrigerated Cold Chain', 'E-commerce Fulfillment']
  },
  {
    name: 'Calgary',
    province: 'Alberta',
    headline: 'Inland Distribution Capital of Western Canada',
    strategicImportance: 'The primary logistics hub serving Alberta, Saskatchewan, and British Columbia interior with low industrial operating costs and massive high-cube distribution centers.',
    facilityTypes: ['High-Bay Dry Warehousing', 'Co-Packing', 'Agricultural & Food Storage', 'Heavy Distribution']
  },
  {
    name: 'Edmonton',
    province: 'Alberta',
    headline: 'Energy & Northern Supply Corridor',
    strategicImportance: 'Key staging node for northern resource projects, Northwest Territories logistics, and central Alberta industrial distribution.',
    facilityTypes: ['Industrial Storage', 'Oversized Cargo Handling', 'Cross-Docking', 'Dry Warehousing']
  },
  {
    name: 'Winnipeg',
    province: 'Manitoba',
    headline: 'Heart of the Continent (CentrePort Canada)',
    strategicImportance: 'Direct geographic center of North America with tri-modal inland port access connecting east-west rail and south-bound mid-continent trade corridor.',
    facilityTypes: ['Rail-Served Storage', 'Cold Chain', 'Contract Packaging', 'Intermodal Distribution']
  },
  {
    name: 'Toronto (GTA)',
    province: 'Ontario',
    headline: 'Canada\'s Economic & Fulfillment Epicenter',
    strategicImportance: 'Over 6 million regional consumers within a 1-hour drive; immediate access to Highway 401, Pearson International Airport, and major rail intermodal yards.',
    facilityTypes: ['Rapid B2C Fulfillment', 'Automated Dry Storage', 'Food-Grade Certified', 'Co-Packing Facilities']
  },
  {
    name: 'Montreal',
    province: 'Quebec',
    headline: 'St. Lawrence Seaway & Eastern Hub',
    strategicImportance: 'Canada\'s second largest market, Port of Montreal European maritime connectivity, bilingual workforce, and deep distribution into Quebec and Atlantic provinces.',
    facilityTypes: ['Bilingual Packaging & Fulfillment', 'Cold Storage', 'Pharmaceutical Certified', 'Bonded Warehousing']
  },
  {
    name: 'Halifax & Nova Scotia',
    province: 'Nova Scotia',
    headline: 'Atlantic Maritime & Seafood Logistics Gateway',
    strategicImportance: 'Ice-free deepwater container port closest to Northern Europe, central cold chain hub for Atlantic Canadian seafood and transatlantic cargo.',
    facilityTypes: ['Cold Storage & Blast Freezing', 'Seafood Warehousing', 'Import Transloading', 'Dry Storage']
  }
];
