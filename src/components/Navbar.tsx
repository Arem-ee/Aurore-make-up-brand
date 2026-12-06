import React from 'react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ bagCount, onOpenBag }) => {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FFF9FB]/92 backdrop-blur-md border-b border-[#F5D6E1]">
      <div className="max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="font-display text-2xl tracking-[0.18em] font-normal text-[#161412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161412]"
        >
          AURORE
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.04em] text-[#5C554E]"
        >
          <a
            href="#hero"
            className="hover:text-[#161412] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            The Looks
          </a>
          <a
            href="#collection"
            className="hover:text-[#161412] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Collection
          </a>
          <a
            href="#consultations"
            className="hover:text-[#161412] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Consultations
          </a>
          <button
            type="button"
            onClick={onOpenBag}
            className="hover:text-[#161412] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161412]"
          >
            Bag ({bagCount})
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="md:hidden text-[13px] text-[#161412] whitespace-nowrap shrink-0 tabular-nums py-2 px-2 cursor-pointer"
          >
            Bag ({bagCount})
          </button>
          <a
            href="#consultations"
            className="px-5 py-2.5 text-[12px] tracking-[0.08em] text-[#FAF8F5] bg-[#161412] hover:bg-[#2B2622] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161412]"
          >
            Book Session
          </a>
        </div>
      </div>
    </header>
  );
};
