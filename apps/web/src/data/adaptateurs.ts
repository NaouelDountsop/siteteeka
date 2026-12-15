export type Adaptateur = {
  id: string;
  name: string;
  image: string;
  description: string;
  family: string;
};

export const adaptateurs: Adaptateur[] = [
  {
    id: 'hdmi-usb-extender-60m',
    name: 'Adaptateur HDMI/USB extender 60 m',
    image: '/Adaptateur/Adapatateur HDMIUSB  Extencter.  60m.jpeg',
    description:
      'Prolonge un signal HDMI et USB jusqu’à 60 m. Idéal pour relier un écran à un lecteur ou un ordinateur éloigné.',
    family: 'Adaptateurs',
  },
  {
    id: 'av-vers-hdmi',
    name: 'Adaptateur AV vers HDMI',
    image: '/Adaptateur/ADAPTATEUR   AVHDMI.jpeg',
    description:
      'Convertit un signal AV (RCA) vers HDMI pour brancher un appareil ancien sur un écran ou un téléviseur moderne.',
    family: 'Adaptateurs',
  },
  {
    id: 'bnc-vers-rj45',
    name: 'Adaptateur BNC vers RJ45',
    image: '/Adaptateur/ADAPTATEUR   BNCRJ45.jpeg',
    description:
      'Permet de relier une caméra BNC à un réseau RJ45. Utile pour les installations de vidéosurveillance.',
    family: 'Adaptateurs',
  },
  {
    id: 'displayport-vers-hdmi',
    name: 'Adaptateur DisplayPort vers HDMI',
    image: '/Adaptateur/ADAPTATEUR DISPLAYHDMI.jpeg',
    description:
      'Connecte une sortie DisplayPort à un écran ou un vidéoprojecteur HDMI.',
    family: 'Adaptateurs',
  },
  {
    id: 'ethernet',
    name: 'Adaptateur éthernet',
    image: '/Adaptateur/Adaptateur éthernet.jpeg',
    description:
      'Adaptateur réseau pour connecter un appareil à une prise Ethernet filaire.',
    family: 'Adaptateurs',
  },
  {
    id: 'hdmi-vers-av',
    name: 'Adaptateur HDMI vers AV',
    image: '/Adaptateur/Adaptateur HDMI AV.jpeg',
    description:
      'Convertit un signal HDMI vers AV (RCA) pour les téléviseurs et écrans plus anciens.',
    family: 'Adaptateurs',
  },
  {
    id: 'hdmi-extender-30m',
    name: 'Adaptateur HDMI extender 30 m',
    image: '/Adaptateur/Adaptateur HDMI extender 30m.jpeg',
    description:
      'Prolonge un signal HDMI jusqu’à 30 m sans perte notable de qualité.',
    family: 'Adaptateurs',
  },
  {
    id: 'hdmi-extender-sans-fil-200m',
    name: 'Adaptateur HDMI extender sans fil 200 m',
    image: '/Adaptateur/Adaptateur HDMI extender sans fil  200m.jpeg',
    description:
      'Transmet un signal HDMI sans fil jusqu’à 200 m, sans câble entre la source et l’écran.',
    family: 'Adaptateurs',
  },
  {
    id: 'hdmi-extender-sans-fil-150m',
    name: 'Adaptateur HDMI extender sans fil 150 m',
    image: '/Adaptateur/Adaptateur HDMI extender sans fil 150m.jpeg',
    description:
      'Transmet un signal HDMI sans fil jusqu’à 150 m, sans câble entre la source et l’écran.',
    family: 'Adaptateurs',
  },
  {
    id: 'hdmi-usb-extender-120m',
    name: 'Adaptateur HDMI/USB extender 120 m',
    image: '/Adaptateur/Adaptateur HDMI USB extender  120m.jpeg',
    description:
      'Prolonge les signaux HDMI et USB jusqu’à 120 m via câble réseau.',
    family: 'Adaptateurs',
  },
  {
    id: 'hdmi-vers-vga',
    name: 'Adaptateur HDMI vers VGA',
    image: '/Adaptateur/Adaptateur HDMI VGA.jpeg',
    description:
      'Convertit un signal HDMI vers VGA pour les écrans et vidéoprojecteurs VGA.',
    family: 'Adaptateurs',
  },
  {
    id: 'usb-extender-60m',
    name: 'Adaptateur USB extender 60 m',
    image: '/Adaptateur/Adaptateur USB extender 60m.jpeg',
    description:
      'Prolonge un périphérique USB jusqu’à 60 m via câble réseau.',
    family: 'Adaptateurs',
  },
  {
    id: 'vga-vers-hdmi',
    name: 'Adaptateur VGA vers HDMI',
    image: '/Adaptateur/Adaptateur VGA HDMI.jpeg',
    description:
      'Convertit un signal VGA vers HDMI pour afficher un ordinateur sur un écran moderne.',
    family: 'Adaptateurs',
  },
];

export const adapterFamilies = [
  'Tous les produits',
  'Panneaux solaires',
  'Batteries au lithium',
  'Batteries à gel',
  'Onduleurs hybrides',
  'Systèmes de stockage tout-en-un',
  'Accessoires de protection',
  'Câbles',
  'Montage et structures',
  'Pompage solaire et éclairage',
  'Adaptateurs',
] as const;
