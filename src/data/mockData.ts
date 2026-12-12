import { CollectionItem, ServiceItem, GalleryItem } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_lookunik_fashion_1792839329095.jpg';
export const TRADITIONAL_IMAGE = '/src/assets/images/collection_african_traditional_1792839330224.jpg';
export const FABRICS_IMAGE = '/src/assets/images/collection_fabrics_textiles_1792839330790.jpg';
export const READY_TO_WEAR_IMAGE = '/src/assets/images/collection_ready_to_wear_1792839330299.jpg';
export const TAILORING_IMAGE = '/src/assets/images/tailoring_craftsmanship_1792839330569.jpg';

export const COLLECTIONS_DATA: CollectionItem[] = [
  {
    id: 'col-1',
    title: 'Traditional & African Wear',
    subtitle: 'Heritage & Grandeur',
    category: 'African Couture',
    description:
      'Masterfully tailored Agbada, Kaftans, bespoke Ankara designs, and Senator wear crafted with rich embroidery and authentic heritage fabrics.',
    image: TRADITIONAL_IMAGE,
    features: ['Hand-finished embroidery', 'Premium royal fabrics', 'Bespoke custom fit'],
    enquiryType: 'Traditional Wear',
    highlight: 'Heritage Collection',
  },
  {
    id: 'col-2',
    title: 'Ready-to-Wear Outfits',
    subtitle: 'Effortless Sophistication',
    category: 'Contemporary Chic',
    description:
      'Impeccably tailored suits, smart co-ord sets, stylish shirts, and flowing dresses designed for modern everyday elegance.',
    image: READY_TO_WEAR_IMAGE,
    features: ['Curated contemporary cuts', 'Comfort-first luxury textiles', 'Immediate availability'],
    enquiryType: 'Clothing Purchase',
    highlight: 'New Arrivals',
  },
  {
    id: 'col-3',
    title: 'Fabrics & Luxury Textiles',
    subtitle: 'Finest Weaves & Patterns',
    category: 'Raw Textiles',
    description:
      'Curated high-grade African wax prints, hand-dyed batiks, brocades, Swiss laces, and fine cashmere suitings sourced for discerning creators.',
    image: FABRICS_IMAGE,
    features: ['Authentic colorfast textiles', 'Exclusive limited prints', 'Wholesale & retail yards'],
    enquiryType: 'Fabrics and Textiles',
    highlight: 'Premium Selection',
  },
  {
    id: 'col-4',
    title: "Men's Bespoke Fashion",
    subtitle: 'Sharp Lines & Authority',
    category: 'Men’s Tailoring',
    description:
      'Tailored three-piece suits, crisp Senator cuts, luxury casual shirts, and traditional ceremonial apparel cut to exact personal measurements.',
    image: TRADITIONAL_IMAGE,
    features: ['Anatomical pattern cutting', 'Hand-stitched lapels & collars', 'Discreet monogramming'],
    enquiryType: "Men's Fashion",
    highlight: 'Signature Fit',
  },
  {
    id: 'col-5',
    title: "Women's Couture & Separates",
    subtitle: 'Grace, Confidence & Form',
    category: 'Women’s Line',
    description:
      'Sculpted blazers, statement dresses, festive aso-ebi evening ensembles, and contemporary jumpsuits that celebrate individuality.',
    image: HERO_IMAGE,
    features: ['Flattering structured drape', 'Intricate beadwork accents', 'Custom sizing available'],
    enquiryType: "Women's Fashion",
    highlight: 'Editorial Glamour',
  },
  {
    id: 'col-6',
    title: 'Special Occasion & Ceremonial Outfits',
    subtitle: 'For Unforgettable Moments',
    category: 'Ceremonial & Bridal',
    description:
      'Show-stopping outfits for weddings, gala celebrations, milestone anniversaries, and cultural festivities made to command admiration.',
    image: READY_TO_WEAR_IMAGE,
    features: ['Coordinated bridal & groom parties', 'Luxury embellishments', 'VIP fitting sessions'],
    enquiryType: 'Custom Tailoring',
    highlight: 'Special Occasion',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Clothing Sales',
    tagline: 'Ready-to-Wear Premium Fashion',
    description:
      'Explore our curated inventory of finished outfits, executive casual wear, and seasonal collections ready for immediate purchase.',
    deliverables: [
      'Standard & extended sizing ranges',
      'Carefully inspected finishing and hems',
      'Express doorstep dispatch & in-studio pickup',
    ],
    enquiryType: 'Clothing Purchase',
    iconName: 'Shirt',
  },
  {
    id: 'srv-2',
    title: 'Fashion & Textile Sales',
    tagline: 'Authentic Fabrics by the Yard',
    description:
      'Direct access to our vast repository of authentic African wax prints, guinea brocades, royal laces, and fine suiting materials.',
    deliverables: [
      'Authentic certified textile grades',
      'Available for retail and volume purchase',
      'Fabric matching & styling advice',
    ],
    enquiryType: 'Fabrics and Textiles',
    iconName: 'Layers',
  },
  {
    id: 'srv-3',
    title: 'Custom Clothing & Tailoring',
    tagline: 'Precision Made-to-Measure',
    description:
      'Our master tailors take your unique body measurements and design desires to craft one-of-a-kind garments with millimeter precision.',
    deliverables: [
      'Personal fitting and silhouette drafting',
      'Custom fabric selection and lining choices',
      'Trial fitting and alteration guarantees',
    ],
    enquiryType: 'Custom Tailoring',
    iconName: 'Scissors',
  },
  {
    id: 'srv-4',
    title: 'Traditional & Occasion Wear',
    tagline: 'Cultural Heritage Crafted for Today',
    description:
      'Distinguished native and ceremonial attire including Agbada, Kaftans, Iro and Buba, and Aso-Ebi designed for celebratory brilliance.',
    deliverables: [
      'Original hand or computerized embroidery',
      'Matching caps, stoles, and accessory styling',
      'Group coordination for families and parties',
    ],
    enquiryType: 'Traditional Wear',
    iconName: 'Sparkles',
  },
  {
    id: 'srv-5',
    title: 'Personal Fashion Consultations',
    tagline: 'Discover Your Signature Look',
    description:
      'One-on-one styling sessions with our fashion advisors to define wardrobe refreshes, occasion themes, and color combinations.',
    deliverables: [
      'Wardrobe and body proportion analysis',
      'Custom moodboards and sketch concepts',
      'Fabric drape and color palette recommendation',
    ],
    enquiryType: 'General Enquiry',
    iconName: 'Users',
  },
  {
    id: 'srv-6',
    title: 'Bulk Clothing & Fabric Enquiries',
    tagline: 'Corporate, Events & Uniform Orders',
    description:
      'Comprehensive sourcing and manufacturing for corporate branding, school uniforms, event organizers, and retail resellers.',
    deliverables: [
      'Competitive tiered volume pricing',
      'Strict quality control and batch testing',
      'Timely production schedules and delivery',
    ],
    enquiryType: 'Bulk Order',
    iconName: 'PackageCheck',
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Contemporary Ankara Tailored Pant Suit',
    category: 'ready-to-wear',
    image: HERO_IMAGE,
    description: 'Crisp architectural shoulders and asymmetric floral print arrangement for the discerning executive.',
    tags: ['Ready-to-Wear', 'Contemporary', 'Ankara'],
  },
  {
    id: 'gal-2',
    title: 'Royal Emerald Agbada with Intricate Gold Threading',
    category: 'traditional',
    image: TRADITIONAL_IMAGE,
    description: 'Velvet-accented Agbada ensemble with hand-guided chest embroidery and matching Fila cap.',
    tags: ['Agbada', 'Occasion', 'Gold Embroidery'],
  },
  {
    id: 'gal-3',
    title: 'Curated Textile Stacks & Wax Prints',
    category: 'fabrics',
    image: FABRICS_IMAGE,
    description: 'Pure cotton wax prints, jacquard damask, and metallic brocades ready for bespoke creation.',
    tags: ['Textiles', 'Wax Print', 'Brocade'],
  },
  {
    id: 'gal-4',
    title: 'Minimalist Cream Two-Piece Co-Ord',
    category: 'ready-to-wear',
    image: READY_TO_WEAR_IMAGE,
    description: 'High-waisted tailored trousers paired with a structured blazer in soft warm alabaster.',
    tags: ['Minimalist', 'Tailored', 'Luxury'],
  },
  {
    id: 'gal-5',
    title: 'Master Tailor Atelier & Pattern Drafting',
    category: 'tailoring',
    image: TAILORING_IMAGE,
    description: 'Precision chalk marking, hand shears, and custom measuring ensuring an exact body fit.',
    tags: ['Tailoring', 'Craftsmanship', 'Atelier'],
  },
  {
    id: 'gal-6',
    title: 'Grand Occasion Aso-Oke & Lace Ensemble',
    category: 'traditional',
    image: TRADITIONAL_IMAGE,
    description: 'Regal bridal and celebratory garment crafted with lustrous embellishments and timeless silhouettes.',
    tags: ['Traditional', 'Bridal', 'African Wear'],
  },
];

