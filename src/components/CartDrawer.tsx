import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    cartSummary,
    changeCartQty,
    removeFromCart,
    navigate,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setCartOpen]);

  return (
    <div
      aria-hidden={!isCartOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-500 ease-luxury ${
        isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-[#1A1816]/50 backdrop-blur-[2px]"
      />

      <aside
        aria-label="Shopping Bag"
        className={`absolute right-0 top-0 h-full w-[92vw] max-w-[440px] bg-[#FAF8F5] dark:bg-[#141210] text-[#1A1816] dark:text-[#FAF8F5] border-l border-[#E8E2D9] dark:border-[#2E2924] flex flex-col transition-transform duration-500 ease-luxury ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-16 lg:h-20 px-6 sm:px-8 border-b border-[#E8E2D9] dark:border-[#2E2924] flex items-center justify-between">
          <div>
            <p className="font-eyebrow text-[10px] text-[#C59B27]">ATELIER SELECTION</p>
            <h2 className="font-display text-2xl leading-tight">
              Shopping Bag <span className="text-base text-[#6B645C] dark:text-[#B3AAA0] tabular-nums">({cartSummary.itemCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 -mr-2 text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-3 bg-[#FFFFFF] dark:bg-[#1C1917] border-b border-[#E8E2D9] dark:border-[#2E2924] text-xs text-[#6B645C] dark:text-[#B3AAA0]">
          {cartSummary.subtotal === 0 ? (
            <span>Complimentary insured white-glove delivery on orders above ₹25,000.</span>
          ) : cartSummary.remainingForFreeShipping === 0 ? (
            <span className="text-[#1A1816] dark:text-[#FAF8F5]">
              Complimentary insured archival delivery unlocked.
            </span>
          ) : (
            <span>
              Add <strong className="tabular-nums text-[#1A1816] dark:text-[#FAF8F5]">{formatINR(cartSummary.remainingForFreeShipping)}</strong> more for complimentary insured delivery.
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {cartSummary.lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-9 h-9 text-[#C59B27] mb-4" strokeWidth={1.25} />
              <p className="font-display text-2xl text-[#1A1816] dark:text-[#FAF8F5]">
                Your bag is currently empty
              </p>
              <p className="text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-2 max-w-xs">
                Discover handwoven Banarasi drapes, Jaipur Jadau jewellery, and heirloom home linens.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', category: 'all' })}
                className="mt-7 px-7 py-3 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] hover:bg-[#1A1816] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#1A1816] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E8E2D9] dark:divide-[#2E2924]">
              {cartSummary.lines.map((line) => (
                <div key={`${line.productId}-${line.variantId}`} className="py-5 first:pt-0 flex gap-4">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', slug: line.product.slug })}
                    className="w-20 aspect-[3/4] bg-[#F1ECE4] dark:bg-[#1C1917] overflow-hidden shrink-0 cursor-pointer"
                  >
                    <SmartImage
                      src={line.product.images[0]}
                      alt={line.product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'product', slug: line.product.slug })}
                          className="text-left font-display text-lg leading-snug text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#9E7B1E] dark:hover:text-[#D4AF37] cursor-pointer"
                        >
                          {line.product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId, line.variantId)}
                          aria-label={`Remove ${line.product.name}`}
                          className="p-1 text-[#6B645C] dark:text-[#B3AAA0] hover:text-[#1A1816] dark:hover:text-[#FAF8F5] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-xs text-[#6B645C] dark:text-[#B3AAA0] mt-1">
                        {line.variantLabel}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-4">
                      <div className="inline-flex items-center border border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917]">
                        <button
                          type="button"
                          onClick={() => changeCartQty(line.productId, line.variantId, -1)}
                          aria-label={`Decrease quantity of ${line.product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.75} />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => changeCartQty(line.productId, line.variantId, 1)}
                          aria-label={`Increase quantity of ${line.product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1A1816] dark:text-[#FAF8F5] hover:text-[#C59B27] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.75} />
                        </button>
                      </div>

                      <span className="text-sm font-medium tabular-nums text-[#1A1816] dark:text-[#FAF8F5]">
                        {formatINR(line.lineTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartSummary.lines.length > 0 && (
          <div className="px-6 sm:px-8 py-6 border-t border-[#E8E2D9] dark:border-[#2E2924] bg-[#FFFFFF] dark:bg-[#1C1917] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#6B645C] dark:text-[#B3AAA0]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#1A1816] dark:text-[#FAF8F5] font-medium">
                  {formatINR(cartSummary.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#6B645C] dark:text-[#B3AAA0]">
                <span>Insured Atelier Delivery</span>
                <span className="tabular-nums">
                  {cartSummary.shipping === 0 ? 'Complimentary' : formatINR(cartSummary.shipping)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E8E2D9] dark:border-[#2E2924] flex items-center justify-between">
                <span className="font-display text-xl text-[#1A1816] dark:text-[#FAF8F5]">Estimated Total</span>
                <span className="font-display text-2xl tabular-nums text-[#1A1816] dark:text-[#FAF8F5]">
                  {formatINR(cartSummary.total)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate({ page: 'checkout' })}
                className="w-full py-3.5 bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] font-eyebrow text-[11px] hover:bg-[#9E7B1E] dark:hover:bg-[#D4AF37] dark:hover:text-[#141210] transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'cart' })}
                className="w-full py-3 border border-[#E8E2D9] dark:border-[#2E2924] font-eyebrow text-[11px] text-[#1A1816] dark:text-[#FAF8F5] hover:border-[#C59B27] transition-colors cursor-pointer"
              >
                View Full Shopping Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
