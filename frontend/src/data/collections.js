// Central Showcase Data — Shri Navrang Jewellers
// Client Presentation Version: Gold, Silver & Bridal showcase only.
// To add the client's actual jewellery photographs and details later:
// 1. Place image files inside: frontend/public/images/
// 2. Set `image: '/images/your-file.jpg'` and add the client's `name`, `purity`, `weight`, and `description`.

export const COLLECTIONS = [
  {
    id: 'bridal',
    name: 'Bridal Collection',
    subtitle: 'Bridal Showcase',
    filter: 'Bridal Collection',
    filterType: 'category',
    image: '/images/hero/models/model-04.jpg',
    suggestedPath: 'public/images/collection-bridal.jpg',
    tag: 'Bridal',
  },
  {
    id: 'gold',
    name: 'Gold Jewellery',
    subtitle: 'Gold Collection',
    filter: 'Gold',
    filterType: 'material',
    image: '/images/hero/banner-gold-necklace.jpg',
    suggestedPath: 'public/images/collection-gold.jpg',
    tag: 'Gold',
  },
  {
    id: 'silver',
    name: 'Silver Jewellery',
    subtitle: 'Silver Collection',
    filter: 'Silver',
    filterType: 'material',
    image: '/images/hero/banner-silver.jpg',
    suggestedPath: 'public/images/collection-silver.jpg',
    tag: 'Silver',
  },
  {
    id: 'mens',
    name: "Men's Jewellery",
    subtitle: "Men's Showcase",
    filter: "Men's Jewellery",
    filterType: 'category',
    image: null,
    suggestedPath: 'public/images/collection-mens.jpg',
    tag: "Men's",
  },
];

// Clean showcase slots — no dummy names, prices, weights, purity, or descriptions.
export const SHOWCASE_PIECES = [
  { id: 'slot-gold-01', category: 'Gold Jewellery', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/gold-01.jpg' },
  { id: 'slot-gold-02', category: 'Gold Jewellery', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/gold-02.jpg' },
  { id: 'slot-bridal-01', category: 'Bridal Collection', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/bridal-01.jpg' },
  { id: 'slot-bridal-02', category: 'Bridal Collection', material: 'Gold', featured: false, image: null, suggestedPath: 'public/images/bridal-02.jpg' },
  { id: 'slot-silver-01', category: 'Silver Jewellery', material: 'Silver', featured: true, image: null, suggestedPath: 'public/images/silver-01.jpg' },
  { id: 'slot-silver-02', category: 'Silver Jewellery', material: 'Silver', featured: true, image: null, suggestedPath: 'public/images/silver-02.jpg' },
  { id: 'slot-earrings-01', category: 'Earrings', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/earrings-01.jpg' },
  { id: 'slot-earrings-02', category: 'Earrings', material: 'Silver', featured: false, image: null, suggestedPath: 'public/images/earrings-02.jpg' },
  { id: 'slot-necklaces-01', category: 'Necklaces', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/necklaces-01.jpg' },
  { id: 'slot-necklaces-02', category: 'Necklaces', material: 'Silver', featured: false, image: null, suggestedPath: 'public/images/necklaces-02.jpg' },
  { id: 'slot-rings-01', category: 'Finger Rings', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/rings-01.jpg' },
  { id: 'slot-rings-02', category: 'Finger Rings', material: 'Silver', featured: false, image: null, suggestedPath: 'public/images/rings-02.jpg' },
  { id: 'slot-bangles-01', category: 'Bangles', material: 'Gold', featured: true, image: null, suggestedPath: 'public/images/bangles-01.jpg' },
  { id: 'slot-bangles-02', category: 'Bangles', material: 'Silver', featured: false, image: null, suggestedPath: 'public/images/bangles-02.jpg' },
  { id: 'slot-pendants-01', category: 'Pendants', material: 'Gold', featured: false, image: null, suggestedPath: 'public/images/pendants-01.jpg' },
  { id: 'slot-pendants-02', category: 'Pendants', material: 'Silver', featured: false, image: null, suggestedPath: 'public/images/pendants-02.jpg' },
  { id: 'slot-mens-01', category: "Men's Jewellery", material: 'Gold', featured: false, image: null, suggestedPath: 'public/images/mens-01.jpg' },
];

export const CATEGORIES = [
  'All',
  'Gold Jewellery',
  'Silver Jewellery',
  'Bridal Collection',
  'Earrings',
  'Necklaces',
  'Finger Rings',
  'Bangles',
  'Pendants',
  "Men's Jewellery",
];

export const MATERIALS = ['All', 'Gold', 'Silver'];