export const WHY_CHOOSE_US_DATA = [
  {
    title: 'Unique Fashion & Style',
    description:
      'We combine contemporary global trends with rich African design heritage so your wardrobe remains distinctive, expressive, and unmatched.',
  },
  {
    title: 'Quality-Focused Products',
    description:
      'Every yard of textile and every tailored seam undergoes meticulous inspection, ensuring vibrant colors, durable fibers, and flawless finishing.',
  },
  {
    title: 'Friendly Customer Service',
    description:
      'We listen attentively to your desires, offer sincere styling guidance, and keep you informed at every step of your fashion journey.',
  },
  {
    title: 'Enquiries Tailored to Your Needs',
    description:
      'Whether you need a single bespoke native outfit, retail fabric yards, or a 100-piece group order, our quotes are tailored transparently.',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 'test-1',
    quote:
      'LookUnik delivered my custom traditional Agbada for my brother’s wedding. The gold embroidery was pristine and the fit was perfection without needing a single alteration.',
    author: 'Kelechi O.',
    role: 'Occasion Wear Client',
    city: 'Lagos',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'The quality of their African wax prints and brocade fabrics exceeded expectations. Sourcing high-grade textiles with dependable colorfastness is rare, but LookUnik consistently delivers.',
    author: 'Amina B.',
    role: 'Textiles & Ready-to-Wear Buyer',
    city: 'Abuja',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'Their customer enquiry process on WhatsApp was seamless. They sent fabric swatches, took measurements over a video consultation, and dispatched the finished dress ahead of schedule.',
    author: 'Folashade M.',
    role: 'Custom Tailoring Client',
    city: 'London / Diaspora Order',
    rating: 5,
  },
];
