export type Kit = { id: string; name: string; power: string; panels: string; battery: string; inverter: string; supplies: string[] };
export type Product = { id: string; name: string; category: string; description: string };

export const kits: Kit[] = [
  { id: 'kit-2kva', name: 'Kit solaire 2 KVA', power: '2 KVA', panels: '2 panneaux de 580 W', battery: '2 batteries lithium 2,56 kWh', inverter: 'Onduleur 2 KVA', supplies: ['Éclairage intérieur et extérieur', 'Téléviseur et décodeur', 'Ventilateurs et petits équipements informatique', 'Réfrigérateur économique'] },
  { id: 'kit-4kva-1', name: 'Kit solaire 4 KVA, 1 batterie', power: '4 KVA', panels: '6 panneaux de 580 W', battery: '1 batterie lithium 5,12 kWh', inverter: 'Onduleur 4 KVA', supplies: ['Éclairage de toute une résidence', 'Téléviseurs, ordinateur et décodeurs', 'Ventilateurs, pompe légère et petit électroménager', 'Congélateur ou réfrigérateur'] },
  { id: 'kit-4kva-2', name: 'Kit solaire 4 KVA, 2 batteries', power: '4 KVA', panels: '6 panneaux de 580 W', battery: '2 batteries lithium 5,12 kWh', inverter: 'Onduleur 4 KVA', supplies: ['Éclairage de toute une résidence', 'Climatiseur faible puissance', 'Congélateur, réfrigérateur et pompe', 'Téléviseurs, ordinateurs et équipements bureautiques'] },
];

export const categories = [
  'Panneaux solaires', 'Batteries lithium', 'Onduleurs hybrides',
  'Protections', 'Câbles', 'Fixation et structures',
];

export const products: Product[] = [
  { id: 'p1', name: 'Panneau monocristallin 580 W', category: 'Panneaux solaires', description: 'Haut rendement, adapté aux toitures en tôle et en dalle.' },
  { id: 'p2', name: 'Batterie lithium 5,12 kWh', category: 'Batteries lithium', description: 'Longue durée de vie, garantie 5 ans.' },
  { id: 'p3', name: 'Onduleur hybride 4 KVA', category: 'Onduleurs hybrides', description: 'Gère panneaux, batteries et réseau.' },
  { id: 'p4', name: 'Parafoudre DC', category: 'Protections', description: 'Protège l’installation contre les surtensions.' },
  { id: 'p5', name: 'Câble solaire 6 mm²', category: 'Câbles', description: 'Résistant aux UV et à la chaleur.' },
  { id: 'p6', name: 'Rails et crochets de toiture', category: 'Fixation et structures', description: 'Fixation pour toiture en tôle.' },
];
