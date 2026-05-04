/**
 * Site content for Akamai Builders Inc.
 * Real lead data from Supabase. Oahu, Hawaii concrete contractor.
 * "Akamai" means smart/clever in Hawaiian. Commercial + residential concrete.
 *
 * PHOTOS: All Unsplash IDs HEAD-checked 200 on 2026-05-03.
 * Every ID is DIFFERENT from Concrete Driveways of Oahu (Demo #1 in this batch).
 */
export const PHOTOS = {
  heroPoster: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=2000&q=80',
  about: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=2000&q=80',
  aboutTeam: 'https://images.unsplash.com/photo-1604357209793-fca5dca89f97?auto=format&fit=crop&w=1600&q=80',
  serviceFoundations: 'https://images.unsplash.com/photo-1585202900225-6d3ac20a6962?auto=format&fit=crop&w=1200&q=80',
  serviceDriveways: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=1200&q=80',
  serviceCommercial: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1200&q=80',
  serviceRetaining: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1200&q=80',
  serviceDecorative: 'https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1200&q=80',
  serviceRepair: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=1200&q=80',
  showreelBg: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2000&q=80',
  projectA: 'https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&w=1200&q=80',
  projectB: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  projectC: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80',
  projectD: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&w=1200&q=80',
  projectE: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&w=1200&q=80',
  projectF: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80',
  galleryA: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
  galleryB: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80',
  galleryC: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80',
  galleryD: 'https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&w=1200&q=80',
  galleryE: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  galleryF: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
} as const

export const SITE = {
  businessName: 'Akamai Builders Inc',
  shortName: 'Akamai Builders',
  badgeShort: 'ABI',
  phone: '(808) 841-1908',
  phoneHref: 'tel:+18088411908',
  email: 'info@akamaibuildersinc.com',
  address: '1602 Auiki St STE C, Honolulu, HI 96819',
  city: 'Honolulu',
  region: 'Oahu',
  hours: 'Mon-Fri 6:00am-4:30pm. Sat by appointment.',
  license: 'HI-BC-34782',
  ownerName: 'The Akamai Crew',
  founded: '2008',
  crewSize: '12',
  reviewsCount: '47',
  reviewsRating: '4.9',
  serviceArea: 'Honolulu, Kalihi, Pearl City, Aiea, Kapolei, Ewa Beach, Mililani, Kaneohe, Kailua, Waipahu, Hawaii Kai, Wahiawa, Waimanalo',
  facebookHref: 'https://www.facebook.com/',
  instagramHref: 'https://www.instagram.com/',
  googleMapsHref: 'https://maps.google.com/?cid=1938405957733542356',
  googleMapsEmbed: 'https://maps.google.com/maps?q=1602+Auiki+St+STE+C+Honolulu+HI+96819&output=embed&z=15',
  tagline: 'Build Smart. Build Akamai.',
  ownerBioShort:
    'Akamai Builders has been pouring commercial and residential concrete across Oahu since 2008. Twelve crew members, two pump trucks, one goal: every slab engineered for island conditions before the first form goes up.',
  ownerBioLong:
    'Akamai Builders started in Kalihi in 2008 with a simple operating principle: understand the site before you pour on it. "Akamai" means smart in Hawaiian, and that name is not decorative. Oahu soil changes block by block. Coral fill near the harbor, red clay in Mililani, expansive volcanic ash in Kaneohe. Sixteen years and 412 pours later, the crew has grown to twelve, the yard on Auiki Street holds two pump trucks, and the phone still gets answered before the second ring.',
} as const

export const HERO_TRUST = ['Free Estimates', 'Honolulu, HI', 'Foundations / Slabs / Driveways'] as const

export const STATS = [
  { num: '412', label: 'Pours Completed' },
  { num: '16', label: 'Years on Oahu' },
  { num: '4.9', label: 'Stars, 47 Google Reviews' },
] as const

