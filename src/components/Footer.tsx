import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E6E1D9] bg-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#6E6861]">
        <span className="font-display text-lg tracking-[0.18em] text-[#161412]">
          AURORE
        </span>
        <div className="flex items-center gap-6">
          <a href="#hero" className="hover:text-[#161412] transition-colors">
            The Looks
          </a>
          <a
            href="#collection"
            className="hover:text-[#161412] transition-colors"
          >
            Collection
          </a>
          <a
            href="#consultations"
            className="hover:text-[#161412] transition-colors"
          >
            Consultations
          </a>
        </div>
        <span className="tabular-nums">© 2026 AURORE</span>
      </div>
    </footer>
  );
};
