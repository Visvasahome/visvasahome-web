// VisvasaHome — Complete Service Catalog
// 11 Categories → 3-4 Sub-Categories each → 2-6 Service Packages each

export const CATALOG = [

  // ─── 1. CLEANING ──────────────────────────────────────────────────
  {
    id: 'cleaning', name: 'Cleaning', slug: 'cleaning', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Spotless every corner',
    subCategories: [
      {
        id: 'home-cleaning', name: 'Home Cleaning', slug: 'home-cleaning', emoji: '',
        services: [
          { id: 'sweeping-mopping', name: 'Sweeping & Mopping', price: 199, time: '45 min', rating: 4.7, reviews: '28,100', desc: 'Double broom sweep + germicide floor mop', badge: 'Daily Essential', inclusions: ['Dry broom sweep under sofas/beds', 'Wet mopping with hospital-grade disinfectant', 'Spot stain treatment on tiles', 'Fresh pine or citrus fragrance finish'] },
          { id: 'dusting-wiping', name: 'Dusting & Wiping', price: 149, time: '45 min', rating: 4.8, reviews: '19,500', desc: 'Microfiber dust of tables, electronics, shelves', inclusions: ['TV consoles, tables, chairs and desks', 'Bookshelf and picture frame wipe', 'Door handles and switchboard sanitize', 'Microfiber static dust absorption'] },
          { id: 'window-cleaning', name: 'Window Cleaning', price: 199, time: '45 min', rating: 4.7, reviews: '7,300', desc: 'Streak-free glass + mesh wipe + track vacuum', inclusions: ['Inside and outside glass streak-free wipe', 'Window track dirt vacuuming', 'Mosquito net mesh gentle sponge clean', 'Window sill wipe down'] },
          { id: 'balcony-cleaning', name: 'Balcony Cleaning', price: 249, time: '45 min', rating: 4.7, reviews: '14,600', desc: 'Floor wash, railing dust-off, drain clearing', inclusions: ['Balcony floor water wash and scrub', 'Railing metal or glass wipe', 'Drain trap debris clearance', 'Pot stand dust-off'] },
          { id: 'fan-cleaning', name: 'Fan Cleaning', price: 99, time: '30 min', rating: 4.6, reviews: '11,200', desc: 'Ceiling and exhaust fan blade deep clean', inclusions: ['Up to 3 ceiling fans cleaned', 'Blade top/bottom thick dust wipe', 'Motor cover dust-off', 'Exhaust fan mesh degrease'] },
        ]
      },
      {
        id: 'deep-cleaning', name: 'Deep Cleaning', slug: 'deep-cleaning', emoji: '', badge: 'Most Booked',
        services: [
          { id: '1bhk-deep-clean', name: '1 BHK Deep Clean', price: 1199, time: '3-4 hrs', rating: 4.8, reviews: '18,900', desc: 'Full 1 BHK top-to-bottom intensive clean', badge: 'Bestseller', inclusions: ['All rooms swept, mopped, dusted', 'Bathroom and toilet deep scrub', 'Kitchen countertop and stove degreased', 'Cupboard exteriors wiped'] },
          { id: '2bhk-deep-clean', name: '2 BHK Deep Clean', price: 1799, time: '5-6 hrs', rating: 4.8, reviews: '14,200', desc: 'Complete 2 BHK with all rooms and bathrooms', inclusions: ['All 2 BHK rooms cleaned top to bottom', 'Both bathrooms deep scrubbed', 'Full kitchen degreased', 'Balcony and windows cleaned'] },
          { id: '3bhk-deep-clean', name: '3 BHK Deep Clean', price: 2499, time: '7-8 hrs', rating: 4.9, reviews: '9,400', desc: 'Comprehensive 3 BHK intensive clean service', inclusions: ['All 3 BHK rooms cleaned', 'All bathrooms deep scrubbed', 'Full kitchen degreased', 'Balcony, windows and ceiling fans'] },
          { id: 'sofa-cleaning', name: 'Sofa Cleaning', price: 399, time: '60 min', rating: 4.7, reviews: '12,800', desc: 'Fabric/leather sofa deep steam or dry clean', inclusions: ['Pre-vacuuming dry dirt and crumbs', 'Steam or foam deep shampoo', 'Stain spot treatment', 'Deodorant fresh finish'] },
          { id: 'carpet-cleaning', name: 'Carpet and Rug Cleaning', price: 299, time: '45 min', rating: 4.7, reviews: '8,200', desc: 'Dry foam + vacuum deep carpet cleaning', inclusions: ['Dry vacuum to remove loose particles', 'Hot water extraction or foam shampoo', 'Stain removal treatment', 'Deodorizing spray'] },
          { id: 'mattress-cleaning', name: 'Mattress Cleaning', price: 299, time: '40 min', rating: 4.8, reviews: '6,900', desc: 'Anti-allergen vacuum + UV sanitize mattress', inclusions: ['High-power vacuum suction', 'UV anti-allergen light treatment', 'Stain spot removal', 'Fresh deodorizer spray'] },
        ]
      },
      {
        id: 'bathroom-cleaning', name: 'Bathroom Cleaning', slug: 'bathroom-cleaning', emoji: '',
        services: [
          { id: 'bathroom-basic', name: 'Bathroom Cleaning', price: 299, time: '45 min', rating: 4.8, reviews: '25,400', desc: 'Tile scrub, descaling, mirror shine', badge: 'Bestseller', inclusions: ['Intensive tile scrubbing and limescale removal', 'Toilet bowl, washbasin and tap descaling', 'Mirror streak-free wipe and floor disinfection', 'Anti-fungal and odor neutralizing'] },
          { id: 'bathroom-deep', name: 'Bathroom Deep Clean', price: 499, time: '90 min', rating: 4.9, reviews: '8,700', desc: 'Full grout cleaning, exhaust, tank clean', inclusions: ['Everything in basic + grout line scrubbing', 'Exhaust fan deep clean', 'Flush tank cleaning', 'Ceiling and wall tile top-to-bottom'] },
          { id: 'toilet-deep', name: 'Toilet Deep Cleaning', price: 199, time: '30 min', rating: 4.7, reviews: '15,300', desc: 'Anti-bacterial toilet bowl and seat clean', inclusions: ['Bowl inside scrub with anti-bacterial liquid', 'Seat, lid, and rim wipe', 'Flush handle sanitization', 'Floor around toilet disinfection'] },
        ]
      },
      {
        id: 'party-cleaning', name: 'Party Cleaning', slug: 'party-cleaning', emoji: '',
        services: [
          { id: 'pre-party-clean', name: 'Pre-Party Express Clean', price: 299, time: '60 min', rating: 4.9, reviews: '5,200', desc: 'Fast turnaround before your guests arrive', inclusions: ['Living room reset and cushion fluffing', 'Guest washroom sanitization and towel setup', 'Dining table cleanup and glass shine', 'Trash empty and room freshening'] },
          { id: 'after-party-clean', name: 'After-Party Express Clean', price: 399, time: '90 min', rating: 4.9, reviews: '6,400', desc: 'Cleanup of bottles, plates, spillages', inclusions: ['Party disposables and bottle clearing', 'Drink spill and food stain scrubbing', 'Sink dishes wash and kitchen reset', 'All rooms aired and deodorized'] },
        ]
      },
    ]
  },

  // ─── 2. KITCHEN ───────────────────────────────────────────────────
  {
    id: 'kitchen', name: 'Kitchen', slug: 'kitchen', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Cook smarter, clean faster',
    subCategories: [
      {
        id: 'daily-kitchen', name: 'Daily Kitchen Help', slug: 'daily-kitchen', emoji: '',
        services: [
          { id: 'utensils', name: 'Utensils / Dishwashing', price: 99, time: '30 min', rating: 4.7, reviews: '32,000', desc: 'Grease-free dishwashing, sink scrub, dry stacking', badge: 'Daily Essential', inclusions: ['Heavy grease removal from pans and kadhais', 'Dishwashing of plates, spoons, cups', 'Sink area scrub and drain wipe', 'Neat dry stacking into rack'] },
          { id: 'kitchen-prep', name: 'Kitchen Prep', price: 149, time: '30 min', rating: 4.9, reviews: '11,400', desc: 'Chopping, peeling, kneading, meal prep', inclusions: ['Vegetable peeling, washing and slicing', 'Atta kneading and ingredient setup', 'Garlic/ginger peeling and prep', 'Cutting board and countertop cleanup'] },
        ]
      },
      {
        id: 'kitchen-cleaning', name: 'Kitchen Cleaning', slug: 'kitchen-cleaning', emoji: '',
        services: [
          { id: 'kitchen-surface-clean', name: 'Kitchen Cleaning', price: 399, time: '60 min', rating: 4.7, reviews: '21,300', desc: 'Stovetop degreasing, backsplash, sink sanitize', badge: 'Deep Clean', inclusions: ['Gas burner and cooktop heavy grease removal', 'Tile backsplash oil splatter scrubbing', 'Chimney external hood wipe', 'Sink disinfectant wash and counter polish'] },
          { id: 'fridge-cleaning', name: 'Fridge Cleaning', price: 199, time: '40 min', rating: 4.7, reviews: '8,600', desc: 'Shelf removal, stain cleanup, deodorizing', inclusions: ['Removable tray and drawer deep wash', 'Spill cleanup and deodorizing wipe', 'Exterior body and door gasket sanitization', 'Eco-friendly food-safe cleaning agents'] },
          { id: 'kitchen-cabinet-cleaning', name: 'Kitchen Cabinet Cleaning', price: 299, time: '60 min', rating: 4.6, reviews: '6,100', desc: 'Internal shelf wipe, spice organizing', inclusions: ['Shelf emptying and inside damp wipe', 'Spice jar exterior dust wipe', 'Expiry date organization', 'Neat re-shelving'] },
          { id: 'chimney-cleaning', name: 'Chimney Deep Cleaning', price: 599, time: '90 min', rating: 4.8, reviews: '4,500', desc: 'Filter removal, grease tank clean, mesh soak', badge: 'Heavy Duty', inclusions: ['Filter mesh removal and soaking in degreaser', 'Grease trap tank cleaning', 'Fan blade interior wipe', 'Outer body polish'] },
          { id: 'microwave-cleaning', name: 'Microwave Cleaning', price: 149, time: '30 min', rating: 4.6, reviews: '3,800', desc: 'Interior steam clean, turntable soak, deodorize', inclusions: ['Interior steam loosening of food splatter', 'Turntable glass tray removal and soak wash', 'Rubber door seal wipe', 'Deodorizing with lemon treatment'] },
        ]
      },
    ]
  },

  // ─── 3. HOUSEWORK ─────────────────────────────────────────────────
  {
    id: 'housework', name: 'Housework', slug: 'housework', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Your home, our hands',
    subCategories: [
      {
        id: 'laundry-ironing', name: 'Laundry and Ironing', slug: 'laundry-ironing', emoji: '',
        services: [
          { id: 'laundry', name: 'Laundry', price: 149, time: '45 min', rating: 4.6, reviews: '8,900', desc: 'Wash machine load, cycle oversight, hanging', inclusions: ['Color separation (whites vs colors)', 'Machine loading with optimal detergent', 'Cycle completion oversight and lint removal', 'Clothesline or dryer transfer'] },
          { id: 'ironing-folding', name: 'Ironing and Folding', price: 199, time: '60 min', rating: 4.8, reviews: '12,700', desc: 'Wrinkle-free press of shirts, sarees, trousers', badge: 'Top Rated', inclusions: ['Up to 15 garments steam or dry pressed', 'Crisp collar and crease lines', 'Hanger placement or compact drawer fold', 'Delicate fabric heat regulation'] },
          { id: 'laundry-ironing-combo', name: 'Laundry + Ironing Combo', price: 299, time: '90 min', rating: 4.8, reviews: '9,200', desc: 'Complete wash, dry and iron service', badge: 'Best Value', inclusions: ['Full laundry cycle + drying', 'Up to 12 garments ironed', 'Sorting and placement', 'Same-day service available'] },
        ]
      },
      {
        id: 'organization', name: 'Organization and Declutter', slug: 'organization', emoji: '',
        services: [
          { id: 'wardrobe-cleaning', name: 'Wardrobe Cleaning', price: 199, time: '45 min', rating: 4.6, reviews: '9,800', desc: 'Fold, color-sort, shelf wipe, declutter', inclusions: ['Full clothes stack sorting by category', 'Crisp military fold alignment', 'Shelf and drawer dust wipe', 'Hanger arrangement by color/use'] },
          { id: 'packing-unpacking', name: 'Packing / Unpacking', price: 499, time: '2 hrs', rating: 4.8, reviews: '3,100', desc: 'Organized packing or unpacking for relocation', inclusions: ['Careful packing into carton boxes', 'Unpacking and systematic placement', 'Fragile items bubble-wrap assistance', 'Cardboard folding and room declutter'] },
          { id: 'house-organization', name: 'House Organization', price: 349, time: '90 min', rating: 4.7, reviews: '5,600', desc: 'Full home organize shelves, drawers, racks', inclusions: ['Kitchen pantry and cabinet organize', 'Bedroom drawers and wardrobe arrange', 'Living room shelf styling', 'Label-based storage system setup'] },
        ]
      },
      {
        id: 'hourly-help', name: 'Hourly Help', slug: 'hourly-help', emoji: '', badge: 'Most Popular',
        services: [
          { id: 'hourly-30min', name: 'Hourly Help (30 min)', price: 149, time: '30 min', rating: 4.8, reviews: '14,200', desc: 'Flexible 30-min booking for quick chores', badge: 'Quick Fix', inclusions: ['Any single chore task', 'Background verified Pro', 'Arrives in 15 minutes', 'Bring own supplies or request kit'] },
          { id: 'hourly-1hr', name: 'Hourly Help (1 hour)', price: 249, time: '1 hr', rating: 4.8, reviews: '22,500', desc: 'One hour of flexible housework help', badge: 'Most Popular', inclusions: ['Multiple small tasks in 1 hr', 'Background verified Pro', 'Arrives in 15 minutes', 'Standard cleaning kit provided'] },
          { id: 'hourly-2hr', name: 'Hourly Help (2 hours)', price: 449, time: '2 hrs', rating: 4.8, reviews: '11,300', desc: 'Two full hours for multiple chores', inclusions: ['Up to 4-5 household tasks', 'Background verified Pro', 'Priority scheduling', 'Quality assurance check'] },
        ]
      },
      {
        id: 'garden-outdoor', name: 'Garden and Outdoor', slug: 'garden-outdoor', emoji: '',
        services: [
          { id: 'plant-care', name: 'Plant Care', price: 149, time: '30 min', rating: 4.8, reviews: '3,800', desc: 'Watering, pruning, potting, misting', inclusions: ['Targeted watering by plant species', 'Yellow/dead foliage trimming', 'Soil loosening (gudai)', 'Leaf misting and pot tray wipe'] },
          { id: 'garden-cleaning', name: 'Garden / Terrace Clean', price: 299, time: '60 min', rating: 4.6, reviews: '2,100', desc: 'Leaf clearance, weed pull, path sweep', inclusions: ['Dead leaf clearance and composting', 'Weed removal and path sweep', 'Pot repositioning', 'Water drain check'] },
        ]
      },
    ]
  },

  // ─── 4. PEST CONTROL ──────────────────────────────────────────────
  {
    id: 'pest-control', name: 'Pest Control', slug: 'pest-control', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Zero pests guaranteed',
    subCategories: [
      {
        id: 'cockroach-ant', name: 'Cockroach and Ant', slug: 'cockroach-ant', emoji: '',
        services: [
          { id: 'cockroach-gel', name: 'Cockroach Gel Treatment', price: 399, time: '60 min', rating: 4.8, reviews: '21,500', desc: 'Bait gel in cabinets, pipes, joints', badge: 'Odorless', inclusions: ['Non-spray odorless bait gel application', 'Kitchen cabinets and under-sink gel', 'Appliance gap treatment', '3-month effectiveness guarantee'] },
          { id: 'cockroach-spray', name: 'Cockroach Spray Treatment', price: 499, time: '60 min', rating: 4.7, reviews: '14,200', desc: 'Residual spray for severe infestation', inclusions: ['Full-perimeter insecticide spray', 'Safe for kitchen use after 2-hr dry time', 'Drain and pipe mouth treatment', '2-month effectiveness guarantee'] },
          { id: 'ant-control', name: 'Ant Control Treatment', price: 349, time: '45 min', rating: 4.7, reviews: '8,900', desc: 'Ant colony bait treatment + perimeter seal', inclusions: ['Ant trail identification and baiting', 'Entry point sealing gel', 'Garden perimeter powder dusting', '2-month re-service if required'] },
        ]
      },
      {
        id: 'mosquito-bed-bugs', name: 'Mosquito and Bed Bugs', slug: 'mosquito-bed-bugs', emoji: '',
        services: [
          { id: 'mosquito-fogging', name: 'Mosquito Fogging', price: 699, time: '60 min', rating: 4.6, reviews: '7,800', desc: 'Thermal fog treatment - lawn, drains', inclusions: ['Thermal fog for garden, balcony, drains', 'Larval breeding site treatment', 'Water body anti-larval tablet', '15-day effectiveness guarantee'] },
          { id: 'bed-bug-treatment', name: 'Bed Bug Treatment', price: 999, time: '90 min', rating: 4.8, reviews: '5,600', desc: 'Heat + residual spray for mattress, frames', badge: 'Most Effective', inclusions: ['Mattress and bed frame full treatment', 'Steam heat application for crevices', 'Residual spray on skirting boards', '45-day free re-treatment guarantee'] },
        ]
      },
      {
        id: 'rodent-termite', name: 'Rodent and Termite', slug: 'rodent-termite', emoji: '',
        services: [
          { id: 'rodent-control', name: 'Rodent Control', price: 799, time: '90 min', rating: 4.7, reviews: '4,200', desc: 'Trap and bait station for rats and mice', inclusions: ['Rodent entry-point survey', 'Glue board and snap trap placement', 'Rodenticide bait stations', 'Monthly follow-up service'] },
          { id: 'termite-treatment', name: 'Termite Treatment', price: 1499, time: '3-4 hrs', rating: 4.9, reviews: '3,100', desc: 'Anti-termite drilling and chemical injection', badge: 'Warranty', inclusions: ['Soil injection + wall drilling method', '5-year anti-termite warranty', 'Termite colony destroyer chemical', 'Annual inspection check'] },
          { id: 'pre-construction-termite', name: 'Pre-Construction Termite', price: 2999, time: '1 day', rating: 4.9, reviews: '1,800', desc: 'Anti-termite soil treatment before flooring', inclusions: ['Soil chemical treatment before slab', 'Column base and plinth treatment', '10-year anti-termite warranty', 'Site completion certificate'] },
        ]
      },
    ]
  },

  // ─── 5. PLUMBING ──────────────────────────────────────────────────
  {
    id: 'plumbing', name: 'Plumbing', slug: 'plumbing', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'No leaks, no worries',
    subCategories: [
      {
        id: 'leaks-repairs', name: 'Leaks and Repairs', slug: 'leaks-repairs', emoji: '', badge: 'Quick Fix',
        services: [
          { id: 'tap-washer-repair', name: 'Tap / Faucet Repair', price: 149, time: '30 min', rating: 4.7, reviews: '32,000', desc: 'Dripping tap washer or cartridge fix', badge: 'Quick Fix', inclusions: ['Drip/leak investigation', 'Washer or O-ring replacement', 'Cartridge tap servicing', 'Water pressure check'] },
          { id: 'pipe-leak-repair', name: 'Pipe Leak Repair', price: 299, time: '45 min', rating: 4.6, reviews: '18,900', desc: 'Exposed or concealed pipe leak sealing', inclusions: ['Pipe leak identification', 'Pipe clamp or sealant fix', 'Concealed pipe wall cutting (if needed)', 'Cement patch post-repair'] },
          { id: 'toilet-flush-repair', name: 'Toilet Flush Repair', price: 199, time: '30 min', rating: 4.7, reviews: '14,200', desc: 'Flush tank or push button fix', inclusions: ['Tank internals inspection', 'Float valve or flush mechanism fix', 'Flush button replacement', 'Water pressure balance check'] },
          { id: 'drainage-blockage', name: 'Drainage / Blockage Clearing', price: 349, time: '45 min', rating: 4.8, reviews: '22,400', desc: 'Kitchen/bathroom drain unclogging', badge: 'Emergency', inclusions: ['Drain blockage cause identification', 'Mechanical plunger or snake cleaning', 'Chemical descaling treatment', 'Water flow test and verify'] },
        ]
      },
      {
        id: 'plumbing-installations', name: 'Installations', slug: 'plumbing-installations', emoji: '',
        services: [
          { id: 'tap-installation', name: 'Tap / Faucet Installation', price: 199, time: '30 min', rating: 4.7, reviews: '9,800', desc: 'New tap or faucet fitting', inclusions: ['Old tap removal', 'New tap fitting (supply: customer)', 'Thread sealing and leak test', 'Water flow check'] },
          { id: 'geyser-installation', name: 'Geyser / Water Heater Install', price: 399, time: '60 min', rating: 4.8, reviews: '7,200', desc: 'Geyser mounting, pipe connection, test', badge: 'ISI Approved', inclusions: ['Wall mounting and bracket fixing', 'Hot/cold pipe connection', 'Pressure relief valve fitting', 'End-to-end leak test'] },
          { id: 'wash-basin-install', name: 'Wash Basin Installation', price: 499, time: '90 min', rating: 4.7, reviews: '5,400', desc: 'Wall hung or pedestal basin fitting', inclusions: ['Basin mounting and bracket fixing', 'Inlet and waste pipe connection', 'Silicon sealing', 'Water test and finishing'] },
          { id: 'shower-install', name: 'Shower / Rain Shower Install', price: 599, time: '90 min', rating: 4.7, reviews: '4,100', desc: 'Shower head or diverter valve fitting', inclusions: ['Old shower removal', 'New shower arm and head fitting', 'Mixer/diverter valve install', 'Waterproofing sealant finish'] },
        ]
      },
      {
        id: 'water-tank', name: 'Water Tank and Motor', slug: 'water-tank', emoji: '',
        services: [
          { id: 'water-tank-cleaning', name: 'Water Tank Cleaning', price: 799, time: '2-3 hrs', rating: 4.8, reviews: '8,600', desc: 'Overhead or underground tank vacuum clean', badge: 'Health and Safety', inclusions: ['Tank draining and dry cleaning', 'Vacuum suction of sludge', 'Anti-bacterial chemical wash', 'Final rinse and refill check'] },
          { id: 'motor-pump-repair', name: 'Motor / Pump Repair', price: 499, time: '60 min', rating: 4.7, reviews: '5,800', desc: 'Water pump motor repair or replacement', inclusions: ['Motor inspection and fault diagnosis', 'Capacitor or winding repair', 'Pump coupling check', 'Test run and pressure verify'] },
        ]
      },
    ]
  },

  // ─── 6. ELECTRICIAN ───────────────────────────────────────────────
  {
    id: 'electrician', name: 'Electrician', slug: 'electrician', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Safe wiring, bright homes',
    subCategories: [
      {
        id: 'electrical-faults', name: 'Faults and Repairs', slug: 'electrical-faults', emoji: '', badge: 'Emergency',
        services: [
          { id: 'switch-socket-repair', name: 'Switch / Socket Repair', price: 149, time: '30 min', rating: 4.7, reviews: '28,400', desc: 'Faulty switch or socket fix or replacement', badge: 'Quick Fix', inclusions: ['Fault diagnosis', 'Old switch/socket removal', 'New unit fitting (supply: customer)', 'Live test and earthing check'] },
          { id: 'mcb-fuse-repair', name: 'MCB / Fuse Box Repair', price: 249, time: '45 min', rating: 4.8, reviews: '14,700', desc: 'Tripping MCB or blown fuse board fix', inclusions: ['Circuit fault diagnosis', 'MCB replacement or reset', 'Wiring continuity check', 'Load balancing advice'] },
          { id: 'short-circuit-fix', name: 'Short Circuit Fix', price: 399, time: '60 min', rating: 4.8, reviews: '9,200', desc: 'Detect and repair short circuit fault', badge: 'Emergency', inclusions: ['Live short circuit tracing', 'Damaged wire or junction repair', 'Insulation replacement', 'Earth leakage test'] },
        ]
      },
      {
        id: 'light-fan-install', name: 'Light and Fan Installation', slug: 'light-fan-install', emoji: '',
        services: [
          { id: 'light-fitting-install', name: 'Light Fitting Installation', price: 149, time: '30 min', rating: 4.7, reviews: '19,800', desc: 'Ceiling or wall light fitting and wiring', inclusions: ['Old fitting removal', 'New fitting mounting', 'L-N-E wire connection', 'Test and switchboard linking'] },
          { id: 'ceiling-fan-install', name: 'Ceiling Fan Installation', price: 199, time: '30 min', rating: 4.7, reviews: '24,500', desc: 'New fan mounting, blade fitting, regulator', inclusions: ['Fan motor mounting on hook/bracket', 'Blade assembly', 'Capacitor and wire connection', 'Speed regulator fitting and test'] },
          { id: 'chandelier-install', name: 'Chandelier / Pendant Install', price: 349, time: '60 min', rating: 4.8, reviews: '5,400', desc: 'Heavy fixture safe mounting and wiring', inclusions: ['Ceiling hook reinforcement', 'Multi-wire hanging fixture assembly', 'Dimmer or switch connection', 'Load and safety test'] },
          { id: 'exhaust-fan-install', name: 'Exhaust Fan Installation', price: 249, time: '45 min', rating: 4.6, reviews: '8,700', desc: 'Bathroom/kitchen exhaust fan wall fitting', inclusions: ['Wall chiseling or core drilling', 'Exhaust fan bracket and blade fitting', 'Wire connection and switch linking', 'Air flow test'] },
        ]
      },
      {
        id: 'appliance-electrical', name: 'Appliance Electrical', slug: 'appliance-electrical', emoji: '',
        services: [
          { id: 'geyser-wiring', name: 'Geyser Wiring / Point', price: 299, time: '45 min', rating: 4.7, reviews: '7,800', desc: 'Dedicated earthed 15A geyser power point', inclusions: ['15A socket with earth fitting', 'Concealed or surface conduit run', 'MCB protection loop', 'Earth continuity test'] },
          { id: 'ac-wiring', name: 'AC Power Point Fitting', price: 349, time: '45 min', rating: 4.7, reviews: '6,200', desc: '16A or 20A dedicated AC power point', inclusions: ['16A dedicated socket fitting', 'Circuit breaker protection', 'Surface conduit wiring run', 'Earthing and load test'] },
          { id: 'inverter-battery-install', name: 'Inverter / Battery Install', price: 499, time: '90 min', rating: 4.8, reviews: '4,900', desc: 'Home inverter setup, battery, panel wiring', inclusions: ['Inverter panel wall mounting', 'Battery connection and tray', 'Transfer switch wiring', 'Load capacity test run'] },
        ]
      },
    ]
  },

  // ─── 7. AC SERVICES ───────────────────────────────────────────────
  {
    id: 'ac-services', name: 'AC Services', slug: 'ac-services', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Cool home all season',
    subCategories: [
      {
        id: 'ac-servicing', name: 'AC Servicing and Gas', slug: 'ac-servicing', emoji: '', badge: 'Most Booked',
        services: [
          { id: 'ac-basic-service', name: 'AC Basic Service', price: 399, time: '60 min', rating: 4.7, reviews: '31,200', desc: 'Jet wash, filter clean, check all functions', badge: 'Must Do Annually', inclusions: ['Filter removal and jet wash', 'Evaporator coil cleaning', 'Condenser coil external cleaning', 'Drain pipe flush and unit test'] },
          { id: 'ac-deep-service', name: 'AC Deep Service', price: 799, time: '2 hrs', rating: 4.8, reviews: '18,400', desc: 'Full foam jet, coil, drain, thermostat check', badge: 'Bestseller', inclusions: ['Everything in basic service', 'Foam jet deep evaporator clean', 'Thermostat calibration', 'Gas pressure check and reading'] },
          { id: 'ac-gas-refill', name: 'AC Gas Refill (R22 / R32)', price: 1499, time: '60 min', rating: 4.8, reviews: '12,700', desc: 'Refrigerant recharge with leak check', inclusions: ['Refrigerant level measurement', 'Gas leak detection and seal', 'R22 or R32 recharge (1 ton)', 'Cooling performance test'] },
        ]
      },
      {
        id: 'ac-install', name: 'AC Install and Uninstall', slug: 'ac-install', emoji: '',
        services: [
          { id: 'ac-installation', name: 'AC Installation (Split)', price: 1199, time: '3-4 hrs', rating: 4.8, reviews: '14,600', desc: 'Wall bracket, indoor unit, outdoor piping', badge: 'Includes Stand', inclusions: ['Indoor unit wall mounting', 'Outdoor unit stand/bracket fixing', 'Copper pipe connection and insulation', 'Electrical wiring and test run'] },
          { id: 'ac-uninstallation', name: 'AC Uninstallation', price: 499, time: '60 min', rating: 4.7, reviews: '8,200', desc: 'Safe removal, gas retrieval, packing', inclusions: ['Gas recovery before removal', 'Pipe cap sealing', 'Indoor and outdoor unit removal', 'Wall hole plastering'] },
        ]
      },
      {
        id: 'ac-repairs', name: 'AC Repairs', slug: 'ac-repairs', emoji: '',
        services: [
          { id: 'ac-not-cooling', name: 'AC Not Cooling Fix', price: 599, time: '90 min', rating: 4.7, reviews: '9,800', desc: 'Diagnose and fix poor cooling issues', inclusions: ['Thermostat and compressor check', 'Gas leak and pressure test', 'Capacitor or PCB fault diagnosis', 'Report with quote for parts'] },
          { id: 'ac-water-leaking', name: 'AC Water Leakage Fix', price: 299, time: '45 min', rating: 4.7, reviews: '7,400', desc: 'Drain pipe blockage or tilt angle fix', inclusions: ['Drain pan inspection', 'Drain pipe unclogging', 'Unit tilt angle correction', 'Leak-free test run'] },
          { id: 'ac-pcb-repair', name: 'AC PCB / Remote Fix', price: 399, time: '60 min', rating: 4.6, reviews: '3,800', desc: 'Circuit board or remote control diagnosis', inclusions: ['PCB visual and functional test', 'Fuse and relay check', 'Remote receiver test', 'Replacement quote if needed'] },
        ]
      },
    ]
  },

  // ─── 8. CARPENTRY ─────────────────────────────────────────────────
  {
    id: 'carpentry', name: 'Carpentry', slug: 'carpentry', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Fix, build, polish',
    subCategories: [
      {
        id: 'furniture-repair', name: 'Furniture Repair', slug: 'furniture-repair', emoji: '',
        services: [
          { id: 'door-repair', name: 'Door / Lock Repair', price: 199, time: '45 min', rating: 4.7, reviews: '24,800', desc: 'Door alignment, hinge tighten, lock fix', badge: 'Quick Fix', inclusions: ['Hinge tightening and lubrication', 'Door frame alignment', 'Lock mechanism repair or replacement', 'Door stopper fitting'] },
          { id: 'drawer-repair', name: 'Drawer / Cabinet Repair', price: 249, time: '45 min', rating: 4.6, reviews: '8,900', desc: 'Drawer track, hinge, handle fixing', inclusions: ['Drawer track replacement or alignment', 'Hinge replacement', 'Handle and knob tightening', 'Cabinet door adjustment'] },
          { id: 'chair-table-repair', name: 'Chair / Table Repair', price: 299, time: '60 min', rating: 4.6, reviews: '6,200', desc: 'Broken leg, joint fixing, minor polishing', inclusions: ['Joint re-gluing and clamping', 'Broken leg dowel repair', 'Surface scratch filling', 'Quick polish finish'] },
          { id: 'bed-frame-repair', name: 'Bed Frame Repair', price: 399, time: '60 min', rating: 4.7, reviews: '5,100', desc: 'Squeaky or broken bed frame fix', inclusions: ['Joint bolt tightening', 'Slat replacement if needed', 'Anti-squeak lubrication', 'Support foot leveling'] },
        ]
      },
      {
        id: 'carpentry-installations', name: 'Installations', slug: 'carpentry-installations', emoji: '',
        services: [
          { id: 'tv-wall-mount', name: 'TV Wall Mount', price: 349, time: '45 min', rating: 4.8, reviews: '18,700', desc: 'TV bracket drilling, mount, wire tuck', badge: 'Popular', inclusions: ['Stud/masonry drill and anchor', 'Bracket leveling and mount', 'TV hanging and angle check', 'Wire management channel fitting'] },
          { id: 'curtain-rod-install', name: 'Curtain Rod Installation', price: 249, time: '30 min', rating: 4.6, reviews: '12,400', desc: 'Curtain bracket drilling and rod fitting', inclusions: ['Bracket measurement and marking', 'Wall drilling and anchor fixing', 'Rod and ring installation', 'Level check'] },
          { id: 'shelf-install', name: 'Wall Shelf Installation', price: 299, time: '45 min', rating: 4.7, reviews: '9,800', desc: 'Floating shelf mounting - level, secure', inclusions: ['Load-bearing wall assessment', 'Shelf bracket drilling and anchoring', 'Shelf placement and level check', 'Weight capacity test'] },
          { id: 'wardrobe-assembly', name: 'Wardrobe / Furniture Assembly', price: 499, time: '2 hrs', rating: 4.8, reviews: '7,600', desc: 'Flat-pack or modular furniture setup', inclusions: ['All parts inventory check', 'Full assembly per manual', 'Wall anchoring for tip-over safety', 'Final level and door alignment'] },
        ]
      },
    ]
  },

  // ─── 9. PAINTING ──────────────────────────────────────────────────
  {
    id: 'painting', name: 'Painting', slug: 'painting', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Fresh walls, fresh feel',
    subCategories: [
      {
        id: 'interior-painting', name: 'Interior Painting', slug: 'interior-painting', emoji: '', badge: 'Most Booked',
        services: [
          { id: '1rk-painting', name: '1 RK / Studio Painting', price: 4999, time: '1-2 days', rating: 4.8, reviews: '9,200', desc: '1 room full wall paint with primer', badge: 'Best Value', inclusions: ['Wall preparation and filling', 'One coat alkali-resistant primer', 'Two coats premium emulsion', 'Masking and clean finish'] },
          { id: '1bhk-painting', name: '1 BHK Painting', price: 8999, time: '2-3 days', rating: 4.8, reviews: '14,500', desc: 'Full 1 BHK interior painting service', inclusions: ['All rooms wall prep, primer, 2-coat emulsion', 'Wood door and frame sanding + enamel', 'Masking of floor, furniture', 'Post-job clean up'] },
          { id: '2bhk-painting', name: '2 BHK Painting', price: 14999, time: '4-5 days', rating: 4.8, reviews: '11,800', desc: 'Complete 2 BHK home painting package', inclusions: ['All rooms 2-coat premium emulsion', 'All woodwork sanding and enamel', 'Ceiling whitewash coat', 'Final touch-up and inspection'] },
          { id: '3bhk-painting', name: '3 BHK Painting', price: 21999, time: '6-7 days', rating: 4.9, reviews: '8,400', desc: 'Complete 3 BHK with all rooms and wood', inclusions: ['All rooms + kitchen + bathrooms', '2-coat premium emulsion walls', 'Wood enamel doors and windows', 'Post-job clean up and inspection'] },
          { id: 'single-room-paint', name: 'Single Room Painting', price: 2999, time: '1 day', rating: 4.7, reviews: '22,700', desc: 'One room complete interior paint job', inclusions: ['Wall preparation and crack filling', 'Primer coat', '2 coats emulsion (customer choice)', 'Cleanup on completion'] },
        ]
      },
      {
        id: 'exterior-painting', name: 'Exterior Painting', slug: 'exterior-painting', emoji: '',
        services: [
          { id: 'exterior-wall-paint', name: 'Exterior Wall Painting', price: 24999, time: '7-10 days', rating: 4.8, reviews: '4,200', desc: 'Exterior weather coat painting', badge: 'Durable 7 years', inclusions: ['Pressure wash surface prep', 'Crack filling and putty', 'Alkali-resistant primer', 'Two coats apex or weathercoat'] },
          { id: 'gate-railing-paint', name: 'Gate / Railing Painting', price: 999, time: '1 day', rating: 4.6, reviews: '5,800', desc: 'Rust removal and enamel re-coat', inclusions: ['Rust removal by wire brush/grinding', 'Anti-rust primer coat', 'Two coats enamel top coat', 'Cleanup'] },
        ]
      },
      {
        id: 'texture-painting', name: 'Texture and Special Finishes', slug: 'texture-painting', emoji: '',
        services: [
          { id: 'texture-paint', name: 'Texture / Designer Paint', price: 3999, time: '1 day', rating: 4.7, reviews: '6,400', desc: 'Asian Paints Royale texture or stucco finish', badge: 'Trending', inclusions: ['Base coat application', 'Texture pattern design (per room)', 'Sealer coat on top', 'Final inspection'] },
          { id: 'wallpaper-install', name: 'Wallpaper Installation', price: 1499, time: '2-3 hrs', rating: 4.7, reviews: '4,800', desc: 'Non-woven or vinyl wallpaper fitting', inclusions: ['Wall measurement and cut', 'Adhesive paste application', 'Air bubble removal', 'Edge sealing and trim finish'] },
        ]
      },
    ]
  },

  // ─── 10. APPLIANCE REPAIR ─────────────────────────────────────────
  {
    id: 'appliance-repair', name: 'Appliance Repair', slug: 'appliance-repair', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'All brands repaired',
    subCategories: [
      {
        id: 'washing-machine', name: 'Washing Machine', slug: 'washing-machine', emoji: '',
        services: [
          { id: 'wm-not-spinning', name: 'WM Not Spinning Fix', price: 499, time: '60 min', rating: 4.7, reviews: '12,800', desc: 'Belt, motor or control board diagnosis', inclusions: ['Full diagnostic inspection', 'Belt or coupling repair', 'Motor brush or capacitor check', 'Test cycle run'] },
          { id: 'wm-water-leaking', name: 'WM Water Leakage Fix', price: 349, time: '45 min', rating: 4.7, reviews: '8,900', desc: 'Drum seal, door gasket or hose fix', inclusions: ['Leak source identification', 'Gasket or hose replacement', 'Pressure test', 'Full cycle test'] },
          { id: 'wm-service', name: 'Washing Machine Service', price: 299, time: '45 min', rating: 4.7, reviews: '18,400', desc: 'Full drum clean, filter, pump, tub check', inclusions: ['Drum and tub cleaning', 'Pump filter cleaning', 'Balancing and leveling', 'Fabric softener dispenser clean'] },
        ]
      },
      {
        id: 'refrigerator-repair', name: 'Refrigerator', slug: 'refrigerator-repair', emoji: '',
        services: [
          { id: 'fridge-not-cooling', name: 'Fridge Not Cooling Fix', price: 599, time: '90 min', rating: 4.7, reviews: '9,600', desc: 'Compressor, gas or thermostat diagnosis', inclusions: ['Compressor sound test', 'Gas pressure check', 'Thermostat calibration test', 'Defrost system check'] },
          { id: 'fridge-gas-refill', name: 'Fridge Gas Refilling', price: 999, time: '90 min', rating: 4.8, reviews: '5,400', desc: 'R134a refrigerant recharge with leak fix', inclusions: ['Gas leak detection', 'Leak seal (if accessible)', 'R134a gas recharge', 'Cooling performance test'] },
        ]
      },
      {
        id: 'microwave-tv', name: 'Microwave and TV Repair', slug: 'microwave-tv', emoji: '',
        services: [
          { id: 'microwave-repair', name: 'Microwave Repair', price: 399, time: '60 min', rating: 4.6, reviews: '6,800', desc: 'Magnetron, fuse or turntable motor fix', inclusions: ['Fault diagnosis and safety check', 'Fuse and capacitor test', 'Door interlock safety test', 'Heating performance test'] },
          { id: 'tv-repair', name: 'TV / LED TV Repair', price: 499, time: '60 min', rating: 4.6, reviews: '8,200', desc: 'Panel, backlight, HDMI or remote board fix', inclusions: ['Screen and board visual inspection', 'Backlight or panel fault identification', 'HDMI port and speaker check', 'Remote sensor test'] },
        ]
      },
    ]
  },

  // ─── 11. VEHICLE CARE ─────────────────────────────────────────────
  {
    id: 'vehicle-care', name: 'Vehicle Care', slug: 'vehicle-care', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Doorstep car care',
    subCategories: [
      {
        id: 'car-washing', name: 'Car Washing', slug: 'car-washing', emoji: '',
        services: [
          { id: 'car-exterior-wash', name: 'Car Exterior Wash', price: 199, time: '30 min', rating: 4.8, reviews: '9,500', desc: 'Foam wash, glass clean, tyre polish', inclusions: ['Foam pre-wash and rinse', 'Microfiber wipe dry', 'Glass streak-free clean', 'Tyre wall black dressing'] },
          { id: 'car-interior-clean', name: 'Car Interior Cleaning', price: 349, time: '60 min', rating: 4.7, reviews: '7,200', desc: 'Vacuuming seats, dashboard, boot clean', inclusions: ['Seat and floor mat vacuum', 'Dashboard wipe and conditioner', 'Door panel and console wipe', 'Boot / trunk clean out'] },
          { id: 'car-full-detail', name: 'Car Full Detailing', price: 799, time: '3 hrs', rating: 4.8, reviews: '4,800', desc: 'Full wash + interior + polish combo', badge: 'Best Value', inclusions: ['Full exterior foam wash and wax', 'Interior vacuum and wipe', 'Engine bay light clean', 'Tyre, glass and trim shine'] },
        ]
      },
      {
        id: 'two-wheeler', name: 'Two-Wheeler Care', slug: 'two-wheeler', emoji: '',
        services: [
          { id: 'bike-wash', name: 'Bike / Scooter Wash', price: 99, time: '20 min', rating: 4.7, reviews: '14,600', desc: 'Foam wash, rim clean, seat wipe', inclusions: ['Full body foam wash', 'Rim and spoke clean', 'Engine external wipe', 'Seat vinyl conditioner'] },
          { id: 'bike-service', name: 'Two-Wheeler Service', price: 299, time: '60 min', rating: 4.7, reviews: '8,200', desc: 'Chain lube, air pressure, basic tune', inclusions: ['Chain lubrication and tension check', 'Tyre pressure check and fill', 'Brake adjustment', 'Clutch and throttle check'] },
        ]
      },
    ]
  },

  // ─── 12. SALON, SKIN & HAIR CARE ──────────────────────────────────
  {
    id: 'salon-care', name: 'Salon & Grooming', slug: 'salon-care', emoji: '',
    color: '#EEF0FF', accent: '#0E1DC7', tagline: 'Salon at home, top brands',
    subCategories: [
      {
        id: 'skin-care-facials', name: 'Skin Care & Facials', slug: 'skin-care-facials', emoji: '', badge: 'Popular',
        services: [
          { id: 'o3-facial', name: 'O3+ Professional Glow Facial', price: 999, time: '60 min', rating: 4.9, reviews: '6,400', desc: 'Authentic O3+ whitening & de-tan facial with active serum mask', badge: 'Bestseller', inclusions: ['Double cleansing & exfoliation', 'O3+ active oxygen gel massage', 'Whitening peel-off mask', 'Sunscreen barrier finish'] },
          { id: 'cheryl-facial', name: "Cheryl's Cosmeceuticals Facial", price: 849, time: '50 min', rating: 4.8, reviews: '4,200', desc: "L'Oréal Cheryl's radiance & collagen firming treatment", inclusions: ['Derma cleanse & tone', 'Skin-brightening lymphatic massage', 'Hydra-boost collagen pack', 'Glow serum application'] },
          { id: 'vlcc-facial', name: 'VLCC Gold Radiance Cleanse', price: 699, time: '45 min', rating: 4.7, reviews: '5,800', desc: 'Ayurvedic gold dust & herbal botanical deep cleansing', inclusions: ['Gold scrub exfoliation', 'Nourishing botanical massage cream', 'Gold peel-off pack', 'Rose water hydration'] },
        ]
      },
      {
        id: 'waxing-depilatory', name: 'Waxing & Depilatory', slug: 'waxing-depilatory', emoji: '',
        services: [
          { id: 'rica-wax-full', name: 'Rica Italian Wax (Full Body)', price: 1199, time: '60 min', rating: 4.9, reviews: '8,900', desc: 'Colophony-free imported Italian Rica wax, painless & gentle', badge: 'Premium', inclusions: ['Full arms, full legs & underarms', 'Pre-wax soothing gel', 'Gentle post-wax coconut lotion', 'Disposable hygienic strips'] },
          { id: 'raaga-waxing', name: 'Raaga Professional Waxing', price: 649, time: '45 min', rating: 4.7, reviews: '7,100', desc: 'Aloe vera enriched painless hair removal', inclusions: ['Arms & legs waxing', 'Sanitized kit & single-use spatulas', 'Calming skin mist', 'Zero residue finish'] },
        ]
      },
      {
        id: 'hair-care-styling', name: 'Hair Care & Styling', slug: 'hair-care-styling', emoji: '',
        services: [
          { id: 'loreal-hair-spa', name: "L'Oréal Professionnel Hair Spa", price: 899, time: '60 min', rating: 4.8, reviews: '5,200', desc: 'Intense moisture repair, scalp massage & steam', badge: 'Top Rated', inclusions: ["L'Oréal Mythic or Serie Expert cream", 'Deep scalp acupressure massage', 'Hot towel steam infusion', 'Shine serum finish'] },
          { id: 'schwarzkopf-smooth', name: 'Schwarzkopf Hair Smoothing', price: 749, time: '45 min', rating: 4.7, reviews: '3,800', desc: 'Frizz-free treatment with keratin infusion', inclusions: ['Protein hair wash', 'Keratin deep conditioning mask', 'Blow-dry styling', 'Thermal shield protection'] },
        ]
      },
      {
        id: 'mens-grooming', name: "Men's Grooming", slug: 'mens-grooming', emoji: '',
        services: [
          { id: 'philips-grooming', name: 'Precision Cut & Philips Beard Styling', price: 349, time: '40 min', rating: 4.8, reviews: '9,400', desc: 'Philips high-precision trim, straight razor contour & styling', inclusions: ['Custom clipper haircut', 'Philips trimmer beard shaping', 'Hot towel razor edge lining', 'Cooling aftershave balm'] },
          { id: 'beardo-detan', name: 'Beardo Charcoal De-Tan & Cleanup', price: 499, time: '35 min', rating: 4.8, reviews: '4,600', desc: 'Activated charcoal deep pore cleanse & face de-tan', inclusions: ['Charcoal face wash & scrub', 'Blackhead vacuum extraction', 'De-tan clay pack', 'Oil-free moisturizer'] },
        ]
      },
    ]
  },
];

// ─── Flat helpers ──────────────────────────────────────────────────
export const ALL_SERVICES_FLAT = CATALOG.flatMap(cat =>
  cat.subCategories.flatMap(sub =>
    sub.services.map(svc => ({
      ...svc,
      categoryId: cat.id,
      categoryName: cat.name,
      categoryEmoji: cat.emoji,
      categoryColor: cat.color,
      categoryAccent: cat.accent,
      subCategoryId: sub.id,
      subCategoryName: sub.name,
    }))
  )
);

export const getServiceById = (id) => ALL_SERVICES_FLAT.find(s => s.id === id);
export const getCategoryById = (id) => CATALOG.find(c => c.id === id);

export const TOP_CATEGORIES = CATALOG.map(c => ({
  id: c.id, name: c.name, slug: c.slug, emoji: c.emoji,
  color: c.color, accent: c.accent, tagline: c.tagline,
  serviceCount: c.subCategories.reduce((n, sub) => n + sub.services.length, 0),
}));
