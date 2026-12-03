/**
 * Shared SEO + GEO metadata, common problems, service process, and visible FAQ
 * profiles for flagship services and categories in Jaipur.
 * Used by both ServiceDetail.jsx and scripts/generate-route-html.js so static
 * HTML metadata and client-rendered metadata remain identical.
 */

const CATEGORY_PROFILES = {
  electrician: {
    seoTitlePrefix: 'Electrician in Jaipur',
    seoSuffix: 'Home Electrical Services - VisvasaHome',
    commonProblems: [
      'Loose, sparking, or non-working wall switches and power sockets',
      'Frequent MCB tripping, fuse overload, and distribution board faults',
      'New ceiling fan, exhaust fan, LED tube light, or chandelier installation',
      'Heavy appliance power point wiring for air conditioners and geysers'
    ],
    processSteps: [
      'Select the required electrical task and Jaipur locality before booking.',
      'Technician inspects wiring load, switchboard condition, and safety earthing on arrival.',
      'Replaces faulty switches, MCBs, or fixtures cleanly and tests voltage load before signoff.'
    ],
    faqs: [
      {
        q: 'Do electricians handle both minor switch repairs and appliance wiring in Jaipur?',
        a: 'Yes, VisvasaHome electricians handle switch and socket replacements, MCB and fuse box repairs, fan and light fitting installations, and dedicated AC or geyser power points across Jaipur.'
      },
      {
        q: 'Are spare parts like switches or MCBs included in the base visit charge?',
        a: 'The listed base price covers inspection and labour for the standard scope. Replacement hardware is billed transparently after your approval or you may provide your own fittings.'
      }
    ]
  },
  plumbing: {
    seoTitlePrefix: 'Plumber in Jaipur',
    seoSuffix: 'Home Plumbing Services - VisvasaHome',
    commonProblems: [
      'Dripping taps, worn washers, mixer cartridges, and leaky bathroom faucets',
      'Concealed or exposed pipe joint leaks causing dampness on walls',
      'Clogged kitchen sinks, floor traps, washbasin waste pipes, and bathroom drains',
      'Faulty toilet flush valves, jet sprays, and overhead tank or motor pump faults'
    ],
    processSteps: [
      'Choose the plumbing repair or installation service needed for your home.',
      'Plumber inspects water pressure, valve shutoff, and leak points before starting.',
      'Completes sealing, part replacement, or drain clearing and tests for zero leakage.'
    ],
    faqs: [
      {
        q: 'Which Jaipur areas do VisvasaHome plumbers cover?',
        a: 'Plumbing services are available across Jaipur, including Vaishali Nagar, Mansarovar, Jagatpura, Malviya Nagar, C-Scheme, Raja Park, Nirman Nagar, and nearby residential colonies.'
      },
      {
        q: 'Do plumbers bring basic tools for leak and blockage repairs?',
        a: 'Yes, technicians carry standard plumbing tools, wrenches, and sealants. Any new taps, pipes, or cartridges needed are confirmed with you upfront.'
      }
    ]
  },
  'ac-services': {
    seoTitlePrefix: 'AC Repair in Jaipur',
    seoSuffix: 'AC Service at Home - VisvasaHome',
    commonProblems: [
      'Reduced cooling output during peak Jaipur summer heat',
      'Water dripping or ice buildup from the indoor split AC unit',
      'Dust-clogged blower fins, evaporator coils, and drain pipes',
      'Refrigerant gas top-up checks, PCB faults, or full split AC installation'
    ],
    processSteps: [
      'Book an AC inspection, basic service, deep foam wash, or repair visit.',
      'Technician checks airflow, coil dust, drain line, and cooling temperature first.',
      'Cleans filters, flushes drain lines or coils, and verifies cooling performance.'
    ],
    faqs: [
      {
        q: 'When should I choose AC Deep Service instead of AC Basic Service?',
        a: 'AC Basic Service covers filter and dry coil upkeep, whereas AC Deep Service uses pressurized coil cleaning and drain flushing—recommended before peak Jaipur summers or if airflow feels weak.'
      },
      {
        q: 'Can technicians inspect why my AC is not cooling at home?',
        a: 'Yes, you can book an AC Not Cooling diagnosis visit at your home in Jaipur to check gas pressure, capacitor health, fan motor, and PCB operation.'
      }
    ]
  },
  carpentry: {
    seoTitlePrefix: 'Carpenter in Jaipur',
    seoSuffix: 'Home Carpentry Services - VisvasaHome',
    commonProblems: [
      'Misaligned wooden doors, noisy hinges, jammed latches, and main lock repairs',
      'Loose wardrobe channels, kitchen drawer tracks, and cabinet door hinges',
      'Squeaking bed frames, wobbly wooden chairs, and dining table joints',
      'Wall-mounted TV brackets, curtain rods, floating shelves, and modular furniture assembly'
    ],
    processSteps: [
      'Pick the carpentry repair or wall-drilling installation service needed.',
      'Carpenter checks wood alignment, wall load points, and hinge or lock fitment.',
      'Executes planing, fastening, or assembly cleanly and checks smooth operation.'
    ],
    faqs: [
      {
        q: 'Do VisvasaHome carpenters handle small furniture and door fixes?',
        a: 'Yes, you can book carpenters in Jaipur for individual repairs such as door lock alignment, drawer channels, bed joints, curtain rods, and flat-pack furniture assembly.'
      },
      {
        q: 'Do technicians bring drills and wall anchors for shelf or TV mounting?',
        a: 'Standard carpentry hand tools and drills are carried by the technician; specialized brackets or heavy fasteners are confirmed before work begins.'
      }
    ]
  },
  cleaning: {
    seoTitlePrefix: 'Home Cleaning Services in Jaipur',
    seoSuffix: 'VisvasaHome',
    commonProblems: [
      'Everyday dust accumulation on floors, furniture, fans, balconies, and windows',
      'Hard-water soap scale, tile grime, and odour in home bathrooms',
      'Deep sanitization needed for 1 BHK, 2 BHK, or 3 BHK homes before shifting or guests',
      'Spills, dust, and stains on upholstered sofas, carpets, and mattresses'
    ],
    processSteps: [
      'Select room-level upkeep, bathroom cleaning, sofa cleaning, or full home deep clean.',
      'Cleaning professionals arrive with task checklist and surface-safe cleaning supplies.',
      'Complete room-by-room cleaning followed by a final walkthrough inspection with you.'
    ],
    faqs: [
      {
        q: 'What is included in VisvasaHome cleaning services in Jaipur?',
        a: 'Depending on the selected package, services cover sweeping and mopping, dusting, bathroom scrubbing, sofa or mattress shampooing, and full 1 BHK to 3 BHK home deep cleaning.'
      },
      {
        q: 'Can I book a cleaning visit for a single bathroom or sofa only?',
        a: 'Yes, individual services like Bathroom Cleaning, Sofa Cleaning, and Sweeping & Mopping can be booked separately without taking a full-home package.'
      }
    ]
  },
  painting: {
    seoTitlePrefix: 'Home Renovation & Painting in Jaipur',
    seoSuffix: 'VisvasaHome',
    commonProblems: [
      'Faded interior walls, peeling putty, damp patches, and scuff marks',
      'Full 1 RK, 1 BHK, 2 BHK, or 3 BHK repainting before moving in or renting out',
      'Exterior weather-coat protection, gate repainting, or accent texture walls',
      'Wallpaper installation and surface priming preparation'
    ],
    processSteps: [
      'Select your home size or specific wall painting / renovation scope.',
      'Team checks wall surface condition, putty repairs needed, and colour plan.',
      'Completes masking, priming, coat application, and post-work floor cleanup.'
    ],
    faqs: [
      {
        q: 'Can I book single-room painting or full flat painting in Jaipur?',
        a: 'Yes, VisvasaHome lists scoped options ranging from Single Room Painting and Wallpaper Installation to 1 BHK, 2 BHK, 3 BHK, and Exterior Wall Painting across Jaipur.'
      }
    ]
  }
};

