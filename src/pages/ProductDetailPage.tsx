import React, { useMemo, useState } from 'react';
import { ArrowLeft, Heart, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { formatINR, getUnitPrice } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';
import { RevealSection } from '../components/RevealSection';
import { SmartImage } from '../components/SmartImage';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { navigate, addToCart, toggleWishlist, isWishlisted, setConciergeOpen } = useStore();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = getUnitPrice(product, selectedVariant.id);
  const saved = isWishlisted(product.id);

  const related = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.featured)).slice(0, 3),
    [product]
  );

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Minimal Breadcrumb */}
        <div className="py-5 border-b border-[#E8E2D9] dark:border-[#2E2924] flex items-center justify-between text-xs text-[#6B645C] dark:text-[#B3AAA0]">
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', category: product.category })}
            className="inline-flex items-center gap-2 hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Back to {product.categoryLabel}</span>
          </button>
          <span className="hidden sm:inline font-eyebrow text-[10px] text-[#C59B27]">
            {product.editionNote}
          </span>
        </div>

        {/* Main Split Gallery + Contiguous Purchase Module */}
        <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917]">
              <SmartImage
                src={product.images[activeImage] ?? product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View angle ${idx + 1} of ${product.name}`}
                    className={`aspect-[3/4] overflow-hidden border transition-colors cursor-pointer ${
                      activeImage === idx
                        ? 'border-[#C59B27]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SmartImage src={img} alt={`${product.name} detail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Sticky Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div>
              <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">
                {product.origin} · {product.craftLabel}
              </p>
              <h1 className="font-display font-normal text-[32px] sm:text-[42px] leading-[1.1] text-[#1A1816] dark:text-[#FAF8F5]">
                {product.name}
              </h1>
              <p className="mt-4 font-display text-2xl sm:text-3xl tabular-nums text-[#1A1816] dark:text-[#FAF8F5]">
                {formatINR(unitPrice)}
              </p>
              <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0] mt-1">
                Inclusive of all taxes · Complimentary archival packaging
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-[#6B645C] dark:text-[#B3AAA0] leading-[1.75]">
              {product.shortDescription}
            </p>

            {/* Variant Selector */}
            <div className="pt-2 border-t border-[#E8E2D9] dark:border-[#2E2924]">
              <p className="font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-3">
                EDITION / FINISH: <span className="text-[#1A1816] dark:text-[#FAF8F5]">{selectedVariant.label}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C59B27] bg-[#FFFFFF] dark:bg-[#1C1917] text-[#1A1816] dark:text-[#FAF8F5]'
                          : 'border-[#E8E2D9] dark:border-[#2E2924] text-[#6B645C] dark:text-[#B3AAA0] hover:border-[#C59B27]/60'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: variant.swatch }}
                      />
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product, selectedVariant.id, 1, true)}
                  className="flex-1 py-4 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Add to Shopping Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="w-14 border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] flex items-center justify-center hover:border-[#C59B27] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${saved ? 'fill-[#C59B27] text-[#C59B27]' : 'text-[#1A1816] dark:text-[#FAF8F5]'}`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className="w-full py-3.5 border border-[#1A1816]/30 dark:border-[#FAF8F5]/30 font-eyebrow text-[11px] text-[#1A1816] dark:text-[#FAF8F5] hover:border-[#C59B27] transition-colors cursor-pointer"
              >
                Request Private Concierge Styling
              </button>
            </div>

            {/* Craftsmanship Provenance Dossier */}
            <div className="pt-6 border-t border-[#E8E2D9] dark:border-[#2E2924] space-y-5">
              <div>
                <h2 className="font-eyebrow text-[11px] text-[#C59B27] mb-2">PROVENANCE &amp; CRAFT</h2>
                <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
                  {product.story}
                </p>
              </div>

              <dl className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B645C] dark:text-[#B3AAA0]">Artisan Guild</dt>
                  <dd className="text-right text-[#1A1816] dark:text-[#FAF8F5]">{product.artisanHouse}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B645C] dark:text-[#B3AAA0]">Material</dt>
                  <dd className="text-right text-[#1A1816] dark:text-[#FAF8F5] max-w-[65%]">{product.material}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B645C] dark:text-[#B3AAA0]">Craft Duration</dt>
                  <dd className="text-right text-[#1A1816] dark:text-[#FAF8F5]">{product.weaveTime}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B645C] dark:text-[#B3AAA0]">Dimensions</dt>
                  <dd className="text-right text-[#1A1816] dark:text-[#FAF8F5] max-w-[65%]">{product.dimensions}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B645C] dark:text-[#B3AAA0]">Preservation Care</dt>
                  <dd className="text-right text-[#1A1816] dark:text-[#FAF8F5] max-w-[65%]">{product.care}</dd>
                </div>
              </dl>

              <div className="flex items-start gap-3 pt-2 text-xs text-[#6B645C] dark:text-[#B3AAA0]">
                <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>
                  Accompanied by a numbered Sakhi Saheli Provenance Card and complimentary insured transit.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Creations */}
        <RevealSection as="section" className="mt-24 pt-16 border-t border-[#E8E2D9] dark:border-[#2E2924]">
          <div className="text-center mb-12">
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">CURATED COMPANIONS</p>
            <h2 className="font-display font-normal text-3xl sm:text-4xl text-[#1A1816] dark:text-[#FAF8F5]">
              From the Atelier Archive
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </RevealSection>
      </div>
    </div>
  );
};
