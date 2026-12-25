import { useEffect } from 'react';
import { CheckCircle2, Minus, Plus, X } from 'lucide-react';
import { MenuItem } from '../data/cafeData';

interface OrderDrawerProps {
  isOpen: boolean;
  items: MenuItem[];
  cart: Record<number, number>;
  orderConfirmedRef: string | null;
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onPlaceOrder: () => void;
}

export function OrderDrawer({
  isOpen,
  items,
  cart,
  orderConfirmedRef,
  onClose,
  onUpdateQty,
  onPlaceOrder,
}: OrderDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const item = items.find((m) => m.id === Number(id));
      return item && qty > 0 ? { item, qty } : null;
    })
    .filter((entry): entry is { item: MenuItem; qty: number } => entry !== null);

  const total = cartEntries.reduce((sum, { item, qty }) => sum + item.price * qty, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Order"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-primary/30 backdrop-blur-sm transition-opacity"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-surface shadow-2xl flex flex-col justify-between p-6 md:p-8 overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-outline-variant/40">
            <div>
              <p className="font-label-sm text-secondary uppercase tracking-widest">
                Online Ordering Demo
              </p>
              <h3 className="font-headline-sm text-primary-container">Your Order</h3>
            </div>
            <button
              type="button"
              aria-label="Close order drawer"
              onClick={onClose}
              className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="py-6 space-y-4">
            {cartEntries.length === 0 ? (
              <p className="font-body-sm text-on-surface-variant text-center py-8">
                Your order bag is empty. Add items from our menu.
              </p>
            ) : (
              cartEntries.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 bg-surface-container-low p-4 rounded-xl"
                >
                  <div>
                    <p className="font-title-md text-primary-container">{item.name}</p>
                    <p className="font-body-sm text-on-surface-variant tabular-nums">
                      ₹{item.price} × {qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={`Remove one ${item.name}`}
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-primary-container hover:bg-surface-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="font-label-lg w-5 text-center tabular-nums">{qty}</span>
                    <button
                      type="button"
                      aria-label={`Add one ${item.name}`}
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-primary-container hover:bg-surface-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/40 space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-title-md text-on-surface-variant">Total</span>
            <span className="font-headline-sm text-primary-container tabular-nums">₹{total}</span>
          </div>

          <button
            type="button"
            disabled={cartEntries.length === 0}
            onClick={onPlaceOrder}
            className="w-full bg-secondary text-on-secondary font-label-lg py-3.5 rounded-lg hover:bg-on-secondary-container transition-all duration-200 active:scale-95 ambient-shadow disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Place Demo Order
          </button>

          {orderConfirmedRef && (
            <div
              role="status"
              aria-live="polite"
              className="bg-surface-container-low p-4 rounded-lg flex items-start gap-3"
            >
              <CheckCircle2
                className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-title-md text-primary-container">Order Received!</p>
                <p className="font-body-sm text-on-surface-variant tabular-nums">
                  Order #{orderConfirmedRef} confirmed. Thank you for testing the Adoni Brew Café
                  online ordering demo.
                </p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
