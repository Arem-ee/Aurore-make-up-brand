import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ProductCategory, ProductItem, PRODUCTS } from '../data/brandData';
import { ProductVesselVisual } from './ProductVesselVisual';

interface ProductCatalogProps {
  onAddToBag: (product: ProductItem) => void;
  onQuickView: (product: ProductItem) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Complexion',
  'Lips',
  'Cheeks',
  'Eyes',
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onAddToBag,
  onQuickView,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>(
    'All'
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleQuickAdd = (product: ProductItem) => {
    onAddToBag(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1440px] mx-auto"
    >
      {/* Minimalist Section Header & Clean Text Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E6E1D9]">
        <h2
          id="collection-heading"
          className="font-display text-3xl md:text-4xl font-light tracking-[-0.01em] text-[#161412]"
        >
          The Collection
        </h2>

        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="flex flex-wrap items-center gap-6"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`py-2 text-[13px] tracking-[0.04em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161412] ${
                  isSelected
                    ? 'border-[#161412] text-[#161412] font-medium'
                    : 'border-transparent text-[#6E6861] hover:text-[#161412]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Uniform Minimalist Product Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {visibleProducts.map((product) => {
          const defaultShade = product.shades[0];
          const isAdded = justAddedId === product.id;

          return (
            <article key={product.id} className="group flex flex-col">
              {/* Visual Pedestal */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#F1EDE6]">
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  aria-label={`Inspect ${product.name}`}
                  className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#161412]"
                >
                  <ProductVesselVisual
                    image={product.image}
                    shadeHex={defaultShade.hex}
                    productName={product.name}
                  />
                </button>

                {/* Quick Add action */}
                <button
                  type="button"
                  onClick={() => handleQuickAdd(product)}
                  className={`absolute bottom-4 right-4 z-20 px-4 py-2.5 text-[11px] tracking-[0.08em] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#161412] ${
                    isAdded
                      ? 'bg-[#161412] text-[#FAF8F5] opacity-100'
                      : 'bg-[#FAF8F5]/95 text-[#161412] border border-[#E6E1D9] opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 hover:bg-[#161412] hover:text-[#FAF8F5] hover:border-[#161412]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[2]" />
                      <span>Added</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>
              </div>

              {/* Clean Product Title + Price Row */}
              <div className="pt-4 flex items-baseline justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="text-left font-display text-[22px] leading-snug font-normal text-[#161412] hover:text-[#5C554E] transition-colors cursor-pointer"
                >
                  {product.name}
                </button>
                <span className="text-[15px] text-[#161412] tabular-nums shrink-0">
                  ${product.price}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
