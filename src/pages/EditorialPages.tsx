import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/assets';
import { COLLABORATIONS } from '../data/catalog';
import { HairlineDiamondDivider } from '../components/CraftMotifs';
import { RevealSection } from '../components/RevealSection';
import { SmartImage } from '../components/SmartImage';

export const CollaborationsPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <section className="border-b border-[#E8E2D9] dark:border-[#2E2924] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 text-center max-w-3xl">
          <p className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27] mb-3">
            EXCLUSIVELY MADE FOR YOU
          </p>
          <h1 className="font-display font-normal text-[36px] sm:text-[52px] lg:text-[60px] leading-[1.08] text-[#1A1816] dark:text-[#FAF8F5]">
            Artisan &amp; Designer Collaborations
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
            Intimate co-creations pairing India’s finest master weavers, chitrakars, and goldsmiths with contemporary architectural design studios.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-16 space-y-20">
        {COLLABORATIONS.map((collab, idx) => (
          <RevealSection
            as="article"
            key={collab.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="aspect-[3/4] overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917]">
                <SmartImage src={collab.image} alt={collab.title} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">
                {collab.season} · {collab.craftOrigin}
              </p>
              <h2 className="font-display font-normal text-3xl sm:text-5xl text-[#1A1816] dark:text-[#FAF8F5]">
                {collab.title}
              </h2>
              <p className="mt-2 font-display italic text-xl text-[#6B645C] dark:text-[#B3AAA0]">
                {collab.partner}
              </p>
              <p className="mt-6 text-sm sm:text-base text-[#6B645C] dark:text-[#B3AAA0] leading-[1.8]">
                {collab.description}
              </p>
              <blockquote className="mt-7 py-5 border-y border-[#E8E2D9] dark:border-[#2E2924] font-display italic text-xl sm:text-2xl text-[#1A1816] dark:text-[#FAF8F5]">
                “{collab.quote}”
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-5">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: collab.category })}
                  className="luxury-cta text-[11px] text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] cursor-pointer"
                >
                  <span>Explore Capsule</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </RevealSection>
        ))}
      </section>
    </div>
  );
};

export const BespokePage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('Bridal Trousseau & Sarees');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    showToast('Private Bespoke consultation request received');
  };

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 aspect-[3/4] lg:aspect-auto overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917]">
            <SmartImage
              src={ASSETS.catBridalFestive}
              alt="Sakhi Saheli bespoke bridal couture"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">BESPOKE ATELIER</p>
            <h1 className="font-display font-normal text-4xl sm:text-5xl text-[#1A1816] dark:text-[#FAF8F5]">
              Commission a Living Heirloom
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] text-[#6B645C] dark:text-[#B3AAA0] leading-[1.75]">
              From custom-dyed Banarasi Kadhua bridal weaves to bespoke heirloom jewellery and monogrammed home linens, our client directors guide every commission from loom sketch to final fitting.
            </p>

            {submitted ? (
              <div className="mt-8 p-6 border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FAF8F5] dark:bg-[#141210] space-y-3">
                <div className="flex items-center gap-2 text-[#C59B27] font-eyebrow text-[11px]">
                  <Check className="w-4 h-4" />
                  <span>APPOINTMENT REQUEST CONFIRMED</span>
                </div>
                <p className="font-display text-2xl text-[#1A1816] dark:text-[#FAF8F5]">
                  Thank you, {name}
                </p>
                <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0]">
                  Our Bespoke Director will reach out to {email} within 24 hours with private consultation timings for {occasion}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bespoke-name" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-2">
                      Full Name
                    </label>
                    <input
                      id="bespoke-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bespoke-email" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-2">
                      Email Address
                    </label>
                    <input
                      id="bespoke-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bespoke-occasion" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-2">
                    Commission Department
                  </label>
                  <select
                    id="bespoke-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                  >
                    <option value="Bridal Trousseau & Sarees">Bridal Trousseau &amp; Sarees</option>
                    <option value="Custom Loom Banarasi / Kanjeevaram">Custom Loom Banarasi / Kanjeevaram</option>
                    <option value="Heritage Jadau Jewellery">Heritage Jadau Jewellery</option>
                    <option value="Architectural Home Linen & Art">Architectural Home Linen &amp; Art</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bespoke-notes" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-2">
                    Vision &amp; Timeline
                  </label>
                  <textarea
                    id="bespoke-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred colours, craft lineage, or event dates..."
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Request Private Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center">
        <p className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27] mb-3">HOUSE OF SAKHI SAHELI</p>
        <h1 className="font-display font-normal text-[38px] sm:text-[54px] leading-[1.08] text-[#1A1816] dark:text-[#FAF8F5]">
          The Heart &amp; Craft of India
        </h1>
        <HairlineDiamondDivider className="my-8" />
        <p className="text-base sm:text-lg text-[#6B645C] dark:text-[#B3AAA0] leading-[1.85]">
          Born from a lifelong devotion to India’s women artisans and master loom lineages—beginning in the silk and painting ateliers of Bihar and expanding across Varanasi, Jaipur, Kanchipuram, Chanderi, and Srinagar—Sakhi Saheli exists to honour heirloom craftsmanship as the highest expression of contemporary luxury.
        </p>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="aspect-[16/9] max-h-[620px] w-full overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917]">
          <SmartImage
            src={ASSETS.heroHandloomZari}
            alt="Master weaver hands guiding golden zari on a pit loom"
            className="w-full h-full object-cover"
          />
        </div>

        <RevealSection className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#E8E2D9] dark:border-[#2E2924] pt-14">
          <div>
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">01 · PATRONAGE</p>
            <h2 className="font-display text-2xl sm:text-3xl mb-3">Direct Guild Partnerships</h2>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
              Every loom commission and jewellery edition is co-developed directly with master artisan families, ensuring dignified multi-season livelihoods and creative authorship.
            </p>
          </div>
          <div>
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">02 · PROVENANCE</p>
            <h2 className="font-display text-2xl sm:text-3xl mb-3">Pure Natural Materials</h2>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
              We work exclusively with mulberry katan silk, hand-reeled Bhagalpur Tussar, GI-certified Pashmina, stone mineral pigments, and hallmarked precious metals.
            </p>
          </div>
          <div>
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">03 · PERMANENCE</p>
            <h2 className="font-display text-2xl sm:text-3xl mb-3">Heirloom Longevity</h2>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
              Rejecting seasonal excess, each piece is created to be draped, lived with, and passed across generations as an enduring witness to Indian craft.
            </p>
          </div>
        </RevealSection>

        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'craft-map' })}
            className="px-9 py-4 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] hover:bg-[#1A1816] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#1A1816] transition-colors cursor-pointer"
          >
            Explore the Craft Map
          </button>
        </div>
      </section>
    </div>
  );
};
