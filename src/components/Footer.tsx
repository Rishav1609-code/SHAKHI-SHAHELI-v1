import React, { useState } from 'react';
import { Check, Send, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SakhiEmblem, SakhiWordmark } from './CraftMotifs';
import { RevealSection } from './RevealSection';

export const Footer: React.FC = () => {
  const { navigate, isConciergeOpen, setConciergeOpen, showToast } = useStore();
  const [conciergeName, setConciergeName] = useState('');
  const [conciergeMsg, setConciergeMsg] = useState('');
  const [sentNote, setSentNote] = useState(false);

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!conciergeMsg.trim()) return;
    setSentNote(true);
    showToast('Atelier Concierge received your message');
    setConciergeMsg('');
  };

  return (
    <>
      <footer className="bg-[#FAF8F5] dark:bg-[#141210] text-[#1A1816] dark:text-[#FAF8F5] border-t border-[#E8E2D9] dark:border-[#2E2924]">
        <RevealSection className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 sm:pt-20 pb-12">
          {/* Brand Emblem + Calligraphic Wordmark + Tagline */}
          <div className="flex flex-col items-center text-center pb-14 border-b border-[#E8E2D9] dark:border-[#2E2924]">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              aria-label="Sakhi Saheli home"
              className="flex flex-col items-center gap-3.5 text-[#C59B27] dark:text-[#D4AF37] cursor-pointer group"
            >
              <SakhiEmblem className="w-24 h-24 sm:w-28 sm:h-28 transition-transform duration-500 ease-luxury group-hover:scale-105" />
              <SakhiWordmark className="h-8 sm:h-10 w-auto" />
            </button>
            <p className="font-display italic text-lg sm:text-xl text-[#6B645C] dark:text-[#B3AAA0] mt-3">
              The Heart &amp; Craft of India
            </p>
          </div>

          {/* 3-Column Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 py-14 border-b border-[#E8E2D9] dark:border-[#2E2924] max-w-5xl mx-auto">
            <div>
              <h3 className="font-eyebrow text-[11px] text-[#C59B27] mb-5">Quick Links</h3>
              <ul className="space-y-3 text-sm text-[#6B645C] dark:text-[#B3AAA0]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'collaborations' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Exclusively Made For You
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'bespoke' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Bespoke
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'craft-map' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Craft Map
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'about' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-eyebrow text-[11px] text-[#C59B27] mb-5">Company</h3>
              <ul className="space-y-3 text-sm text-[#6B645C] dark:text-[#B3AAA0]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'privacy-policy' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'terms-of-use' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Terms of Use
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'terms-of-sale' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Terms of Sale
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'shipping-delivery' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Shipping &amp; Delivery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'returns' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Returns
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-eyebrow text-[11px] text-[#C59B27] mb-5">Help</h3>
              <ul className="space-y-3 text-sm text-[#6B645C] dark:text-[#B3AAA0]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'customer-care' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Customer Care
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'faqs' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'care', section: 'international-shipping' })}
                    className="hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    International Shipping
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Concierge Enquiry Strip & Copyright */}
          <div className="pt-10 flex flex-col items-center text-center gap-4">
            <p className="text-xs sm:text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
              <span className="font-eyebrow text-[11px] text-[#C59B27] mr-2">FOR ENQUIRIES:</span>
              Call us on{' '}
              <a
                href="tel:18008911611"
                className="text-[#1A1816] dark:text-[#FAF8F5] underline underline-offset-4 decoration-[#C59B27]/60 hover:text-[#9E7B1E] dark:hover:text-[#D4AF37] tabular-nums"
              >
                1800-891-1611
              </a>{' '}
              or{' '}
              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className="text-[#1A1816] dark:text-[#FAF8F5] underline underline-offset-4 decoration-[#C59B27]/60 hover:text-[#9E7B1E] dark:hover:text-[#D4AF37] cursor-pointer"
              >
                write to us
              </button>
            </p>
            <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0]">
              © 2026 Sakhi Saheli / All rights reserved
            </p>
          </div>
        </RevealSection>
      </footer>

      {/* Floating Bottom-Right WhatsApp Concierge Badge */}
      <button
        type="button"
        onClick={() => {
          setSentNote(false);
          setConciergeOpen(!isConciergeOpen);
        }}
        aria-label="Open WhatsApp Atelier Concierge"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 w-13 h-13 rounded-full bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] shadow-[0_10px_30px_rgba(26,24,22,0.16)] flex items-center justify-center hover:scale-105 transition-transform duration-300 ease-luxury cursor-pointer"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M16 3C8.832 3 3 8.832 3 16C3 18.426 3.668 20.764 4.929 22.801L3.25 28.75L9.365 27.144C11.334 28.257 13.606 28.898 16 28.898C23.168 28.898 29 23.066 29 15.898C29 8.832 23.168 3 16 3Z"
            fill="#25D366"
          />
          <path
            d="M22.24 19.38C21.95 19.23 20.51 18.52 20.24 18.42C19.97 18.32 19.78 18.27 19.58 18.57C19.38 18.87 18.82 19.53 18.65 19.72C18.48 19.92 18.31 19.94 18.02 19.79C17.73 19.64 16.79 19.34 15.67 18.34C14.8 17.56 14.21 16.61 14.04 16.31C13.87 16.02 14.02 15.86 14.17 15.71C14.3 15.58 14.46 15.37 14.61 15.2C14.76 15.03 14.81 14.9 14.91 14.71C15.01 14.51 14.96 14.34 14.89 14.19C14.81 14.04 14.23 12.6 13.99 12.01C13.75 11.44 13.51 11.52 13.33 11.51C13.16 11.5 12.96 11.5 12.77 11.5C12.57 11.5 12.25 11.57 11.98 11.87C11.71 12.17 10.95 12.88 10.95 14.32C10.95 15.76 12 17.16 12.15 17.35C12.3 17.55 14.21 20.5 17.14 21.77C17.84 22.07 18.38 22.25 18.81 22.39C19.51 22.61 20.15 22.58 20.65 22.51C21.21 22.43 22.38 21.8 22.63 21.11C22.87 20.43 22.87 19.84 22.8 19.72C22.73 19.59 22.53 19.52 22.24 19.38Z"
            fill="#FFFFFF"
          />
        </svg>
      </button>

      {/* Slide-Up WhatsApp / Atelier Concierge Panel (Inline — not a blocking modal) */}
      {isConciergeOpen && (
        <aside
          aria-label="Sakhi Saheli Atelier Concierge"
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-7 z-40 w-[calc(100vw-2rem)] max-w-[360px] bg-[#FFFFFF] dark:bg-[#1C1917] text-[#1A1816] dark:text-[#FAF8F5] border border-[#E8E2D9] dark:border-[#2E2924] shadow-[0_20px_50px_rgba(26,24,22,0.18)]"
        >
          <div className="px-5 py-4 border-b border-[#E8E2D9] dark:border-[#2E2924] flex items-center justify-between bg-[#FAF8F5] dark:bg-[#141210]">
            <div>
              <p className="font-eyebrow text-[10px] text-[#C59B27]">WHATSAPP CONCIERGE</p>
              <p className="font-display text-lg">Sakhi Saheli Client Advisor</p>
            </div>
            <button
              type="button"
              onClick={() => setConciergeOpen(false)}
              aria-label="Close concierge panel"
              className="p-1 text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-xs leading-relaxed text-[#6B645C] dark:text-[#B3AAA0]">
              Connect with our private stylists for Banarasi saree consultations, bespoke bridal fittings, or call{' '}
              <span className="text-[#1A1816] dark:text-[#FAF8F5] font-medium tabular-nums">1800-891-1611</span>.
            </p>

            {sentNote ? (
              <div className="p-4 border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FAF8F5] dark:bg-[#141210] space-y-2">
                <div className="flex items-center gap-2 text-[#25D366] text-xs font-medium">
                  <Check className="w-4 h-4" />
                  <span>Enquiry dispatched to Atelier Concierge</span>
                </div>
                <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0]">
                  A client advisor will respond shortly with curated recommendations.
                </p>
                <button
                  type="button"
                  onClick={() => setSentNote(false)}
                  className="font-eyebrow text-[10px] text-[#C59B27] hover:text-[#9E7B1E] pt-1 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleConciergeSubmit} className="space-y-3">
                <div>
                  <label htmlFor="concierge-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="concierge-name"
                    type="text"
                    value={conciergeName}
                    onChange={(e) => setConciergeName(e.target.value)}
                    placeholder="Your name (optional)"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] text-[#1A1816] dark:text-[#FAF8F5] placeholder:text-[#6B645C]/70 focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
                <div>
                  <label htmlFor="concierge-msg" className="sr-only">
                    How may our atelier assist you?
                  </label>
                  <textarea
                    id="concierge-msg"
                    rows={3}
                    required
                    value={conciergeMsg}
                    onChange={(e) => setConciergeMsg(e.target.value)}
                    placeholder="Ask about a weave, bridal consultation, or international delivery..."
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] text-[#1A1816] dark:text-[#FAF8F5] placeholder:text-[#6B645C]/70 focus:outline-none focus:border-[#C59B27] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[10px] inline-flex items-center justify-center gap-2 hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Message Concierge</span>
                </button>
              </form>
            )}
          </div>
        </aside>
      )}
    </>
  );
};
