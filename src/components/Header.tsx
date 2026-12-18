import { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { TorchlineMark } from './TorchlineLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export function Header({ cartCount, onOpenCart, onOpenOrders }: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <>
      {bannerVisible && (
        <div className="w-full bg-[#111317] text-[#E6E8EB] text-xs border-b border-white/10">
          <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-9 flex items-center justify-between gap-4">
            <p className="truncate tracking-wide">
              Free US ground shipping over <span className="font-mono tabular-nums text-white">$149</span>
              <span className="mx-2 text-white/35" aria-hidden="true">·</span>
              Same-day dispatch from Detroit, Dallas &amp; Reno before 3 PM CT
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              className="p-1 text-white/60 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B] rounded"
              aria-label="Dismiss shipping announcement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 w-full bg-[#F4F5F6]/95 backdrop-blur-md border-b border-[#D4D7DC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand mark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#111317] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B] rounded"
          >
            <TorchlineMark className="w-6 h-6 shrink-0" markColor="#111317" accentColor="#C83E2B" />
            <span className="font-display text-lg font-extrabold tracking-[0.06em]">
              TORCHLINE
            </span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525866]"
            aria-label="Primary navigation"
          >
            <a
              href="#fitment"
              className="hover:text-[#111317] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Fitment
            </a>
            <a
              href="#catalog"
              className="hover:text-[#111317] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Catalog
            </a>
            <a
              href="#heritage"
              className="hover:text-[#111317] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Heritage
            </a>
            <button
              type="button"
              onClick={onOpenOrders}
              className="hover:text-[#111317] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline cursor-pointer"
            >
              Orders
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#111317] hover:bg-[#C83E2B] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B] focus-visible:ring-offset-2"
              aria-label={`Open shopping cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Cart</span>
              <span className="font-mono tabular-nums text-white/90">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
