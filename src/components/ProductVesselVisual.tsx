import React, { useState } from 'react';

interface ProductVesselVisualProps {
  image: string;
  shadeHex: string;
  productName: string;
}

export const ProductVesselVisual: React.FC<ProductVesselVisualProps> = ({
  image,
  shadeHex,
  productName,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F1EDE6]">
      {!hasError ? (
        <img
          src={image}
          alt={productName}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F5EFE8] to-[#E6DDD1]"
          aria-label={productName}
        >
          <span
            className="w-12 h-12 rounded-full border border-black/10"
            style={{ backgroundColor: shadeHex }}
          />
        </div>
      )}
    </div>
  );
};
