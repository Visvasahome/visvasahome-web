/**
 * Shared service asset mapping and slug alias resolution across Services grid,
 * ServiceDetail, Header, and Footer.
 */

export const SERVICE_SLUG_ALIASES = {
  'bathroom-surface-cleaning': 'bathroom-basic',
  'bathroom-cleaning': 'bathroom-basic',
  'bathroom-deep-clean': 'bathroom-deep',
  'toilet-cleaning': 'toilet-deep',
  'hourly-30-minutes-1-hour-90-minutes': 'hourly-1hr',
  'hourly-bookings': 'hourly-1hr',
  'fridge-surface-cleaning': 'fridge-cleaning',
  'dusting': 'dusting-wiping',
  'window': 'window-cleaning',
  'balcony': 'balcony-cleaning',
  'car-surface-cleaning': 'car-exterior-wash',
  'complete-wardrobe-cleaning': 'wardrobe-cleaning',
  'pre-party-express-clean': 'pre-party-clean',
  'after-party-express-clean': 'after-party-clean',
  'kitchen-cleaning': 'kitchen-surface-clean',
  'kitchen-surface-cleaning': 'kitchen-surface-clean',
  'fan': 'fan-cleaning',
  'packing-unpacking': 'packing-unpacking',
  'plant-care': 'plant-care',
  'utensils': 'utensils',
  'ironing-folding': 'ironing-folding',
  'laundry': 'laundry',
};

