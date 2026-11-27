export type CategorySlug =
  | 'sarees'
  | 'apparel-accessories'
  | 'jewellery'
  | 'art-decor'
  | 'home-linen'
  | 'bridal-festive';

export type CraftSlug =
  | 'banarasi-brocade'
  | 'kanjeevaram-silk'
  | 'jaipur-jadau'
  | 'chanderi-zari'
  | 'kashmiri-pashmina'
  | 'nathdwara-pichwai'
  | 'dhokra-brass'
  | 'bhagalpur-tussar';

export type PolicySlug =
  | 'customer-care'
  | 'faqs'
  | 'international-shipping'
  | 'privacy-policy'
  | 'terms-of-use'
  | 'terms-of-sale'
  | 'shipping-delivery'
  | 'returns';

export interface ProductVariant {
  id: string;
  label: string;
  swatch: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  craft: CraftSlug;
  craftLabel: string;
  origin: string;
  price: number;
  images: string[];
  shortDescription: string;
  story: string;
  material: string;
  dimensions: string;
  weaveTime: string;
  care: string;
  editionNote: string;
  artisanHouse: string;
  variants: ProductVariant[];
  featured?: boolean;
  inStock: boolean;
}

export interface CategoryTile {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  image: string;
  countLabel: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  targetRoute: RouteState;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface EditorialBanner {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  category: CategorySlug;
  image: string;
  imageAlt: string;
  align: 'left' | 'right';
}

export interface CraftRegion {
  slug: CraftSlug;
  name: string;
  region: string;
  state: string;
  coordinates: { x: number; y: number };
  heritage: string;
  signatureTechnique: string;
  description: string;
  masterCount: string;
  image: string;
  category: CategorySlug;
}

export interface CollaborationFeature {
  id: string;
  title: string;
  partner: string;
  craftOrigin: string;
  season: string;
  description: string;
  quote: string;
  image: string;
  category: CategorySlug;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: Array<{
    productId: string;
    name: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  postalCode: string;
  paymentMethod: 'card' | 'upi' | 'cod';
  status: 'Confirmed — Preparing Atelier Dispatch';
}

export type RouteState =
  | { page: 'home' }
  | { page: 'shop'; category?: CategorySlug | 'all'; craft?: CraftSlug | 'all'; query?: string }
  | { page: 'product'; slug: string }
  | { page: 'craft-map'; craft?: CraftSlug }
  | { page: 'bespoke' }
  | { page: 'collaborations' }
  | { page: 'about' }
  | { page: 'care'; section?: PolicySlug }
  | { page: 'wishlist' }
  | { page: 'account' }
  | { page: 'cart' }
  | { page: 'checkout' };

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';
