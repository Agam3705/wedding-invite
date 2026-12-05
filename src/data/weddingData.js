export const WEDDING_INFO = {
  bride: 'Sweety Singh',
  groom: 'Rattan Singh',
  monogram: 'S & R',
  dateDisplay: 'Sunday, 31 January 2027',
  shortDate: '31.01.2027',
  targetIso: '2027-01-31T16:00:00+05:30',
  city: 'Ranchi, Jharkhand',
  hosts: {
    parents: 'Shri Indrasan Singh & Smt. Parvati Singh',
    family: 'The Singh Family',
    note: 'Your presence is our greatest blessing and truly means the world to us.',
  },
  domain: 'https://sweetysinghweddinginvite.vercel.app',
};

export const CEREMONIES = [
  {
    id: 'mehendi-haldi',
    tabLabel: 'Mehendi & Haldi',
    title: 'Mehendi & Haldi Carnival',
    subtitle: 'Sunlit Courtyard & Marigold Bazaar',
    date: 'Friday, 29 January 2027',
    time: '11:00 AM Onwards',
    venue: 'Champa Lawn, Radisson Blu Hotel, Main Road, Ranchi, Jharkhand',
    mapsUrl: 'https://maps.google.com/?q=Radisson+Blu+Hotel+Ranchi+Jharkhand',
    calendarStart: '20270129T110000',
    calendarEnd: '20270129T163000',
    theme: {
      bgFrom: '#FFF5E1',
      bgTo: '#FCE2AE',
      accent: '#E87A1E',
      secondary: '#1E4D3B',
      text: '#2E1B07',
      border: '#D98A2B',
      badge: 'Saffron & Emerald',
    },
    dressCode: 'Festive Marigold Yellow, Lime & Pichwai Emerald Silhouettes',
    palette: [
      { name: 'Marigold', hex: '#E87A1E' },
      { name: 'Turmeric', hex: '#F3B72B' },
      { name: 'Emerald', hex: '#1E4D3B' },
      { name: 'Ivory', hex: '#FAF5EB' },
    ],
    interactiveType: 'henna',
    description:
      'Dhol beats, fresh sugarcane juice, artisanal lac bangles, and intricate henna artistry beneath canopies of Genda Phool.',
  },
  {
    id: 'sangeet-night',
    tabLabel: 'Sangeet Night',
    title: 'Sangeet & Cocktail Night',
    subtitle: 'Starlit Mehfil & Royal Symphony',
    date: 'Saturday, 30 January 2027',
    time: '7:30 PM Onwards',
    venue: 'Chanakya BNR Heritage Lawn, Station Road, Ranchi, Jharkhand',
    mapsUrl: 'https://maps.google.com/?q=Chanakya+BNR+Hotel+Ranchi+Jharkhand',
    calendarStart: '20270130T193000',
    calendarEnd: '20270131T010000',
    theme: {
      bgFrom: '#101935',
      bgTo: '#1D2951',
      accent: '#E2BA53',
      secondary: '#9E7621',
      text: '#FAF5EB',
      border: '#C59B27',
      badge: 'Midnight Indigo & Gold',
    },
    dressCode: 'Indo-Western Couture, Velvet Bandhgalas & Shimmering Lehengas',
    palette: [
      { name: 'Midnight', hex: '#141E3C' },
      { name: 'Gold Foil', hex: '#D4AF37' },
      { name: 'Plum', hex: '#4A183D' },
      { name: 'Champagne', hex: '#F4DFB6' },
    ],
    interactiveType: 'vinyl',
    description:
      'An evening of choreographed family revelry, Sufi melodies, crafted botanical cocktails, and dancing under chandeliers.',
  },
  {
    id: 'baraat-phere',
    tabLabel: 'Baraat & Phere',
    title: 'The Royal Baraat & Phere',
    subtitle: 'Sacred Vows Around the Eternal Agni',
    date: 'Sunday, 31 January 2027',
    time: '4:00 PM Onwards',
    venue: 'The Royal Mandap Lawn, Capitol Residency, Ranchi, Jharkhand',
    mapsUrl: 'https://maps.google.com/?q=Capitol+Residency+Ranchi+Jharkhand',
    calendarStart: '20270131T160000',
    calendarEnd: '20270131T230000',
    theme: {
      bgFrom: '#660A0A',
      bgTo: '#3D0404',
      accent: '#F6E29C',
      secondary: '#8E1616',
      text: '#FAF5EB',
      border: '#D4AF37',
      badge: 'Crimson & Burnished Gold',
    },
    dressCode: 'Regal Heritage Indian — Crimson, Ivory Zari & Kanjeevaram Silks',
    palette: [
      { name: 'Sindoor', hex: '#8E1616' },
      { name: 'Maroon', hex: '#4A0404' },
      { name: 'Burnished Gold', hex: '#C59B27' },
      { name: 'Raw Silk', hex: '#FAF5EB' },
    ],
    interactiveType: 'agni',
    description:
      'Grand Baraat procession, thunderous Dhol & Nagade, Shehnai fanfare, and seven sacred vows around the Vedic fire.',
  },
  {
    id: 'grand-reception',
    tabLabel: 'Reception Gala',
    title: 'Grand Reception Gala',
    subtitle: 'Warm Toasts, Festive Lights & Blessings',
    date: 'Monday, 1 February 2027',
    time: '8:00 PM Onwards',
    venue: 'Grand Darbar Ballroom, Kanke Road, Ranchi, Jharkhand',
    mapsUrl: 'https://maps.google.com/?q=Kanke+Road+Ranchi+Jharkhand',
    calendarStart: '20270201T200000',
    calendarEnd: '20270201T235900',
    theme: {
      bgFrom: '#FAF5EB',
      bgTo: '#F2E4C8',
      accent: '#8E1616',
      secondary: '#C59B27',
      text: '#2A140B',
      border: '#C59B27',
      badge: 'Ivory & Marigold Gold',
    },
    dressCode: 'Heritage Sarees, Ivory Sherwanis, Champagne Silks & Evening Couture',
    palette: [
      { name: 'Raw Silk', hex: '#FAF5EB' },
      { name: 'Champagne', hex: '#E6CE9A' },
      { name: 'Antique Gold', hex: '#C59B27' },
      { name: 'Crimson', hex: '#8E1616' },
    ],
    interactiveType: 'toast',
    description:
      'A joyful evening of warm family welcomes, live classical fusion melodies, festive Jharkhand & royal delicacies, and heartfelt blessings.',
  },
];

