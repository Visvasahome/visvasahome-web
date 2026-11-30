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
  'hourly-30min': '/media/services/catalog/hourly-bookings.png',
  'hourly-1hr': '/media/services/catalog/hourly-bookings.png',
  'hourly-2hr': '/media/services/catalog/hourly-bookings.png',
  'packing-unpacking': '/media/services/catalog/packing-unpacking.png',
  'house-organization': '/media/services/catalog/packing-unpacking.png',
  'wardrobe-cleaning': '/media/services/catalog/wardrobe-cleaning.png',
  'ironing-folding': '/media/services/catalog/ironing-folding.png',
  'laundry': '/media/services/catalog/laundry.png',
  'laundry-ironing-combo': '/media/services/catalog/ironing-folding.png',
  'plant-care': '/media/services/catalog/plant-care.png',
  'garden-cleaning': '/media/services/catalog/plant-care.png',

  // Cleaning
  'sweeping-mopping': '/media/services/catalog/sweeping-mopping.png',
  'dusting-wiping': '/media/services/catalog/dusting-wiping.png',
  'bathroom-basic': '/media/services/catalog/bathroom-cleaning.png',
  'bathroom-deep': '/media/services/catalog/bathroom-cleaning.png',
  'toilet-deep': '/media/services/catalog/bathroom-cleaning.png',
  'pre-party-clean': '/media/services/catalog/pre-party-clean.png',
  'after-party-clean': '/media/services/catalog/after-party-clean.png',
  'window-cleaning': '/media/services/catalog/window-cleaning.png',
  'balcony-cleaning': '/media/services/catalog/balcony-cleaning.png',
  'fan-cleaning': '/media/services/catalog/fan-cleaning.png',
  '1bhk-deep-clean': '/media/services/catalog/sweeping-mopping.png',
  '2bhk-deep-clean': '/media/services/catalog/sweeping-mopping.png',
  '3bhk-deep-clean': '/media/services/catalog/sweeping-mopping.png',
  'sofa-cleaning': '/media/services/catalog/dusting-wiping.png',
  'carpet-cleaning': '/media/services/catalog/sweeping-mopping.png',
  'mattress-cleaning': '/media/services/catalog/dusting-wiping.png',

  // Kitchen
  'utensils': '/media/services/catalog/utensils.png',
  'kitchen-prep': '/media/services/catalog/kitchen-prep.png',
  'kitchen-surface-clean': '/media/services/catalog/kitchen-cleaning.png',
  'fridge-cleaning': '/media/services/catalog/fridge-cleaning.png',
  'kitchen-cabinet-cleaning': '/media/services/catalog/kitchen-cabinet-cleaning.png',
  'chimney-cleaning': '/media/services/catalog/kitchen-cabinet-cleaning.png',
  'microwave-cleaning': '/media/services/catalog/kitchen-cleaning.png',

  // AC Services
  'ac-basic-service': '/media/services/catalog/ac-service.jpg',
  'ac-deep-service': '/media/services/catalog/ac-service.jpg',
  'ac-gas-refill': '/media/services/catalog/ac-service.jpg',
  'ac-installation': '/media/services/catalog/ac-service.jpg',
  'ac-uninstallation': '/media/services/catalog/ac-service.jpg',
  'ac-not-cooling': '/media/services/catalog/ac-service.jpg',
  'ac-water-leaking': '/media/services/catalog/ac-service.jpg',
  'ac-pcb-repair': '/media/services/catalog/ac-service.jpg',

  // Plumbing
  'tap-washer-repair': '/media/services/catalog/plumbing.jpg',
  'pipe-leak-repair': '/media/services/catalog/plumbing.jpg',
  'toilet-flush-repair': '/media/services/catalog/plumbing.jpg',
  'drainage-blockage': '/media/services/catalog/plumbing.jpg',
  'tap-installation': '/media/services/catalog/plumbing.jpg',
  'geyser-installation': '/media/services/catalog/plumbing.jpg',
  'wash-basin-install': '/media/services/catalog/plumbing.jpg',
  'shower-install': '/media/services/catalog/plumbing.jpg',
  'water-tank-cleaning': '/media/services/catalog/plumbing.jpg',
  'motor-pump-repair': '/media/services/catalog/plumbing.jpg',

  // Electrician
  'switch-socket-repair': '/media/services/catalog/electrician.jpg',
  'mcb-fuse-repair': '/media/services/catalog/electrician.jpg',
  'short-circuit-fix': '/media/services/catalog/electrician.jpg',
  'light-fitting-install': '/media/services/catalog/electrician.jpg',
  'ceiling-fan-install': '/media/services/catalog/fan-cleaning.png',
  'chandelier-install': '/media/services/catalog/electrician.jpg',
  'exhaust-fan-install': '/media/services/catalog/fan-cleaning.png',
  'geyser-wiring': '/media/services/catalog/electrician.jpg',
  'ac-wiring': '/media/services/catalog/electrician.jpg',
  'inverter-battery-install': '/media/services/catalog/electrician.jpg',

  // Pest Control
  'cockroach-gel': '/media/services/catalog/pest-control.jpg',
  'cockroach-spray': '/media/services/catalog/pest-control.jpg',
  'ant-control': '/media/services/catalog/pest-control.jpg',
  'mosquito-fogging': '/media/services/catalog/pest-control.jpg',
  'bed-bug-treatment': '/media/services/catalog/pest-control.jpg',
  'rodent-control': '/media/services/catalog/pest-control.jpg',
  'termite-treatment': '/media/services/catalog/pest-control.jpg',
  'pre-construction-termite': '/media/services/catalog/pest-control.jpg',

  // Carpentry
  'door-repair': '/media/services/catalog/wardrobe-cleaning.png',
  'drawer-repair': '/media/services/catalog/wardrobe-cleaning.png',
  'chair-table-repair': '/media/services/catalog/packing-unpacking.png',
  'bed-frame-repair': '/media/services/catalog/packing-unpacking.png',
  'tv-wall-mount': '/media/services/catalog/electrician.jpg',
  'curtain-rod-install': '/media/services/catalog/window-cleaning.png',
  'shelf-install': '/media/services/catalog/wardrobe-cleaning.png',
  'wardrobe-assembly': '/media/services/catalog/wardrobe-cleaning.png',

  // Painting
  '1rk-painting': '/media/services/catalog/painting.jpg',
  '1bhk-painting': '/media/services/catalog/painting.jpg',
  '2bhk-painting': '/media/services/catalog/painting.jpg',
  '3bhk-painting': '/media/services/catalog/painting.jpg',
  'single-room-paint': '/media/services/catalog/painting.jpg',
  'exterior-wall-paint': '/media/services/catalog/painting.jpg',
  'gate-railing-paint': '/media/services/catalog/painting.jpg',
  'texture-paint': '/media/services/catalog/painting.jpg',
  'wallpaper-install': '/media/services/catalog/painting.jpg',

  // Appliance Repair
  'wm-not-spinning': '/media/services/catalog/laundry.png',
  'wm-water-leaking': '/media/services/catalog/laundry.png',
  'wm-service': '/media/services/catalog/laundry.png',
  'fridge-not-cooling': '/media/services/catalog/fridge-cleaning.png',
  'fridge-gas-refill': '/media/services/catalog/fridge-cleaning.png',
  'microwave-repair': '/media/services/catalog/kitchen-cleaning.png',
  'tv-repair': '/media/services/catalog/electrician.jpg',

  // Salon & Grooming
  'o3-facial': '/media/services/catalog/salon.jpg',
  'cheryl-facial': '/media/services/catalog/salon.jpg',
  'vlcc-facial': '/media/services/catalog/salon.jpg',
  'rica-wax-full': '/media/services/catalog/salon.jpg',
  'raaga-waxing': '/media/services/catalog/salon.jpg',
  'loreal-hair-spa': '/media/services/catalog/salon.jpg',
  'schwarzkopf-smooth': '/media/services/catalog/salon.jpg',
  'philips-grooming': '/media/services/catalog/salon.jpg',
  'beardo-detan': '/media/services/catalog/salon.jpg',

  // Vehicle Care
  'car-exterior-wash': '/media/services/catalog/car-cleaning.png',
  'car-interior-clean': '/media/services/catalog/car-cleaning.png',
  'car-full-detail': '/media/services/catalog/car-cleaning.png',
  'bike-wash': '/media/services/catalog/car-cleaning.png',
  'bike-service': '/media/services/catalog/car-cleaning.png',
};

