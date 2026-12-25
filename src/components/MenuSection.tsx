import { useState } from 'react';
import { RotateCcw, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../data/cafeData';
import { CafeImage } from './CafeImage';

interface MenuSectionProps {
  items: MenuItem[];
  cartCount: number;
  hasCustomPrices: boolean;
  onAddToCart: (id: number) => void;
  onUpdatePrice: (id: number, price: number) => void;
  onResetPrices: () => void;
  onOpenOrder: () => void;
}

export function MenuSection({
  items,
  cartCount,
  hasCustomPrices,
  onAddToCart,
  onUpdatePrice,
  onResetPrices,
  onOpenOrder,
}: MenuSectionProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftValue, setDraftValue] = useState('');

  const startEditing = (item: MenuItem) => {
    setEditingId(item.id);
    setDraftValue(String(item.price));
  };

  const commitEdit = (item: MenuItem) => {
    const parsed = parseInt(draftValue.replace(/\D/g, ''), 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      onUpdatePrice(item.id, parsed);
    }
    setEditingId(null);
  };

  return (
    <section className="bg-surface py-20 md:py-28" id="menu">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <div className="space-y-3">
            <p className="font-label-sm text-secondary uppercase tracking-widest">
              Curated Selection
            </p>
            <h2 className="font-headline-lg text-primary-container">Our Menu</h2>
            <p className="font-body-md text-on-surface-variant max-w-xl">
              Crafted to order. Click any price to customize it for your café demo, and add items
              to your order bag.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {hasCustomPrices && (
              <button
                type="button"
                onClick={onResetPrices}
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary-container font-label-lg px-3.5 py-2.5 rounded-lg hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset Prices</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2 border border-outline-variant text-primary-container font-label-lg px-5 py-2.5 rounded-lg hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="tabular-nums">View Order ({cartCount})</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-low rounded-xl overflow-hidden ambient-shadow ambient-shadow-hover hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="overflow-hidden bg-surface-container aspect-[4/3]">
                  <CafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <div className="flex justify-between items-baseline gap-3">
                    <h3 className="font-headline-sm text-primary-container">{item.name}</h3>
                    <div className="flex items-center font-title-md text-secondary shrink-0 tabular-nums">
                      <span>₹</span>
                      {editingId === item.id ? (
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label={`Edit price for ${item.name}`}
                          value={draftValue}
                          autoFocus
                          onChange={(e) => setDraftValue(e.target.value)}
                          onBlur={() => commitEdit(item)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.currentTarget.blur();
                            } else if (e.key === 'Escape') {
                              setEditingId(null);
                            }
                          }}
                          className="w-16 bg-surface border border-secondary rounded px-1.5 py-0.5 text-right font-title-md text-secondary tabular-nums focus:outline-none focus:ring-1 focus:ring-secondary"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEditing(item)}
                          title="Click to customize price"
                          className="px-1 rounded hover:bg-surface-container transition-colors cursor-text focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary tabular-nums"
                        >
                          {item.price}
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="font-body-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onAddToCart(item.id)}
                  className="w-full bg-secondary text-on-secondary font-label-lg py-2.5 rounded-lg hover:bg-on-secondary-container transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Add to Order
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