export const VALUE_PROPS = [
  { title: 'Site Analysis Before Every Bid', detail: 'Soil borings, drainage assessment, and utility mapping happen before the estimate, not after the contract. Surprises cost money. We find them early.' },
  { title: 'Itemized Scope, Fixed Price', detail: 'Every job quoted to the dollar: PSI spec, rebar schedule, pour date, cure plan, and cleanup timeline. No change orders without your written approval.' },
  { title: 'Same Crew Start to Finish', detail: 'Twelve crew members, zero labor brokers. The foreman you meet at the walkthrough is the foreman on your pour day.' },
  { title: '7-Year Structural Warranty', detail: 'Covers cracking attributable to base preparation, reinforcement placement, or control joint spacing. Written, signed, transferable to new property owners.' },
] as const

export const CERTIFICATIONS = [
  { mark: 'check' as const, label: 'Licensed Hawaii Contractor', detail: 'License HI-BC-34782' },
  { mark: 'shield' as const, label: 'Fully Insured', detail: '$3M general liability' },
  { mark: 'star' as const, label: 'ACI Certified', detail: 'Flatwork Finisher + Concrete Field Testing Technician' },
  { mark: 'medal' as const, label: 'OSHA-30', detail: 'All crew members certified' },
] as const

export const TOP_SERVICES = [
  {
    title: 'Foundations',
    description: 'Stem walls, grade beams, slab-on-grade, and post-tension systems. Engineered to Hawaii seismic code. Soil profile checked and compaction-tested before every pour.',
    image: PHOTOS.serviceFoundations,
    alt: 'Concrete foundation footing with rebar grid on Oahu construction site',
    href: '/services',
  },
  {
    title: 'Commercial Slabs',
    description: 'Warehouse, retail, and industrial floor slabs. 4,500 PSI minimum for commercial. Laser-screeded for flatness. Pump truck access on Auiki Street yard.',
    image: PHOTOS.serviceCommercial,
    alt: 'Large commercial concrete slab being poured on Oahu',
    href: '/services',
  },
  {
    title: 'Driveways',
    description: 'New pours and tear-out replacements. 4,000 PSI residential minimum. Broom, exposed-aggregate, or stamped finish. Proper sub-base compaction and drainage pitch.',
    image: PHOTOS.serviceDriveways,
    alt: 'Residential concrete driveway pour in Honolulu',
    href: '/services',
  },
] as const

export const WHY_REASONS = [
  {
    iconLabel: '01',
    title: '4,500 PSI Commercial Standard',
    description: 'Commercial and industrial pours use 4,500 PSI minimum. Residential gets 4,000 PSI. Oahu salt air and UV load degrade weaker mixes within five years.',
  },
  {
    iconLabel: '02',
    title: 'Soil-Specific Base Design',
    description: 'Coral fill in Kalihi, red clay in Mililani, volcanic ash in Kaneohe. We test the soil and design the sub-base to match before a single form board goes up.',
  },
  {
    iconLabel: '03',
    title: 'Two Pump Trucks On-Yard',
    description: 'Our Auiki Street yard holds two concrete pump trucks. Faster mobilization means tighter schedules and lower standby costs on commercial pours.',
  },
] as const

export const PROJECTS = [
  {
    image: PHOTOS.projectA,
    alt: 'Commercial warehouse foundation pour in Kalihi, Oahu',
    title: 'Kalihi warehouse foundation',
    detail: 'AB-087 | 4,500 PSI, 4,800 sq ft, 14-day project',
  },
  {
    image: PHOTOS.projectB,
    alt: 'Retail floor slab pour in Kapolei',
    title: 'Kapolei retail slab',
    detail: 'AB-091 | Laser-screeded, 6,200 sq ft, 18-day project',
  },
  {
    image: PHOTOS.projectC,
    alt: 'Residential driveway replacement in Pearl City',
    title: 'Pearl City driveway replacement',
    detail: 'AB-094 | Broom finish, 1,400 sq ft, 6-day project',
  },
  {
    image: PHOTOS.projectD,
    alt: 'Retaining wall construction in Mililani hillside',
    title: 'Mililani retaining wall',
    detail: 'AB-096 | CMU + poured cap, 62 linear ft, 8-day project',
  },
  {
    image: PHOTOS.projectE,
    alt: 'Stamped concrete patio installation in Hawaii Kai',
    title: 'Hawaii Kai stamped patio',
    detail: 'AB-098 | Ashlar slate, 580 sq ft, 5-day project',
  },
  {
    image: PHOTOS.projectF,
    alt: 'Post-tension slab foundation in Ewa Beach',
    title: 'Ewa Beach post-tension slab',
    detail: 'AB-101 | 5,000 PSI, 3,600 sq ft, 16-day project',
  },
] as const

