import type { CartItem, CategorySlug, CraftSlug, Product, SortOption } from '../types';

export const FREE_DOMESTIC_SHIPPING_THRESHOLD = 25000;
export const STANDARD_SHIPPING_FEE = 1200;

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getUnitPrice(product: Product, variantId: string): number {
  const variant = product.variants.find((v) => v.id === variantId);
  return product.price + (variant?.priceDelta ?? 0);
}

export function computeCartSummary(items: CartItem[], products: Product[]) {
  let itemCount = 0;
  let subtotal = 0;

  const lines = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitPrice = getUnitPrice(product, item.variantId);
      const lineTotal = unitPrice * item.quantity;
      itemCount += item.quantity;
      subtotal += lineTotal;
      return {
        ...item,
        product,
        unitPrice,
        lineTotal,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const shipping =
    subtotal === 0 || subtotal >= FREE_DOMESTIC_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_DOMESTIC_SHIPPING_THRESHOLD - subtotal);

  return {
    lines,
    itemCount,
    subtotal,
    shipping,
    total,
    remainingForFreeShipping,
  };
}

export interface ProductFilterParams {
  category?: CategorySlug | 'all';
  craft?: CraftSlug | 'all';
  query?: string;
  sort?: SortOption;
}

export function filterAndSortProducts(products: Product[], params: ProductFilterParams): Product[] {
  const { category = 'all', craft = 'all', query = '', sort = 'featured' } = params;
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (category !== 'all' && p.category !== category) return false;
    if (craft !== 'all' && p.craft !== craft) return false;
    if (normalizedQuery) {
      const haystack = [
        p.name,
        p.categoryLabel,
        p.craftLabel,
        p.origin,
        p.shortDescription,
        p.material,
        p.artisanHouse,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.reverse();
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
      break;
  }

  return sorted;
}

export function upsertCartItem(
  items: CartItem[],
  next: { productId: string; variantId: string; variantLabel: string; quantity?: number }
): CartItem[] {
  const qty = Math.max(1, next.quantity ?? 1);
  const existingIndex = items.findIndex(
    (item) => item.productId === next.productId && item.variantId === next.variantId
  );
  if (existingIndex === -1) {
    return [
      ...items,
      {
        productId: next.productId,
        variantId: next.variantId,
        variantLabel: next.variantLabel,
        quantity: qty,
      },
    ];
  }
  return items.map((item, idx) =>
    idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  productId: string,
  variantId: string,
  delta: number
): CartItem[] {
  return items
    .map((item) => {
      if (item.productId === productId && item.variantId === variantId) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
}
