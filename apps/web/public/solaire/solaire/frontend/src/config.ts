// À personnaliser avec les informations de votre entreprise
export const SITE = {
  name: 'Votre Solaire',
  tagline: 'Panneaux, batteries et kits solaires à Douala',
  whatsapp: '237600000000', // format international, sans +
  phone: '+237 6 00 00 00 00',
  address: 'Douala, Cameroun',
  hours: 'Lundi au samedi, 8h30 – 18h00',
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
