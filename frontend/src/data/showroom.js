export const SHOWROOM = {
  name: 'Shri Navrang Jewellers',
  tagline: 'Purity • Trust • Perfection',
  established: '1921',
  managedBy: 'Navrang Jangid & Family',
  address: 'BR Tower, Near Sonu Monu Complex, Jhunjhunu, Rajasthan - 333001',
  shortAddress: 'BR Tower, Jhunjhunu, Rajasthan',
  email: '',
  instagramUrl: 'https://www.instagram.com/shri_navrang_jewellers/',
  instagramHandle: '@shri_navrang_jewellers',
  hours: {
    days: 'Monday – Sunday',
    time: '11:00 AM – 08:30 PM',
    closedNote: 'Closed on the last day of every month',
  },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Shri%20Navrang%20Jewellers,%20BR%20Tower,%20Jhunjhunu&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shri+Navrang+Jewellers+BR+Tower+Jhunjhunu+Rajasthan+333001',
  branches: [
    {
      name: 'Branch 1 – Jhunjhunu',
      address: 'BR Tower, Near Sonu Monu Complex, Jhunjhunu, Rajasthan - 333001',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Shri+Navrang+Jewellers+BR+Tower+Jhunjhunu+Rajasthan+333001',
    },
    {
      name: 'Branch 2 – Chirawa',
      address: 'Bapu Bazaar, Chirawa, Rajasthan',
      mapsUrl: 'https://maps.app.goo.gl/trFtqDcFu1cheswh9?g_st=iw',
    },
  ],
  owners: [
    {
      name: 'Mukesh Jangir',
      phoneDisplay: '+91 89528 18666',
      phoneRaw: '+918952818666',
      whatsappRaw: '918952818666',
    },
    {
      name: 'CA Ajay Jangir',
      role: 'Owner & Principal Advisor',
      phoneDisplay: '+91 80941 50075',
      phoneRaw: '+918094150075',
      whatsappRaw: '918094150075',
      speciality: 'Gold Valuation, Bridal Consultations & Direct Enquiries',
    },
    {
      name: 'Sachin Jangir',
      role: 'Owner & Showroom Director',
      phoneDisplay: '+91 70142 22896',
      phoneRaw: '+917014222896',
      whatsappRaw: '917014222896',
      speciality: 'Bespoke Designs, Silver Collections & Private Previews',
    },
  ],
  defaultRates: {
    gold22k: 118100,
    gold18k: 99100,
    silver: 148000,
  },
};

export const getWhatsAppUrl = (number = SHOWROOM.owners[0].whatsappRaw) =>
  `https://wa.me/${number}`;

export const TESTIMONIALS = [
  {
    quote:
      'Trusted for our family wedding jewellery. The craftsmanship, finishing, and honest guidance made the experience truly memorable.',
    author: 'Aishwarya Sharma',
    location: 'Jhunjhunu, Rajasthan',
  },
  {
    quote:
      'Transparent guidance from the family and impeccable finishing made our special occasion truly unforgettable.',
    author: 'Rohan Deshmukh',
    location: 'Mumbai, Maharashtra',
  },
  {
    quote:
      'Three generations of our family have trusted Shri Navrang Jewellers for bridal gold and festive silver. Their honesty in weight and purity is unmatched in Shekhawati.',
    author: 'Sunita Agarwal',
    location: 'Jhunjhunu, Rajasthan',
  },
];

export const FAQ_CATEGORIES = [
  {
    title: 'Purity & Certification',
    items: [
      {
        q: 'Are all your gold jewellery items BIS hallmarked?',
        a: 'Yes, absolutely. Every gold ornament at Shri Navrang Jewellers carries the official BIS Hallmark, including the BIS logo, purity mark (916 for 22K, 750 for 18K), and a unique 6-digit HUID (Hallmarked Unique ID) that you can verify using the BIS CARE app.',
      },
      {
        q: 'How are your diamonds certified?',
        a: 'Our diamond creations are accompanied by independent certificates of authenticity from reputed gemological laboratories such as IGI or GIA detailing carat weight, color, clarity, and cut quality.',
      },
      {
        q: 'Do you offer gold exchange and valuation at the showroom?',
        a: 'Yes. You can bring your existing gold ornaments to our Jhunjhunu showroom for transparent, in-person purity testing and exchange value calculated against the prevailing market rate.',
      },
    ],
  },
  {
    title: 'Custom & Bridal Consultations',
    items: [
      {
        q: 'Can I request a custom bridal set or bespoke jewellery design?',
        a: 'Certainly. We specialize in custom-crafted bridal chokers, Kundan & Polki sets, temple necklaces, and tailored diamond rings. Speak directly with CA Ajay Jangir or Sachin Jangir via call or WhatsApp to share references and schedule a private consultation.',
      },
      {
        q: 'How can I enquire about a piece I see on this website?',
        a: 'Every piece includes direct WhatsApp and Call buttons. Simply tap "Enquire on WhatsApp" on any showcase card or detail page, and our owners will personally share current availability, weight, and live pricing.',
      },
      {
        q: 'Are prices shown on the website final?',
        a: 'Because gold and silver rates fluctuate daily, final pricing is always calculated transparently in person at our showroom based on the live day rate, exact net weight, and applicable making charges.',
      },
    ],
  },
  {
    title: 'Showroom Visits',
    items: [
      {
        q: 'What are the showroom visiting hours?',
        a: 'Our flagship showroom at BR Tower, Near Sonu Monu Complex, Jhunjhunu is open daily (Monday through Sunday) from 11:00 AM to 08:30 PM. We remain closed only on the last day of every month.',
      },
      {
        q: 'Do I need an appointment to visit?',
        a: 'Walk-ins are always warmly welcomed during showroom hours. For bridal trousseaus or private family previews, we recommend calling ahead so we can reserve dedicated seating and prepare curated trays for you.',
      },
    ],
  },
];
