import React, { useState } from 'react';
import { Check, Moon, Sun } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CONCIERGE_SECTIONS } from '../data/catalog';
import type { PolicySlug } from '../types';
import { formatINR } from '../utils/storeLogic';

interface CarePolicyPageProps {
  section?: PolicySlug;
}

const POLICY_NAV: Array<{ slug: PolicySlug; label: string }> = [
  { slug: 'customer-care', label: 'Customer Care' },
  { slug: 'faqs', label: 'FAQs' },
  { slug: 'international-shipping', label: 'International Shipping' },
  { slug: 'shipping-delivery', label: 'Shipping & Delivery' },
  { slug: 'returns', label: 'Returns' },
  { slug: 'privacy-policy', label: 'Privacy Policy' },
  { slug: 'terms-of-use', label: 'Terms of Use' },
  { slug: 'terms-of-sale', label: 'Terms of Sale' },
];

export const CarePolicyPage: React.FC<CarePolicyPageProps> = ({ section = 'customer-care' }) => {
  const { navigate, showToast } = useStore();
  const data = CONCIERGE_SECTIONS[section] ?? CONCIERGE_SECTIONS['customer-care'];

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setDispatched(true);
    showToast('Enquiry sent to Sakhi Saheli Client Care');
    setMessage('');
  };

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <section className="border-b border-[#E8E2D9] dark:border-[#2E2924] py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">{data.eyebrow}</p>
          <h1 className="font-display font-normal text-4xl sm:text-5xl text-[#1A1816] dark:text-[#FAF8F5]">
            {data.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#6B645C] dark:text-[#B3AAA0] max-w-2xl leading-relaxed">
            {data.intro}
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3">
          <p className="font-eyebrow text-[10px] text-[#C59B27] mb-4">CLIENT DIRECTORY</p>
          <nav className="flex flex-col divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
            {POLICY_NAV.map((item) => {
              const active = item.slug === section;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => navigate({ page: 'care', section: item.slug })}
                  className={`py-3 text-left text-sm transition-colors cursor-pointer ${
                    active
                      ? 'text-[#C59B27] font-medium'
                      : 'text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-10">
          <div className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] px-6 sm:px-10">
            {data.items.map((item) => (
              <div key={item.heading} className="py-7">
                <h2 className="font-display text-2xl sm:text-3xl text-[#1A1816] dark:text-[#FAF8F5]">
                  {item.heading}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#6B645C] dark:text-[#B3AAA0] leading-[1.8]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-6 sm:p-10">
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">DIRECT CORRESPONDENCE</p>
            <h2 className="font-display text-3xl text-[#1A1816] dark:text-[#FAF8F5]">
              Write to Atelier Client Care
            </h2>
            <p className="mt-2 text-sm text-[#6B645C] dark:text-[#B3AAA0]">
              Or call our complimentary concierge line on{' '}
              <span className="text-[#1A1816] dark:text-[#FAF8F5] font-medium tabular-nums">1800-891-1611</span>.
            </p>

            {dispatched ? (
              <div className="mt-6 p-5 bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] flex items-center gap-3 text-sm">
                <Check className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>Your message has been logged with our client advisor team.</span>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full Name"
                    aria-label="Full Name"
                    className="px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                  />
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may our atelier assist you?"
                  aria-label="How may our atelier assist you?"
                  className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27] resize-none"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors cursor-pointer"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AccountPage: React.FC = () => {
  const { account, updateAccount, orders, wishlist, navigate, theme, toggleTheme, showToast } = useStore();
  const [name, setName] = useState(account.name);
  const [phone, setPhone] = useState(account.phone);
  const [city, setCity] = useState(account.city);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAccount({ name, phone, city });
    showToast('Patron profile updated');
  };

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8E2D9] dark:border-[#2E2924]">
          <div>
            <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">PATRON ARCHIVE</p>
            <h1 className="font-display font-normal text-4xl sm:text-5xl text-[#1A1816] dark:text-[#FAF8F5]">
              {account.name}
            </h1>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-1">{account.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] font-eyebrow text-[10px] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Moon className="w-3.5 h-3.5 text-[#C59B27]" />}
              <span>{theme === 'dark' ? 'Alabaster Light' : 'Obsidian Dark'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              className="px-4 py-2.5 border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] font-eyebrow text-[10px] cursor-pointer"
            >
              Saved ({wishlist.length})
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-6 sm:p-8">
            <h2 className="font-display text-2xl mb-5">Personal Details</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label htmlFor="acc-name" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-1.5">
                  Patron Name
                </label>
                <input
                  id="acc-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                />
              </div>
              <div>
                <label htmlFor="acc-phone" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-1.5">
                  Telephone
                </label>
                <input
                  id="acc-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                />
              </div>
              <div>
                <label htmlFor="acc-city" className="block font-eyebrow text-[10px] text-[#6B645C] dark:text-[#B3AAA0] mb-1.5">
                  City of Residence
                </label>
                <input
                  id="acc-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] transition-colors cursor-pointer"
              >
                Save Preferences
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-6 sm:p-8">
            <h2 className="font-display text-2xl mb-5">Order Archive</h2>
            {orders.length === 0 ? (
              <div className="py-12 text-center border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FAF8F5] dark:bg-[#141210] px-6">
                <p className="font-display text-2xl">No archival orders yet</p>
                <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-2">
                  Completed atelier orders and provenance dossiers will appear here.
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: 'all' })}
                  className="mt-6 px-7 py-3 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
                {orders.map((order) => (
                  <div key={order.id} className="py-5 first:pt-0 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-xl">{order.id}</span>
                      <span className="font-eyebrow text-[10px] text-[#C59B27]">{order.status}</span>
                    </div>
                    <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0]">
                      {order.date} · {order.items.length} {order.items.length === 1 ? 'Creation' : 'Creations'} · {order.city}
                    </p>
                    <p className="text-sm font-medium tabular-nums">{formatINR(order.total)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
