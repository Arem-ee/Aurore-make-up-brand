import React from 'react';
import { X } from 'lucide-react';
import { ProductItem } from '../data/brandData';
import { ProductVesselVisual } from './ProductVesselVisual';

interface ProductQuickViewProps {
  product: ProductItem | null;
  onAddToBag: (product: ProductItem) => void;
  onClose: () => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onAddToBag,
  onClose,
}) => {
  if (!product) return null;

  const defaultShade = product.shades[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#161412]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF8F5] border border-[#E6E1D9] grid grid-cols-1 md:grid-cols-2 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center text-[#5C554E] hover:text-[#161412] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {/* Visual Frame */}
        <div className="aspect-square md:aspect-auto md:min-h-[420px] bg-[#F1EDE6]">
          <ProductVesselVisual
            image={product.image}
            shadeHex={defaultShade.hex}
            productName={product.name}
          />
        </div>

        {/* Contiguous Purchase Module */}
        <div className="p-8 md:p-10 flex flex-col justify-between gap-8">
          <div>
            <h3
              id="quick-view-title"
              className="font-display text-3xl font-normal text-[#161412] leading-tight"
            >
              {product.name}
            </h3>

            <p className="mt-2.5 text-[17px] text-[#161412] tabular-nums">
              ${product.price} · {product.volume}
            </p>

            <p className="mt-5 text-[14px] leading-relaxed text-[#5C554E]">
              {product.note}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToBag(product);
              onClose();
            }}
            className="w-full py-3.5 px-6 bg-[#161412] text-[#FAF8F5] text-[12px] tracking-[0.1em] hover:bg-[#2B2622] transition-colors duration-150 cursor-pointer"
          >
            Add to Bag — ${product.price}
          </button>
        </div>
      </div>
    </div>
  );
};