export const CATEGORY_FALLBACK = {
  'cleaning': '/media/services/catalog/sweeping-mopping.png',
  'kitchen': '/media/services/catalog/kitchen-cleaning.png',
  'housework': '/media/services/catalog/hourly-bookings.png',
  'ac-services': '/media/services/catalog/ac-service.jpg',
  'electrician': '/media/services/catalog/electrician.jpg',
  'plumbing': '/media/services/catalog/plumbing.jpg',
  'pest-control': '/media/services/catalog/pest-control.jpg',
  'painting': '/media/services/catalog/painting.jpg',
  'salon-care': '/media/services/catalog/salon.jpg',
  'vehicle-care': '/media/services/catalog/car-cleaning.png',
  'carpentry': '/media/services/catalog/wardrobe-cleaning.png',
  'appliance-repair': '/media/services/catalog/fridge-cleaning.png',
};

export function getServiceImage(service) {
  if (!service) return '/media/services/catalog/hourly-bookings.png';
  if (service.img) return service.img;
  const resolvedId = SERVICE_SLUG_ALIASES[service.id] || service.id;
  if (SERVICE_IMAGE_MAP[resolvedId]) return SERVICE_IMAGE_MAP[resolvedId];
  if (CATEGORY_FALLBACK[service.categoryId]) return CATEGORY_FALLBACK[service.categoryId];

  const catName = (service.categoryName || '').toLowerCase();
  if (catName.includes('clean')) return '/media/services/catalog/sweeping-mopping.png';
  if (catName.includes('kitchen')) return '/media/services/catalog/kitchen-cleaning.png';
  if (catName.includes('ac')) return '/media/services/catalog/ac-service.jpg';
  if (catName.includes('plumb')) return '/media/services/catalog/plumbing.jpg';
  if (catName.includes('electr')) return '/media/services/catalog/electrician.jpg';
  if (catName.includes('pest')) return '/media/services/catalog/pest-control.jpg';
  if (catName.includes('paint')) return '/media/services/catalog/painting.jpg';
  if (catName.includes('salon')) return '/media/services/catalog/salon.jpg';
  if (catName.includes('vehicle') || catName.includes('car')) return '/media/services/catalog/car-cleaning.png';
  if (catName.includes('appliance')) return '/media/services/catalog/fridge-cleaning.png';
  if (catName.includes('carpen')) return '/media/services/catalog/wardrobe-cleaning.png';

  return '/media/services/catalog/hourly-bookings.png';
}
