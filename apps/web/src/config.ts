// À personnaliser avec les informations de Teeka
export const SITE = {
  name: 'Teeka',
  tagline: 'Panneaux, batteries et kits solaires',
  whatsapp: '237698836189', // numéro WhatsApp principal
  phone: '+237 652 69 31 22',
  address: 'Douala et Bafoussam, Cameroun',
  hours: 'Du lundi au samedi, 8h30 – 18h00',
  phoneSecondary: '+237 698 83 61 89',
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
