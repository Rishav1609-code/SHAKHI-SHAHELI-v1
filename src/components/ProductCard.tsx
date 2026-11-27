import React from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { formatINR } from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F1ECE4] dark:bg-[#1C1917]">
        <button
          type="button"
          onClick={() => navigate({ page: 'product', slug: product.slug })}
          aria-label={`View ${product.name}`}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
        >
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
          />
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center rounded-full bg-[#FAF8F5]/85 dark:bg-[#141210]/80 backdrop-blur-sm text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] transition-colors duration-200 cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-[#C59B27] text-[#C59B27]' : ''}`} strokeWidth={1.5} />
        </button>
      </div>

      <div className="pt-4 flex flex-col gap-1">
        <span className="font-eyebrow text-[10px] sm:text-[11px] text-[#C59B27]">
          {product.origin}
        </span>
        <button
          type="button"
          onClick={() => navigate({ page: 'product', slug: product.slug })}
          className="text-left font-display text-lg sm:text-[21px] leading-snug text-[#1A1816] dark:text-[#FAF8F5] group-hover:text-[#9E7B1E] dark:group-hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer"
        >
          {product.name}
        </button>
        <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] tabular-nums pt-0.5">
          {formatINR(product.price)}
        </p>
      </div>
    </article>
  );
};
