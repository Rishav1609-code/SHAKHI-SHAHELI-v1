import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTION_TILES, PRODUCTS } from '../data/catalog';
import { filterAndSortProducts, formatINR } from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

const SUGGESTED_TERMS = ['Banarasi', 'Kanjeevaram', 'Polki', 'Chanderi', 'Pashmina', 'Pichwai'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(
    () => (query.trim() ? filterAndSortProducts(PRODUCTS, { query }).slice(0, 6) : PRODUCTS.slice(0, 4)),
    [query]
  );

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ page: 'shop', category: 'all', query: query.trim() || undefined });
    setQuery('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Sakhi Saheli collections"
      className="fixed inset-0 z-50 bg-[#FAF8F5]/98 dark:bg-[#141210]/98 backdrop-blur-md overflow-y-auto"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-10">
          <span className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27]">
            ATELIER ARCHIVE SEARCH
          </span>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search overlay"
            className="p-2 text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" strokeWidth={1.4} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="relative border-b border-[#1A1816]/30 dark:border-[#FAF8F5]/25 pb-4">
          <label htmlFor="luxury-search-input" className="sr-only">
            Search sarees, crafts, jewellery, or regions
          </label>
          <div className="flex items-center gap-4">
            <Search className="w-6 h-6 text-[#C59B27] shrink-0" strokeWidth={1.5} />
            <input
              ref={inputRef}
              id="luxury-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Banarasi, Jadau Polki, Chanderi, Pichwai..."
              className="w-full bg-transparent font-display text-2xl sm:text-4xl text-[#1A1816] dark:text-[#FAF8F5] placeholder:text-[#6B645C]/60 dark:placeholder:text-[#B3AAA0]/50 focus:outline-none"
            />
            {query && (
              <button
                type="submit"
                className="font-eyebrow text-[11px] text-[#C59B27] hover:text-[#9E7B1E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                View All
              </button>
            )}
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 text-xs text-[#6B645C] dark:text-[#B3AAA0]">
          <span className="font-eyebrow text-[10px] text-[#C59B27]">SUGGESTED:</span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-5">CURATED DEPARTMENTS</p>
            <div className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
              {COLLECTION_TILES.map((tile) => (
                <button
                  key={tile.slug}
                  type="button"
                  onClick={() => {
                    navigate({ page: 'shop', category: tile.slug });
                    setQuery('');
                  }}
                  className="w-full py-3.5 flex items-center justify-between text-left group cursor-pointer"
                >
                  <span className="font-display text-xl text-[#1A1816] dark:text-[#FAF8F5] group-hover:text-[#C59B27] transition-colors">
                    {tile.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#6B645C] group-hover:text-[#C59B27] group-hover:translate-x-1 transition-all" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-5">
              <p className="font-eyebrow text-[11px] text-[#C59B27]">
                {query.trim() ? `MATCHING CREATIONS (${results.length})` : 'SIGNATURE ATELIER EDITIONS'}
              </p>
            </div>

            {results.length === 0 ? (
              <div className="py-12 border border-[#E8E2D9] dark:border-[#2E2924] px-6 text-center">
                <p className="font-display text-2xl text-[#1A1816] dark:text-[#FAF8F5]">
                  No pieces matched “{query}”
                </p>
                <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-2">
                  Explore Banarasi weaves, Jaipur Jadau jewellery, or bespoke commissions.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      navigate({ page: 'product', slug: product.slug });
                      setQuery('');
                    }}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#F1ECE4] dark:bg-[#1C1917] mb-3">
                      <SmartImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="font-eyebrow text-[10px] text-[#C59B27]">{product.origin}</p>
                    <p className="font-display text-lg leading-snug text-[#1A1816] dark:text-[#FAF8F5] group-hover:text-[#9E7B1E] dark:group-hover:text-[#D4AF37] mt-0.5">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0] tabular-nums mt-1">
                      {formatINR(product.price)}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
