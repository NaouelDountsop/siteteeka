export type AdminProduct = {
  id: string;
  reference: string;
  name: string;
  category: string;
  brand: string;
  price: string;
  published: boolean;
  featured: boolean;
  images: number;
};

export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  products: number;
  active: boolean;
};

export type AdminBrand = {
  id: string;
  name: string;
  slug: string;
  website: string;
};

export type AdminAttribute = {
  id: string;
  name: string;
  slug: string;
  type: 'TEXTE' | 'NOMBRE' | 'BOOLEEN' | 'LISTE';
  unit: string;
};

export type AdminImage = {
  id: string;
  product: string;
  url: string;
  alt: string;
  primary: boolean;
};

export type AdminInquiry = {
  id: string;
  customer: string;
  phone: string;
  product: string;
  date: string;
  status: 'NOUVEAU' | 'EN COURS' | 'RÉPONDU' | 'CLOS';
};

export const adminProducts: AdminProduct[] = [
  { id: '1', reference: 'SOL-580-01', name: 'Panneau monocristallin 580 W', category: 'Panneaux solaires', brand: 'SunPower', price: '185 000', published: true, featured: true, images: 3 },
  { id: '2', reference: 'BAT-512-02', name: 'Batterie lithium 5,12 kWh', category: 'Batteries lithium', brand: 'Pylontech', price: '720 000', published: true, featured: true, images: 2 },
  { id: '3', reference: 'OND-4K-03', name: 'Onduleur hybride 4 KVA', category: 'Onduleurs hybrides', brand: 'Growatt', price: '540 000', published: true, featured: false, images: 4 },
  { id: '4', reference: 'PAR-DC-04', name: 'Parafoudre DC', category: 'Protections', brand: 'Schneider', price: '28 000', published: true, featured: false, images: 1 },
  { id: '5', reference: 'CAB-6M-05', name: 'Câble solaire 6 mm²', category: 'Câbles', brand: 'Nexans', price: '9 500', published: false, featured: false, images: 0 },
];

export const adminCategories: AdminCategory[] = [
  { id: '1', name: 'Panneaux solaires', slug: 'panneaux-solaires', products: 12, active: true },
  { id: '2', name: 'Batteries lithium', slug: 'batteries-lithium', products: 8, active: true },
  { id: '3', name: 'Onduleurs hybrides', slug: 'onduleurs-hybrides', products: 6, active: true },
  { id: '4', name: 'Protections', slug: 'protections', products: 5, active: true },
  { id: '5', name: 'Câbles', slug: 'cables', products: 9, active: false },
  { id: '6', name: 'Fixation et structures', slug: 'fixation-et-structures', products: 7, active: true },
];

export const adminBrands: AdminBrand[] = [
  { id: '1', name: 'SunPower', slug: 'sunpower', website: 'sunpower.com' },
  { id: '2', name: 'Pylontech', slug: 'pylontech', website: 'pylontech.com' },
  { id: '3', name: 'Growatt', slug: 'growatt', website: 'growatt.com' },
  { id: '4', name: 'Schneider', slug: 'schneider', website: 'schneider.com' },
];

export const adminAttributes: AdminAttribute[] = [
  { id: '1', name: 'Puissance', slug: 'puissance', type: 'NOMBRE', unit: 'W' },
  { id: '2', name: 'Tension', slug: 'tension', type: 'NOMBRE', unit: 'V' },
  { id: '3', name: 'Capacité', slug: 'capacite', type: 'NOMBRE', unit: 'kWh' },
  { id: '4', name: 'Garantie', slug: 'garantie', type: 'NOMBRE', unit: 'ans' },
  { id: '5', name: 'Compatible hors réseau', slug: 'hors-reseau', type: 'BOOLEEN', unit: '' },
];

export const adminImages: AdminImage[] = [
  { id: '1', product: 'Panneau monocristallin 580 W', url: '/panneau-580/principale.jpeg', alt: 'Panneau solaire 580 W', primary: true },
  { id: '2', product: 'Batterie lithium 5,12 kWh', url: '/batterie-512/principale.jpeg', alt: 'Batterie lithium 5,12 kWh', primary: true },
  { id: '3', product: 'Onduleur hybride 4 KVA', url: '/onduleur-4k/fiche.jpeg', alt: 'Onduleur hybride 4 KVA', primary: true },
];

export const adminInquiries: AdminInquiry[] = [
  { id: '1', customer: 'Jean Mbarga', phone: '06 12 34 56 78', product: 'Kit solaire 4 KVA', date: '14/12/2026', status: 'NOUVEAU' },
  { id: '2', customer: 'Marie Essomba', phone: '07 45 67 89 10', product: 'Batterie lithium 5,12 kWh', date: '13/12/2026', status: 'EN COURS' },
  { id: '3', customer: 'Paul Nkoulou', phone: '06 98 76 54 32', product: 'Panneau monocristallin 580 W', date: '12/12/2026', status: 'RÉPONDU' },
  { id: '4', customer: 'Aline Fotso', phone: '06 11 22 33 44', product: 'Onduleur hybride 4 KVA', date: '11/12/2026', status: 'CLOS' },
];