export const SERVICE_IMAGE_MAP = {
  // Housework & Hourly
  'hourly-30min': '/services/catalog/hourly-bookings.png',
  'hourly-1hr': '/services/catalog/hourly-bookings.png',
  'hourly-2hr': '/services/catalog/hourly-bookings.png',
  'packing-unpacking': '/services/catalog/packing-unpacking.png',
  'house-organization': '/services/catalog/packing-unpacking.png',
  'wardrobe-cleaning': '/services/catalog/wardrobe-cleaning.png',
  'ironing-folding': '/services/catalog/ironing-folding.png',
  'laundry': '/services/catalog/laundry.png',
  'laundry-ironing-combo': '/services/catalog/ironing-folding.png',
  'plant-care': '/services/catalog/plant-care.png',
  'garden-cleaning': '/services/catalog/plant-care.png',

  // Cleaning
  'sweeping-mopping': '/services/catalog/sweeping-mopping.png',
  'dusting-wiping': '/services/catalog/dusting-wiping.png',
  'bathroom-basic': '/services/catalog/bathroom-cleaning.png',
  'bathroom-deep': '/services/catalog/bathroom-cleaning.png',
  'toilet-deep': '/services/catalog/bathroom-cleaning.png',
  'pre-party-clean': '/services/catalog/pre-party-clean.png',
  'after-party-clean': '/services/catalog/after-party-clean.png',
  'window-cleaning': '/services/catalog/window-cleaning.png',
  'balcony-cleaning': '/services/catalog/balcony-cleaning.png',
  'fan-cleaning': '/services/catalog/fan-cleaning.png',
  '1bhk-deep-clean': '/services/catalog/sweeping-mopping.png',
  '2bhk-deep-clean': '/services/catalog/sweeping-mopping.png',
  '3bhk-deep-clean': '/services/catalog/sweeping-mopping.png',
  'sofa-cleaning': '/services/catalog/dusting-wiping.png',
  'carpet-cleaning': '/services/catalog/sweeping-mopping.png',
  'mattress-cleaning': '/services/catalog/dusting-wiping.png',

  // Kitchen
  'utensils': '/services/catalog/utensils.png',
  'kitchen-prep': '/services/catalog/kitchen-prep.png',
  'kitchen-surface-clean': '/services/catalog/kitchen-cleaning.png',
  'fridge-cleaning': '/services/catalog/fridge-cleaning.png',
  'kitchen-cabinet-cleaning': '/services/catalog/kitchen-cabinet-cleaning.png',
  'chimney-cleaning': '/services/catalog/kitchen-cabinet-cleaning.png',
  'microwave-cleaning': '/services/catalog/kitchen-cleaning.png',

  // AC Services
  'ac-basic-service': '/services/catalog/ac-service.jpg',
  'ac-deep-service': '/services/catalog/ac-service.jpg',
  'ac-gas-refill': '/services/catalog/ac-service.jpg',
  'ac-installation': '/services/catalog/ac-service.jpg',
  'ac-uninstallation': '/services/catalog/ac-service.jpg',
  'ac-not-cooling': '/services/catalog/ac-service.jpg',
  'ac-water-leaking': '/services/catalog/ac-service.jpg',
  'ac-pcb-repair': '/services/catalog/ac-service.jpg',

  // Plumbing
  'tap-washer-repair': '/services/catalog/plumbing.jpg',
  'pipe-leak-repair': '/services/catalog/plumbing.jpg',
  'toilet-flush-repair': '/services/catalog/plumbing.jpg',
  'drainage-blockage': '/services/catalog/plumbing.jpg',
  'tap-installation': '/services/catalog/plumbing.jpg',
  'geyser-installation': '/services/catalog/plumbing.jpg',
  'wash-basin-install': '/services/catalog/plumbing.jpg',
  'shower-install': '/services/catalog/plumbing.jpg',
  'water-tank-cleaning': '/services/catalog/plumbing.jpg',
  'motor-pump-repair': '/services/catalog/plumbing.jpg',

  // Electrician
  'switch-socket-repair': '/services/catalog/electrician.jpg',
  'mcb-fuse-repair': '/services/catalog/electrician.jpg',
  'short-circuit-fix': '/services/catalog/electrician.jpg',
  'light-fitting-install': '/services/catalog/electrician.jpg',
  'ceiling-fan-install': '/services/catalog/fan-cleaning.png',
  'chandelier-install': '/services/catalog/electrician.jpg',
  'exhaust-fan-install': '/services/catalog/fan-cleaning.png',
  'geyser-wiring': '/services/catalog/electrician.jpg',
  'ac-wiring': '/services/catalog/electrician.jpg',
  'inverter-battery-install': '/services/catalog/electrician.jpg',

  // Pest Control
  'cockroach-gel': '/services/catalog/pest-control.jpg',
  'cockroach-spray': '/services/catalog/pest-control.jpg',
  'ant-control': '/services/catalog/pest-control.jpg',
  'mosquito-fogging': '/services/catalog/pest-control.jpg',
  'bed-bug-treatment': '/services/catalog/pest-control.jpg',
  'rodent-control': '/services/catalog/pest-control.jpg',
  'termite-treatment': '/services/catalog/pest-control.jpg',
  'pre-construction-termite': '/services/catalog/pest-control.jpg',

  // Carpentry
  'door-repair': '/services/catalog/wardrobe-cleaning.png',
  'drawer-repair': '/services/catalog/wardrobe-cleaning.png',
  'chair-table-repair': '/services/catalog/packing-unpacking.png',
  'bed-frame-repair': '/services/catalog/packing-unpacking.png',
  'tv-wall-mount': '/services/catalog/electrician.jpg',
  'curtain-rod-install': '/services/catalog/window-cleaning.png',
  'shelf-install': '/services/catalog/wardrobe-cleaning.png',
  'wardrobe-assembly': '/services/catalog/wardrobe-cleaning.png',

  // Painting
  '1rk-painting': '/services/catalog/painting.jpg',
  '1bhk-painting': '/services/catalog/painting.jpg',
  '2bhk-painting': '/services/catalog/painting.jpg',
  '3bhk-painting': '/services/catalog/painting.jpg',
  'single-room-paint': '/services/catalog/painting.jpg',
  'exterior-wall-paint': '/services/catalog/painting.jpg',
  'gate-railing-paint': '/services/catalog/painting.jpg',
  'texture-paint': '/services/catalog/painting.jpg',
  'wallpaper-install': '/services/catalog/painting.jpg',

  // Appliance Repair
  'wm-not-spinning': '/services/catalog/laundry.png',
  'wm-water-leaking': '/services/catalog/laundry.png',
  'wm-service': '/services/catalog/laundry.png',
  'fridge-not-cooling': '/services/catalog/fridge-cleaning.png',
  'fridge-gas-refill': '/services/catalog/fridge-cleaning.png',
  'microwave-repair': '/services/catalog/kitchen-cleaning.png',
  'tv-repair': '/services/catalog/electrician.jpg',

  // Salon & Grooming
  'o3-facial': '/services/catalog/salon.jpg',
  'cheryl-facial': '/services/catalog/salon.jpg',
  'vlcc-facial': '/services/catalog/salon.jpg',
  'rica-wax-full': '/services/catalog/salon.jpg',
  'raaga-waxing': '/services/catalog/salon.jpg',
  'loreal-hair-spa': '/services/catalog/salon.jpg',
  'schwarzkopf-smooth': '/services/catalog/salon.jpg',
  'philips-grooming': '/services/catalog/salon.jpg',
  'beardo-detan': '/services/catalog/salon.jpg',

  // Vehicle Care
  'car-exterior-wash': '/services/catalog/car-cleaning.png',
  'car-interior-clean': '/services/catalog/car-cleaning.png',
  'car-full-detail': '/services/catalog/car-cleaning.png',
  'bike-wash': '/services/catalog/car-cleaning.png',
  'bike-service': '/services/catalog/car-cleaning.png',
};