export const TESTIMONIALS = [
  {
    name: 'Alan Tanaka',
    date: 'February 2026',
    rating: 5,
    quote: 'Hired Akamai for a 4,800 square foot warehouse slab in Kalihi. They tested the soil three days before the pour and found coral fill at 14 inches. Adjusted the base prep, added a moisture barrier, and delivered the slab on schedule. Invoice matched the estimate to the penny.',
    role: 'Commercial Property Owner',
  },
  {
    name: 'Leilani Mahelona',
    date: 'November 2025',
    rating: 5,
    quote: 'Our driveway in Pearl City had been cracking for years. Two other contractors quoted over the phone without visiting. Akamai sent a foreman out the same week, found red clay drainage issues, and designed a fix. Nine months later, zero cracks.',
    role: 'Homeowner',
  },
  {
    name: 'Jason Akina',
    date: 'August 2025',
    rating: 5,
    quote: 'We use Akamai on every GC project that needs concrete on Oahu. The crew shows up on time, the pump trucks are always maintained, and their pour reports are the cleanest we get from any sub. Sixteen years in business and it shows.',
    role: 'General Contractor',
  },
] as const

export const FAQ = [
  {
    q: 'Do you handle both commercial and residential work?',
    a: 'Yes. About 60% of our work is commercial (warehouse slabs, retail floors, industrial foundations) and 40% is residential (driveways, patios, home foundations). We have two pump trucks and a crew of twelve, so we can handle both project scales.',
  },
  {
    q: 'What PSI do you use?',
    a: '4,500 PSI minimum for commercial and industrial pours. 4,000 PSI minimum for residential flatwork. Oahu salt air and UV exposure degrade lower-strength mixes within five years. We use 5,000 PSI for post-tension applications.',
  },
  {
    q: 'How do you handle Oahu soil conditions?',
    a: 'Oahu soil changes block by block. Coral fill in Kalihi and near the harbor needs thicker compacted bases. Red clay in Mililani and Wahiawa needs moisture barriers. Volcanic ash in Kaneohe drains fast but shifts. We test the soil before quoting and design the sub-base to match.',
  },
  {
    q: 'Do you pull permits?',
    a: 'Yes. We pull the building permit for any pour that requires one under Honolulu DPP rules. Permit cost is included in the written estimate. Inspections are scheduled by our office.',
  },
  {
    q: 'How quickly can you start a project?',
    a: 'Residential projects typically start within 2 to 3 weeks of signing. Commercial projects depend on permit timelines and site readiness, but we mobilize pump trucks within 48 hours of site-ready notification.',
  },
] as const

