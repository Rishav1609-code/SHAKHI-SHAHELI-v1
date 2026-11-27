import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CRAFT_REGIONS, PRODUCTS } from '../data/catalog';
import type { CraftSlug } from '../types';
import { ProductCard } from '../components/ProductCard';
import { RevealSection } from '../components/RevealSection';
import { SmartImage } from '../components/SmartImage';

interface CraftMapPageProps {
  initialCraft?: CraftSlug;
}

export const CraftMapPage: React.FC<CraftMapPageProps> = ({ initialCraft }) => {
  const { navigate } = useStore();
  const [selectedSlug, setSelectedSlug] = useState<CraftSlug>(initialCraft ?? 'banarasi-brocade');

  const activeRegion =
    CRAFT_REGIONS.find((region) => region.slug === selectedSlug) ?? CRAFT_REGIONS[0];
  const matchingProducts = PRODUCTS.filter(
    (p) => p.craft === activeRegion.slug || p.category === activeRegion.category
  ).slice(0, 3);

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <section className="border-b border-[#E8E2D9] dark:border-[#2E2924] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 text-center">
          <p className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27] mb-3">
            LIVING GEOGRAPHY OF HANDCRAFT
          </p>
          <h1 className="font-display font-normal text-[36px] sm:text-[50px] lg:text-[60px] leading-[1.08] text-[#1A1816] dark:text-[#FAF8F5]">
            The Craft Map of India
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#6B645C] dark:text-[#B3AAA0] max-w-2xl mx-auto">
            Trace the loom clusters, goldsmith karkhanas, and chitrakar ateliers that form the heartbeat of Sakhi Saheli.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Interactive Architectural Craft Region Selector & Stylized Map */}
          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-6 sm:p-8">
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-5">SELECT A CRAFT CLUSTER</p>

            {/* Stylized Architectural Map Plate */}
            <div className="relative aspect-[4/5] w-full bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] mb-6 overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full text-[#D8CEBF] dark:text-[#2E2924]"
                aria-hidden="true"
              >
                {/* Minimalist cartographic grid lines */}
                <line x1="25" y1="0" x2="25" y2="100" stroke="currentColor" strokeWidth="0.3" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.3" />
                <line x1="75" y1="0" x2="75" y2="100" stroke="currentColor" strokeWidth="0.3" />
                <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" strokeWidth="0.3" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.3" />
                <line x1="0" y1="75" x2="100" y2="75" stroke="currentColor" strokeWidth="0.3" />
                {/* Refined stylized silhouette of India */}
                <path
                  d="M36 9 L45 11 L52 19 L50 26 L61 32 L73 35 L82 32 L85 40 L74 48 L67 52 L60 66 L52 79 L46 91 L41 81 L35 67 L32 54 L22 48 L19 41 L28 34 L31 24 L35 16 Z"
                  fill="none"
                  stroke="#C59B27"
                  strokeOpacity="0.45"
                  strokeWidth="0.7"
                />
              </svg>

              {CRAFT_REGIONS.map((region) => {
                const active = region.slug === activeRegion.slug;
                return (
                  <button
                    key={region.slug}
                    type="button"
                    onClick={() => setSelectedSlug(region.slug)}
                    aria-label={`Select ${region.region}: ${region.name}`}
                    style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none"
                  >
                    <span
                      className={`block w-3.5 h-3.5 rotate-45 border transition-all duration-300 ${
                        active
                          ? 'bg-[#C59B27] border-[#1A1816] dark:border-[#FAF8F5] scale-125'
                          : 'bg-[#FAF8F5] dark:bg-[#141210] border-[#C59B27] group-hover:scale-110'
                      }`}
                    />
                    <span
                      className={`absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] font-eyebrow px-1.5 py-0.5 transition-opacity ${
                        active
                          ? 'bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] opacity-100'
                          : 'text-[#6B645C] dark:text-[#B3AAA0] opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      {region.region}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
              {CRAFT_REGIONS.map((region) => {
                const active = region.slug === activeRegion.slug;
                return (
                  <button
                    key={region.slug}
                    type="button"
                    onClick={() => setSelectedSlug(region.slug)}
                    className={`w-full py-3 flex items-center justify-between text-left transition-colors cursor-pointer ${
                      active
                        ? 'text-[#C59B27]'
                        : 'text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#9E7B1E] dark:hover:text-[#D4AF37]'
                    }`}
                  >
                    <div>
                      <span className="font-display text-lg block">{region.name}</span>
                      <span className="text-xs text-[#6B645C] dark:text-[#B3AAA0]">
                        {region.region}, {region.state}
                      </span>
                    </div>
                    <span className="font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0]">
                      {region.masterCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Regional Dossier */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-stretch bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924]">
              <div className="aspect-[3/4] sm:aspect-auto overflow-hidden bg-[#EFEAE2] dark:bg-[#141210]">
                <SmartImage
                  src={activeRegion.image}
                  alt={activeRegion.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">
                  {activeRegion.region} · {activeRegion.state}
                </p>
                <h2 className="font-display font-normal text-3xl sm:text-4xl text-[#1A1816] dark:text-[#FAF8F5]">
                  {activeRegion.name}
                </h2>
                <p className="mt-4 text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-[1.75]">
                  {activeRegion.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E8E2D9] dark:border-[#2E2924] space-y-3 text-xs">
                  <div>
                    <dt className="font-eyebrow text-[10px] text-[#C59B27]">HERITAGE</dt>
                    <dd className="text-[#1A1816] dark:text-[#FAF8F5] mt-0.5">{activeRegion.heritage}</dd>
                  </div>
                  <div>
                    <dt className="font-eyebrow text-[10px] text-[#C59B27]">SIGNATURE TECHNIQUE</dt>
                    <dd className="text-[#1A1816] dark:text-[#FAF8F5] mt-0.5">{activeRegion.signatureTechnique}</dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'shop', craft: activeRegion.slug })}
                    className="luxury-cta text-[11px] text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] cursor-pointer"
                  >
                    <span>Explore {activeRegion.region} Archive</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            <RevealSection>
              <p className="font-eyebrow text-[11px] text-[#C59B27] mb-5">
                CREATIONS FROM THIS LINEAGE
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {matchingProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
};