export const CATEGORY_FALLBACK = {
  'cleaning': '/services/catalog/sweeping-mopping.png',
  'kitchen': '/services/catalog/kitchen-cleaning.png',
  'housework': '/services/catalog/hourly-bookings.png',
  'ac-services': '/services/catalog/ac-service.jpg',
  'electrician': '/services/catalog/electrician.jpg',
  'plumbing': '/services/catalog/plumbing.jpg',
  'pest-control': '/services/catalog/pest-control.jpg',
  'painting': '/services/catalog/painting.jpg',
  'salon-care': '/services/catalog/salon.jpg',
  'vehicle-care': '/services/catalog/car-cleaning.png',
  'carpentry': '/services/catalog/wardrobe-cleaning.png',
  'appliance-repair': '/services/catalog/fridge-cleaning.png',
};

export function getServiceImage(service) {
  if (!service) return '/services/catalog/hourly-bookings.png';
  if (service.img) return service.img;
  const resolvedId = SERVICE_SLUG_ALIASES[service.id] || service.id;
  if (SERVICE_IMAGE_MAP[resolvedId]) return SERVICE_IMAGE_MAP[resolvedId];
  if (CATEGORY_FALLBACK[service.categoryId]) return CATEGORY_FALLBACK[service.categoryId];

  const catName = (service.categoryName || '').toLowerCase();
  if (catName.includes('clean')) return '/services/catalog/sweeping-mopping.png';
  if (catName.includes('kitchen')) return '/services/catalog/kitchen-cleaning.png';
  if (catName.includes('ac')) return '/services/catalog/ac-service.jpg';
  if (catName.includes('plumb')) return '/services/catalog/plumbing.jpg';
  if (catName.includes('electr')) return '/services/catalog/electrician.jpg';
  if (catName.includes('pest')) return '/services/catalog/pest-control.jpg';
  if (catName.includes('paint')) return '/services/catalog/painting.jpg';
  if (catName.includes('salon')) return '/services/catalog/salon.jpg';
  if (catName.includes('vehicle') || catName.includes('car')) return '/services/catalog/car-cleaning.png';
  if (catName.includes('appliance')) return '/services/catalog/fridge-cleaning.png';
  if (catName.includes('carpen')) return '/services/catalog/wardrobe-cleaning.png';

  return '/services/catalog/hourly-bookings.png';
}