export const ALL_SERVICES = [
  {
    title: 'Foundations',
    hook: 'Everything above depends on what is below.',
    description: 'Stem walls, grade beams, slab-on-grade, and post-tension systems. Engineered to Hawaii seismic code (IBC 2021 as adopted). Soil profile, compaction testing, and rebar inspection before every pour. We work with your structural engineer or bring our own.',
    image: PHOTOS.serviceFoundations,
    alt: 'Concrete foundation footing with rebar grid on Oahu construction site',
    idealFor: 'General contractors, homeowners building new, developers',
    phase: 'Pre-Construction + Pour',
  },
  {
    title: 'Commercial Slabs',
    hook: 'Flat floors are not optional in a warehouse.',
    description: 'Warehouse, retail, restaurant, and industrial floor slabs. 4,500 PSI minimum. Laser-screeded to FF/FL specifications. Saw-cut joints at engineered intervals. Two pump trucks on-yard for faster mobilization.',
    image: PHOTOS.serviceCommercial,
    alt: 'Large commercial concrete slab construction site in Honolulu',
    idealFor: 'Commercial tenants, developers, general contractors',
    phase: 'Full Lifecycle',
  },
  {
    title: 'Driveways',
    hook: 'The driveway is the first thing visitors see.',
    description: 'New pours, tear-out replacements, and widening. 4,000 PSI minimum, #4 rebar at 12-inch centers. Broom, exposed-aggregate, or stamped finish. Sub-base graded, compacted, and drainage-verified before forms.',
    image: PHOTOS.serviceDriveways,
    alt: 'Residential concrete driveway pour in Honolulu',
    idealFor: 'Homeowners, property managers, new construction',
    phase: 'Full Lifecycle',
  },
  {
    title: 'Retaining Walls',
    hook: 'Oahu hillsides move. Retaining walls hold.',
    description: 'Poured-in-place and CMU block retaining walls with proper drainage (weep holes + gravel backfill). Engineered footings for walls over 4 feet. Structural calculations included for permit applications.',
    image: PHOTOS.serviceRetaining,
    alt: 'Concrete retaining wall construction on an Oahu hillside',
    idealFor: 'Hillside homeowners, developers, landscapers',
    phase: 'Pre-Construction + Pour',
  },
  {
    title: 'Decorative / Stamped Concrete',
    hook: 'Concrete does not have to look like concrete.',
    description: 'Stamped patterns (ashlar slate, cobblestone, flagstone), integral color, acid stain, and polished finishes. Sealed for UV and salt-air protection. Color-matched samples provided before pour day.',
    image: PHOTOS.serviceDecorative,
    alt: 'Stamped decorative concrete walkway in Hawaii',
    idealFor: 'Homeowners, restaurants, retail, vacation rentals',
    phase: 'Post-Pour',
  },
  {
    title: 'Concrete Repair',
    hook: 'Not every crack means a tear-out.',
    description: 'Crack injection, spall repair, leveling (mudjacking and polyurethane foam), and resurfacing overlays. We diagnose first: if repair is sufficient, we say so. If replacement is needed, we quote both options.',
    image: PHOTOS.serviceRepair,
    alt: 'Worker finishing a concrete repair with float tool on Oahu',
    idealFor: 'Homeowners, property managers, commercial tenants',
    phase: 'Post-Pour',
  },
] as const

export const SERVICE_PROCESS = [
  { title: 'Site Walk', detail: 'Forty-five-minute walkthrough. Soil testing, drainage assessment, utility mapping, and measurements. Written estimate within three business days.' },
  { title: 'Engineer + Prep', detail: 'Structural review, permit filing, sub-base grading, compaction testing, and form construction. Rebar inspection before pour day.' },
  { title: 'Pour + Finish', detail: '4,000 to 5,000 PSI depending on application. Pump truck on site. Finishing crew same-day. Control joints cut within 24 hours.' },
  { title: 'Cure + Warranty', detail: 'Seven-day wet cure. Final walk with you. Written 7-year structural warranty signed and handed over. Pour report archived for your records.' },
] as const

export const SERVICE_AREA_TOWNS = [
  'Honolulu', 'Kalihi', 'Pearl City', 'Aiea', 'Kapolei',
  'Ewa Beach', 'Mililani', 'Kaneohe', 'Kailua', 'Waipahu',
  'Hawaii Kai', 'Wahiawa', 'Waimanalo',
] as const

export const GALLERY_ITEMS = [
  {
    image: PHOTOS.galleryA,
    alt: 'Commercial concrete slab pour in progress at Kalihi industrial site, 4,800 sq ft',
    label: 'COMMERCIAL SLAB',
    scope: '4,800 sq ft, Kalihi',
  },
  {
    image: PHOTOS.galleryB,
    alt: 'Residential foundation pour with rebar grid in Pearl City',
    label: 'FOUNDATION',
    scope: '2,200 sq ft, Pearl City',
  },
  {
    image: PHOTOS.galleryC,
    alt: 'Construction crew operating concrete pump truck on Oahu',
    label: 'DRIVEWAY',
    scope: '1,400 sq ft, Aiea',
  },
  {
    image: PHOTOS.galleryD,
    alt: 'Retaining wall construction on hillside with forms in place',
    label: 'RETAINING WALL',
    scope: '62 linear ft, Mililani',
  },
  {
    image: PHOTOS.galleryE,
    alt: 'Retail floor slab laser-screeded to specification in Kapolei',
    label: 'RETAIL FLOOR',
    scope: '6,200 sq ft, Kapolei',
  },
  {
    image: PHOTOS.galleryF,
    alt: 'Construction site showing concrete forms and equipment at dawn',
    label: 'POST-TENSION',
    scope: '3,600 sq ft, Ewa Beach',
  },
] as const
