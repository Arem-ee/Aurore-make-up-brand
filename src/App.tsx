import { useState } from 'react';
import { BagDrawer, BagLineItem } from './components/BagDrawer';
import { ConsultationBooking } from './components/ConsultationBooking';
import { Footer } from './components/Footer';
import { HeroShowcase } from './components/HeroShowcase';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductQuickView } from './components/ProductQuickView';
import { ProductItem, PRODUCTS } from './data/brandData';

export default function App() {
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (product: ProductItem) => {
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + 1,
        };
        return next;
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsBagOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleShopLook = (productId: string) => {
    const target = PRODUCTS.find((p) => p.id === productId);
    if (target) {
      setQuickViewProduct(target);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#161412] flex flex-col">
      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        <HeroShowcase onShopLook={(productId) => handleShopLook(productId)} />

        <ProductCatalog
          onAddToBag={handleAddToBag}
          onQuickView={(product) => setQuickViewProduct(product)}
        />

        <ConsultationBooking />
      </main>

      <Footer />

      <ProductQuickView
        product={quickViewProduct}
        onAddToBag={handleAddToBag}
        onClose={() => setQuickViewProduct(null)}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