export const INITIAL_BLESSINGS = [
  {
    id: 'b1',
    name: 'Indrasan & Parvati Singh',
    message: 'May Lord Ganesha shower eternal harmony, prosperity, and joy upon Sweety & Rattan.',
    x: 0.22,
    y: 0.36,
    createdAt: '2026-12-01',
  },
  {
    id: 'b2',
    name: 'Aarav & Meera',
    message: 'Counting down to the grandest Baraat in Ranchi! Wishing Sweety & Rattan endless adventures together.',
    x: 0.56,
    y: 0.28,
    createdAt: '2026-12-02',
  },
  {
    id: 'b3',
    name: 'Dadi Maa',
    message: 'Sada saubhagyavati bhava! May every season bring abundance, health, and boundless love.',
    x: 0.77,
    y: 0.52,
    createdAt: '2026-12-03',
  },
  {
    id: 'b4',
    name: 'Kabir Malhotra',
    message: 'From college coffee runs to a royal Ranchi celebration—cheers to our favourite duo!',
    x: 0.36,
    y: 0.62,
    createdAt: '2026-12-04',
  },
];

export function downloadCeremonyIcs(ceremony) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Royal Darbar//Sweety & Rattan Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${ceremony.id}@sweetysinghweddinginvite.vercel.app`,
    `DTSTAMP:20261205T120000Z`,
    `DTSTART;TZID=Asia/Kolkata:${ceremony.calendarStart}`,
    `DTEND;TZID=Asia/Kolkata:${ceremony.calendarEnd}`,
    `SUMMARY:${ceremony.title} — Sweety Singh weds Rattan Singh`,
    `DESCRIPTION:${ceremony.description} Dress Code: ${ceremony.dressCode}`,
    `LOCATION:${ceremony.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ceremony.id}-sweety-rattan.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
