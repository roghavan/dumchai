/* ───────────────────────────────────────────────
   DATA  –  Dum Chai India
─────────────────────────────────────────────── */

export const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Menu',         href: '#menu' },
  { label: 'Specials',     href: '#specials' },
  { label: 'Gallery',      href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Location',     href: '#location' },
  { label: 'Contact',      href: '#contact' },
];

export const MENU_CATEGORIES = ['All', 'Chai', 'Snacks', 'Specials'];

export const MENU_ITEMS = [
  // ── CHAI ─────────────────────────────────────
  {
    id: 1,
    category: 'Chai',
    name: 'Classic Masala Chai',
    desc: 'Our signature blend of Assam tea, fresh ginger, cardamom & clove — slow-brewed over an open flame.',
    price: '₹60',
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
  },
  {
    id: 2,
    category: 'Chai',
    name: 'Kashmiri Noon Chai',
    desc: 'Velvety pink salt tea with pistachios and cardamom — a rare northern tradition in every cup.',
    price: '₹90',
    badge: 'Regional',
    img: 'https://images.unsplash.com/photo-1545126617-5ef4f18e3ec8?w=600&q=80',
  },
  {
    id: 3,
    category: 'Chai',
    name: 'Adrak Tulsi Chai',
    desc: 'Double-shot ginger with holy basil leaves, boosted with black pepper and a drizzle of raw honey.',
    price: '₹70',
    badge: 'Immunity+',
    img: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=600&q=80',
  },
  {
    id: 4,
    category: 'Chai',
    name: 'Saffron Kesar Chai',
    desc: 'Pure Kashmiri saffron steeped in whole milk with badam and a whisper of rose water.',
    price: '₹120',
    badge: 'Premium',
    img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80',
  },
  // ── SNACKS ───────────────────────────────────
  {
    id: 5,
    category: 'Snacks',
    name: 'Butter Bun Maska',
    desc: 'Irani café classic — pillowy bun slathered with cultured butter, best dunked in your chai.',
    price: '₹45',
    badge: null,
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  },
  {
    id: 6,
    category: 'Snacks',
    name: 'Samosa Chaat',
    desc: 'Crispy hand-folded samosas crushed with chilled yoghurt, date chutney and fresh pomegranate.',
    price: '₹80',
    badge: 'Crowd Fav',
    img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
  },
  {
    id: 7,
    category: 'Snacks',
    name: 'Mirchi Bajji',
    desc: 'Large Bhavnagri chillies stuffed with spiced potato, dunked in gram batter and golden-fried.',
    price: '₹60',
    badge: '🌶 Spicy',
    img: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80',
  },
  // ── SPECIALS ─────────────────────────────────
  {
    id: 8,
    category: 'Specials',
    name: 'Dum Chai Platter',
    desc: 'A curated tasting set: 3 signature chais in kulhads + assorted seasonal bites for two.',
    price: '₹299',
    badge: 'Signature',
    img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',
  },
  {
    id: 9,
    category: 'Specials',
    name: 'Monsoon Cold Brew',
    desc: 'Overnight-steeped Darjeeling first flush cold brew, served with muddled mint over crushed ice.',
    price: '₹130',
    badge: 'Seasonal',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
  },
  {
    id: 10,
    category: 'Specials',
    name: 'Rose Cardamom Latte',
    desc: 'Spiced Nilgiri tea with oat milk foam, dried rose petals and a cardamom sugar crust.',
    price: '₹140',
    badge: 'New',
    img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&q=80',
  },
];

export const BEST_SELLERS = MENU_ITEMS.filter(i =>
  [1, 4, 8, 9].includes(i.id)
);

export const GALLERY_IMAGES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80', alt: 'Masala chai in kulhad' },
  { id: 2, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Indian snacks spread' },
  { id: 3, src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80', alt: 'Samosa chaat' },
  { id: 4, src: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80', alt: 'Saffron chai' },
  { id: 5, src: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80', alt: 'Chai platter' },
  { id: 6, src: 'https://images.unsplash.com/photo-1545126617-5ef4f18e3ec8?w=800&q=80', alt: 'Kashmiri noon chai' },
  { id: 7, src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80', alt: 'Cold brew tea' },
  { id: 8, src: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800&q=80', alt: 'Rose cardamom latte' },
  { id: 9, src: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80', alt: 'Mirchi bajji' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Food Blogger, Mumbai',
    review: "Dum Chai India is hands-down the most authentic chai experience I've had outside my grandmother's kitchen. The Kesar Chai is absolutely divine — you can taste the love in every sip.",
    rating: 5,
    avatar: 'PS',
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    role: 'Architect, Bangalore',
    review: "The interiors are gorgeous and the chai is extraordinary. I've been coming every weekend for 3 months. The Adrak Tulsi Chai has genuinely become my morning ritual.",
    rating: 5,
    avatar: 'AM',
  },
  {
    id: 3,
    name: 'Kavitha Nair',
    role: 'Startup Founder, Chennai',
    review: "Finally a chai place that takes quality as seriously as a fine restaurant. The Dum Chai Platter is perfect for bringing clients — it's a conversation starter every time.",
    rating: 5,
    avatar: 'KN',
  },
  {
    id: 4,
    name: 'Rahul Desai',
    role: 'Photographer, Pune',
    review: "I came for the aesthetic — I stayed for the chai. The Monsoon Cold Brew is something else entirely. This place deserves every bit of the hype.",
    rating: 5,
    avatar: 'RD',
  },
];

export const MARQUEE_ITEMS = [
  '☕ Handcrafted since 2019',
  '🌿 100% Natural Ingredients',
  '🏆 Best Chai Café – Food Street Awards 2024',
  '🌾 Farm-to-Cup Philosophy',
  '❤️ 50,000+ Happy Customers',
  '🫖 6 Unique Blends',
  '📍 3 Locations Across India',
];
