import React, { useState } from 'react';
import { Check, Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import type { OrderRecord } from '../types';
import { formatINR } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export const WishlistPage: React.FC = () => {
  const { wishlist, navigate } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="font-eyebrow text-[11px] text-[#C59B27] mb-3">PERSONAL CURATION</p>
          <h1 className="font-display font-normal text-4xl sm:text-5xl text-[#1A1816] dark:text-[#FAF8F5]">
            Saved Creations
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] px-6 max-w-2xl mx-auto">
            <p className="font-display text-3xl">Your wishlist is serene and empty</p>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-2">
              Curate your favourite sarees, jewellery, and objects as you explore the archive.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', category: 'all' })}
              className="mt-7 px-8 py-3.5 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const CartPage: React.FC = () => {
  const { cartSummary, changeCartQty, removeFromCart, navigate } = useStore();

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 py-12">
        <div className="pb-8 border-b border-[#E8E2D9] dark:border-[#2E2924]">
          <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">ATELIER BAG</p>
          <h1 className="font-display font-normal text-4xl sm:text-5xl text-[#1A1816] dark:text-[#FAF8F5]">
            Shopping Bag
          </h1>
        </div>

        {cartSummary.lines.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl">Your shopping bag is empty</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', category: 'all' })}
              className="mt-7 px-8 py-3.5 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] cursor-pointer"
            >
              Return to Collections
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
              {cartSummary.lines.map((line) => (
                <div key={`${line.productId}-${line.variantId}`} className="py-6 first:pt-0 flex gap-5 sm:gap-7">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', slug: line.product.slug })}
                    className="w-24 sm:w-28 aspect-[3/4] overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917] shrink-0 cursor-pointer"
                  >
                    <SmartImage src={line.product.images[0]} alt={line.product.name} className="w-full h-full object-cover" />
                  </button>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-eyebrow text-[10px] text-[#C59B27]">{line.product.origin}</p>
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', slug: line.product.slug })}
                        className="text-left font-display text-xl sm:text-2xl mt-0.5 hover:text-[#9E7B1E] cursor-pointer"
                      >
                        {line.product.name}
                      </button>
                      <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0] mt-1">{line.variantLabel}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                      <div className="inline-flex items-center border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917]">
                        <button
                          type="button"
                          onClick={() => changeCartQty(line.productId, line.variantId, -1)}
                          aria-label={`Decrease quantity of ${line.product.name}`}
                          className="w-9 h-9 flex items-center justify-center hover:text-[#C59B27] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-xs tabular-nums">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => changeCartQty(line.productId, line.variantId, 1)}
                          aria-label={`Increase quantity of ${line.product.name}`}
                          className="w-9 h-9 flex items-center justify-center hover:text-[#C59B27] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-5">
                        <span className="text-base tabular-nums font-medium">{formatINR(line.lineTotal)}</span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId, line.variantId)}
                          aria-label={`Remove ${line.product.name}`}
                          className="text-[#6B645C] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-7 h-fit space-y-5">
              <h2 className="font-display text-2xl">Order Summary</h2>
              <div className="space-y-3 text-sm border-b border-[#E8E2D9] dark:border-[#2E2924] pb-5">
                <div className="flex justify-between text-[#6B645C] dark:text-[#B3AAA0]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#1A1816] dark:text-[#FAF8F5]">{formatINR(cartSummary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6B645C] dark:text-[#B3AAA0]">
                  <span>Insured Delivery</span>
                  <span className="tabular-nums">
                    {cartSummary.shipping === 0 ? 'Complimentary' : formatINR(cartSummary.shipping)}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-display text-xl">Total</span>
                <span className="font-display text-3xl tabular-nums">{formatINR(cartSummary.total)}</span>
              </div>
              <button
                type="button"
                onClick={() => navigate({ page: 'checkout' })}
                className="w-full py-4 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export const CheckoutPage: React.FC = () => {
  const { cartSummary, account, placeOrder, navigate } = useStore();
  const [customerName, setCustomerName] = useState(account.name);
  const [customerEmail, setCustomerEmail] = useState(account.email);
  const [customerPhone, setCustomerPhone] = useState(account.phone);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(account.city);
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('upi');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<OrderRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setError('Please complete all required delivery details to confirm your atelier dispatch.');
      return;
    }
    setError('');
    const record = placeOrder({
      items: cartSummary.lines.map((l) => ({
        productId: l.productId,
        name: l.product.name,
        variantLabel: l.variantLabel,
        quantity: l.quantity,
        unitPrice: l.unitPrice,
        image: l.product.images[0],
      })),
      subtotal: cartSummary.subtotal,
      shipping: cartSummary.shipping,
      total: cartSummary.total,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
    });
    setConfirmed(record);
  };

  if (confirmed) {
    return (
      <div className="pt-24 lg:pt-28 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
        <div className="max-w-2xl mx-auto px-5 sm:px-8">
          <div className="bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-8 sm:p-12 text-center space-y-5">
            <div className="w-12 h-12 mx-auto rounded-full border border-[#C59B27] flex items-center justify-center text-[#C59B27]">
              <Check className="w-5 h-5" />
            </div>
            <p className="font-eyebrow text-[11px] text-[#C59B27]">ORDER CONFIRMED</p>
            <h1 className="font-display font-normal text-4xl text-[#1A1816] dark:text-[#FAF8F5]">
              Order {confirmed.id} Confirmed
            </h1>
            <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] leading-relaxed">
              {confirmed.status}. Your provenance card and insured courier dossier have been dispatched to {confirmed.customerEmail}.
            </p>
            <div className="border-y border-[#E8E2D9] dark:border-[#2E2924] py-4 text-sm flex justify-between">
              <span className="text-[#6B645C] dark:text-[#B3AAA0]">Total Settled</span>
              <span className="font-display text-2xl tabular-nums">{formatINR(confirmed.total)}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'account' })}
                className="px-7 py-3 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] cursor-pointer"
              >
                View Order Archive
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="px-7 py-3 border border-[#E8E2D9] dark:border-[#2E2924] font-eyebrow text-[11px] cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 pb-24 bg-[#FAF8F5] dark:bg-[#141210] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 py-12">
        <div className="pb-8 border-b border-[#E8E2D9] dark:border-[#2E2924]">
          <p className="font-eyebrow text-[11px] text-[#C59B27] mb-2">PRIVATE DISPATCH</p>
          <h1 className="font-display font-normal text-4xl sm:text-5xl">Atelier Checkout</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-6 sm:p-10">
            <h2 className="font-display text-2xl">Delivery Details</h2>
            {error && (
              <p role="alert" className="text-xs text-[#9E3B2E] dark:text-[#E7A295]">
                {error}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name *"
                aria-label="Full Name"
                className="px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
              />
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email Address *"
                aria-label="Email Address"
                className="px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
              />
            </div>
            <input
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Telephone Number *"
              aria-label="Telephone Number"
              className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
            />
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street Address & Residence *"
              aria-label="Street Address"
              className="w-full px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City *"
                aria-label="City"
                className="px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
              />
              <input
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="PIN / Postal Code *"
                aria-label="Postal Code"
                className="px-4 py-3 text-sm bg-[#FAF8F5] dark:bg-[#141210] border border-[#E8E2D9] dark:border-[#2E2924] focus:outline-none focus:border-[#C59B27]"
              />
            </div>

            <div className="pt-4 border-t border-[#E8E2D9] dark:border-[#2E2924]">
              <h3 className="font-eyebrow text-[11px] text-[#C59B27] mb-3">SETTLEMENT METHOD</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'upi', label: 'UPI / Instant' },
                  { id: 'card', label: 'Credit / Debit' },
                  { id: 'cod', label: 'Cash on Delivery' },
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as 'card' | 'upi' | 'cod')}
                    className={`py-3 px-2 text-xs border transition-colors cursor-pointer ${
                      paymentMethod === method.id
                        ? 'border-[#C59B27] bg-[#FAF8F5] dark:bg-[#141210] text-[#1A1816] dark:text-[#FAF8F5]'
                        : 'border-[#E8E2D9] dark:border-[#2E2924] text-[#6B645C] dark:text-[#B3AAA0]'
                    }`}
                  >
                    {method.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1C1917] border border-[#E8E2D9] dark:border-[#2E2924] p-6 sm:p-10 h-fit space-y-6">
            <h2 className="font-display text-2xl">Atelier Summary</h2>
            <div className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
              {cartSummary.lines.map((line) => (
                <div key={`${line.productId}-${line.variantId}`} className="py-3 flex justify-between gap-4 text-sm">
                  <div>
                    <p className="font-display text-lg leading-snug">{line.product.name}</p>
                    <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0]">
                      {line.variantLabel} × {line.quantity}
                    </p>
                  </div>
                  <span className="tabular-nums shrink-0">{formatINR(line.lineTotal)}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-[#E8E2D9] dark:border-[#2E2924] space-y-2 text-sm">
              <div className="flex justify-between text-[#6B645C] dark:text-[#B3AAA0]">
                <span>Insured Transit</span>
                <span>{cartSummary.shipping === 0 ? 'Complimentary' : formatINR(cartSummary.shipping)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <span className="font-display text-xl">Total Payable</span>
                <span className="font-display text-3xl tabular-nums">{formatINR(cartSummary.total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={cartSummary.lines.length === 0}
              className="w-full py-4 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors disabled:opacity-40 cursor-pointer"
            >
              Confirm Atelier Order
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
};
