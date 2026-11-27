import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORY_LABELS, COLLECTION_TILES, CRAFT_REGIONS, PRODUCTS } from '../data/catalog';
import type { CategorySlug, CraftSlug, SortOption } from '../types';
import { filterAndSortProducts } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';
import { RevealSection } from '../components/RevealSection';

interface ShopPageProps {
  initialCategory?: CategorySlug | 'all';
  initialCraft?: CraftSlug | 'all';
  initialQuery?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory = 'all',
  initialCraft = 'all',
  initialQuery = '',
}) => {
  const { navigate } = useStore();
  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [craft, setCraft] = useState<CraftSlug | 'all'>(initialCraft);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortOption>('featured');

  const products = useMemo(
    () => filterAndSortProducts(PRODUCTS, { category, craft, query, sort }),
    [category, craft, query, sort]
  );

  const heading =
    category !== 'all'
      ? CATEGORY_LABELS[category]
      : craft !== 'all'
      ? CRAFT_REGIONS.find((c) => c.slug === craft)?.name ?? 'Curated Atelier'
      : query
      ? `Results for “${query}”`
      : 'Explore our Collection';

  const hasActiveFilter = category !== 'all' || craft !== 'all' || query.trim() !== '';

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      {/* Editorial Collection Header */}
      <section className="border-b border-[#E8E2D9] dark:border-[#2E2924] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 text-center">
          <p className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27] mb-3">
            THE ATELIER ARCHIVE
          </p>
          <h1 className="font-display font-normal text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.08] text-[#1A1816] dark:text-[#FAF8F5]">
            {heading}
          </h1>
          <p className="mt-4 text-sm sm:text-[15px] text-[#6B645C] dark:text-[#B3AAA0] max-w-xl mx-auto">
            Each creation is crafted in small editions alongside master karigar guilds across India.
          </p>
        </div>
      </section>

      {/* Filter & Sort Controls */}
      <section className="border-b border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter by collection"
            className="flex items-center gap-6 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              onClick={() => setCategory('all')}
              className={`font-eyebrow text-[11px] whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                category === 'all'
                  ? 'border-[#C59B27] text-[#1A1816] dark:text-[#FAF8F5]'
                  : 'border-transparent text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5]'
              }`}
            >
              All Creations
            </button>
            {COLLECTION_TILES.map((tile) => (
              <button
                key={tile.slug}
                type="button"
                role="tab"
                aria-selected={category === tile.slug}
                onClick={() => setCategory(tile.slug)}
                className={`font-eyebrow text-[11px] whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                  category === tile.slug
                    ? 'border-[#C59B27] text-[#1A1816] dark:text-[#FAF8F5]'
                    : 'border-transparent text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5]'
                }`}
              >
                {tile.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 justify-between lg:justify-end">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C59B27]" strokeWidth={1.5} />
              <label htmlFor="craft-filter-select" className="sr-only">
                Filter by craft region
              </label>
              <select
                id="craft-filter-select"
                value={craft}
                onChange={(e) => setCraft(e.target.value as CraftSlug | 'all')}
                className="bg-transparent text-xs text-[#1A1816] dark:text-[#FAF8F5] border-b border-[#E8E2D9] dark:border-[#2E2924] py-1 pr-2 focus:outline-none focus:border-[#C59B27] cursor-pointer"
              >
                <option value="all" className="bg-[#FAF8F5] dark:bg-[#1C1917]">All Craft Regions</option>
                {CRAFT_REGIONS.map((region) => (
                  <option key={region.slug} value={region.slug} className="bg-[#FAF8F5] dark:bg-[#1C1917]">
                    {region.name} ({region.region})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="sr-only">
                Sort creations
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="bg-transparent text-xs text-[#1A1816] dark:text-[#FAF8F5] border-b border-[#E8E2D9] dark:border-[#2E2924] py-1 pr-2 focus:outline-none focus:border-[#C59B27] cursor-pointer"
              >
                <option value="featured" className="bg-[#FAF8F5] dark:bg-[#1C1917]">Curated Order</option>
                <option value="price-asc" className="bg-[#FAF8F5] dark:bg-[#1C1917]">Price: Low to High</option>
                <option value="price-desc" className="bg-[#FAF8F5] dark:bg-[#1C1917]">Price: High to Low</option>
                <option value="newest" className="bg-[#FAF8F5] dark:bg-[#1C1917]">Latest Editions</option>
              </select>
            </div>

            <span className="text-xs text-[#6B645C] dark:text-[#B3AAA0] tabular-nums">
              {products.length} {products.length === 1 ? 'Piece' : 'Pieces'}
            </span>
          </div>
        </div>
      </section>

      {/* Active Filter Summary */}
      {hasActiveFilter && (
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-6 flex items-center justify-between text-xs text-[#6B645C] dark:text-[#B3AAA0]">
          <span>
            Showing curated archive
            {category !== 'all' ? ` · ${CATEGORY_LABELS[category]}` : ''}
            {craft !== 'all' ? ` · ${CRAFT_REGIONS.find((c) => c.slug === craft)?.region}` : ''}
            {query ? ` · “${query}”` : ''}
          </span>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setCraft('all');
              setQuery('');
            }}
            className="inline-flex items-center gap-1 font-eyebrow text-[10px] text-[#C59B27] hover:text-[#9E7B1E] cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* Responsive Product Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-10 sm:pt-12">
        {products.length === 0 ? (
          <div className="py-20 text-center border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] px-6">
            <p className="font-display text-3xl text-[#1A1816] dark:text-[#FAF8F5]">
              No creations matched this filter
            </p>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-2">
              Clear your filters or explore a bespoke commission crafted exclusively for you.
            </p>
            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setCraft('all');
                  setQuery('');
                }}
                className="px-7 py-3 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] cursor-pointer"
              >
                View All Creations
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'bespoke' })}
                className="px-7 py-3 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] cursor-pointer"
              >
                Bespoke Inquiry
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:gap-x-8 lg:gap-y-14">
            {products.map((product, idx) => (
              <RevealSection
                key={product.id}
                delayClass={idx % 3 === 1 ? 'delay-100' : idx % 3 === 2 ? 'delay-200' : ''}
              >
                <ProductCard product={product} />
              </RevealSection>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
