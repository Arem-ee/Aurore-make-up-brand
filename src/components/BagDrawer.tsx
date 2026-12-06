import React, { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { ProductItem } from '../data/brandData';

export interface BagLineItem {
  product: ProductItem;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onClearBag,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'details' | 'done'>(
    'bag'
  );
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 100;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    const code = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(code);
    setCheckoutStep('done');
    onClearBag();
  };

  const handleCloseDrawer = () => {
    if (checkoutStep === 'done') {
      setCheckoutStep('bag');
      setClientName('');
      setClientEmail('');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161412]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md h-full bg-[#FAF8F5] border-l border-[#E6E1D9] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6E1D9] flex items-center justify-between">
          <h2 className="font-display text-2xl font-normal text-[#161412]">
            {checkoutStep === 'done' ? 'Order Confirmed' : 'Your Bag'}
          </h2>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center text-[#5C554E] hover:text-[#161412] cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkoutStep === 'done' ? (
            <div className="py-12 text-center">
              <p className="text-[12px] text-[#756E66] tabular-nums">
                {orderNumber}
              </p>
              <p className="mt-3 font-display text-3xl font-normal text-[#161412]">
                Thank you, {clientName}.
              </p>
              <p className="mt-3 text-[14px] text-[#5C554E]">
                Dispatch confirmation sent to {clientEmail}.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-8 px-7 py-3 bg-[#161412] text-[#FAF8F5] text-[12px] tracking-[0.08em] cursor-pointer"
              >
                Continue
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#161412]">
                Your bag is empty.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-6 text-[13px] underline underline-offset-8 text-[#5C554E] hover:text-[#161412] cursor-pointer"
              >
                Return to Collection
              </button>
            </div>
          ) : checkoutStep === 'details' ? (
            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-5"
            >
              <div className="pb-4 border-b border-[#E6E1D9] flex items-center justify-between text-[13px]">
                <span className="text-[#5C554E]">Order Total</span>
                <span className="text-[#161412] font-medium tabular-nums">
                  ${subtotal}
                </span>
              </div>

              <div>
                <label
                  htmlFor="bag-name"
                  className="block text-[12px] text-[#5C554E] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="bag-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Camille Laurent"
                  className="w-full px-4 py-3 bg-white border border-[#E6E1D9] text-[14px] text-[#161412] focus:outline-none focus:border-[#161412]"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-email"
                  className="block text-[12px] text-[#5C554E] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="bag-email"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="camille@example.com"
                  className="w-full px-4 py-3 bg-white border border-[#E6E1D9] text-[14px] text-[#161412] focus:outline-none focus:border-[#161412]"
                />
              </div>

              <button
                type="button"
                onClick={() => setCheckoutStep('bag')}
                className="text-[12px] text-[#6E6861] underline underline-offset-4 hover:text-[#161412] cursor-pointer"
              >
                Back to items
              </button>
            </form>
          ) : (
            <div>
              {/* Complimentary Delivery Progress */}
              <div className="pb-5 mb-6 border-b border-[#E6E1D9]">
                <p className="text-[12px] text-[#5C554E] tabular-nums">
                  {remainingForFree === 0
                    ? 'Complimentary express delivery unlocked.'
                    : `Add $${remainingForFree} for complimentary express delivery.`}
                </p>
                <div className="mt-2.5 h-[2px] w-full bg-[#E6E1D9] overflow-hidden">
                  <div
                    className="h-full bg-[#161412] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotal / freeShippingThreshold) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#E6E1D9]">
                {items.map((item) => (
                  <li
                    key={item.product.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover shrink-0 bg-[#F1EDE6]"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-[19px] text-[#161412] truncate">
                          {item.product.name}
                        </p>
                        <p className="text-[12px] text-[#6E6861] tabular-nums">
                          {item.product.volume} · ${item.product.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center border border-[#E6E1D9] shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#5C554E] hover:text-[#161412] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-[12px] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#5C554E] hover:text-[#161412] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        {checkoutStep !== 'done' && items.length > 0 && (
          <div className="p-6 border-t border-[#E6E1D9] bg-[#FAF8F5]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] text-[#5C554E]">Subtotal</span>
              <span className="text-[16px] font-medium text-[#161412] tabular-nums">
                ${subtotal}
              </span>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('details')}
                className="w-full py-3.5 bg-[#161412] text-[#FAF8F5] text-[12px] tracking-[0.1em] hover:bg-[#2B2622] transition-colors cursor-pointer"
              >
                Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3.5 bg-[#161412] text-[#FAF8F5] text-[12px] tracking-[0.1em] hover:bg-[#2B2622] transition-colors cursor-pointer"
              >
                Complete Order
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