const FLAGSHIP_SERVICE_OVERRIDES = {
  'switch-socket-repair': {
    title: 'Electrician in Jaipur | Home Electrical Services - VisvasaHome',
    description: 'Book an electrician in Jaipur for switchboard repair, socket replacement, wiring fixes, and home electrical services with transparent pricing on VisvasaHome.'
  },
  'mcb-fuse-repair': {
    title: 'Electrician in Jaipur | MCB & Fuse Box Repair - VisvasaHome',
    description: 'Resolve tripping MCBs, burnt fuse links, and power load issues in Jaipur with trained VisvasaHome electricians.'
  },
  'pipe-leak-repair': {
    title: 'Plumber in Jaipur | Home Plumbing Services - VisvasaHome',
    description: 'Book a trusted plumber in Jaipur for leaking pipes, dripping taps, bathroom fittings, and drainage repairs via VisvasaHome.'
  },
  'tap-washer-repair': {
    title: 'Plumber in Jaipur | Tap & Faucet Repair - VisvasaHome',
    description: 'Fix leaking taps, faulty mixers, and worn washers in Jaipur with reliable VisvasaHome plumbing professionals.'
  },
  'ac-basic-service': {
    title: 'AC Repair in Jaipur | AC Service at Home - VisvasaHome',
    description: 'Book AC service at home in Jaipur with VisvasaHome. Filter cleaning, cooling inspection, jet servicing, and repairs across Jaipur localities.'
  },
  'ac-deep-service': {
    title: 'AC Repair in Jaipur | Deep AC Service at Home - VisvasaHome',
    description: 'Get pressurized coil cleaning, drain flushing, and complete split or window AC servicing at home in Jaipur with VisvasaHome.'
  },
  'ac-not-cooling': {
    title: 'AC Repair in Jaipur | AC Cooling Diagnosis & Fix - VisvasaHome',
    description: 'Fix weak cooling, thermostat faults, or compressor issues with experienced AC repair technicians in Jaipur.'
  },
  'door-repair': {
    title: 'Carpenter in Jaipur | Home Carpentry Services - VisvasaHome',
    description: 'Hire skilled carpenters in Jaipur for door alignment, locks, hinges, furniture repairs, shelves, and custom carpentry on VisvasaHome.'
  },
  '1bhk-deep-clean': {
    title: 'Home Cleaning Services in Jaipur | 1 BHK Deep Clean - VisvasaHome',
    description: 'Book thorough home cleaning services in Jaipur for kitchens, bathrooms, floors, windows, and full flats on VisvasaHome.'
  },
  'bathroom-basic': {
    title: 'Home Cleaning Services in Jaipur | Bathroom Cleaning - VisvasaHome',
    description: 'Schedule bathroom cleaning and everyday home cleaning services across Jaipur with transparent pricing on VisvasaHome.'
  },
  '1bhk-painting': {
    title: 'Home Renovation Services in Jaipur | Painting & Upkeep - VisvasaHome',
    description: 'Explore home painting, wall putty, and renovation support across Jaipur with local contractors and technicians on VisvasaHome.'
  },
  'hourly-1hr': {
    title: 'Home Maintenance AMC & Hourly Help in Jaipur - VisvasaHome',
    description: 'Book flexible hourly domestic assistance and recurring home maintenance visits across Jaipur with VisvasaHome.'
  }
};

export function getServiceSeoProfile(serviceId, catalogService) {
  const name = catalogService?.name || 'Home Service';
  const price = catalogService?.price || 299;
  const catId = catalogService?.categoryId || '';
  const override = FLAGSHIP_SERVICE_OVERRIDES[serviceId];
  const categoryProfile = CATEGORY_PROFILES[catId] || null;

  const title = override?.title
    || (categoryProfile ? `${name} | ${categoryProfile.seoTitlePrefix} - VisvasaHome` : `${name} in Jaipur | VisvasaHome`);

  const description = override?.description
    || `Book ${name} in Jaipur starting at ₹${price} with VisvasaHome. Transparent scope, upfront pricing, and local home-service professionals across Jaipur.`;

  return {
    title,
    description,
    commonProblems: categoryProfile?.commonProblems || null,
    processSteps: categoryProfile?.processSteps || null,
    faqs: categoryProfile?.faqs || null
  };
}
