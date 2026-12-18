import { TorchlineMark } from './TorchlineLogo';

interface FooterProps {
  onOpenOrders: () => void;
  onSelectCategory: (cat: string) => void;
}

export function Footer({ onOpenOrders, onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#111317] text-[#C8CDD6]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2.5 text-white">
            <TorchlineMark className="w-6 h-6" markColor="#FFFFFF" accentColor="#C83E2B" />
            <span className="font-display text-lg font-extrabold tracking-[0.06em]">
              TORCHLINE
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#9AA2B1] max-w-[38ch]">
            Precision OEM and performance motor parts engineered in Detroit and stocked across Michigan, Texas, and Nevada for rapid US delivery.
          </p>
          <p className="text-xs text-[#7F8796] font-mono">
            HQ: 4120 Corktown Industrial Pkwy, Detroit, MI 48216
          </p>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold text-white tracking-wide">Catalog</h3>
          <ul className="space-y-2 text-xs text-[#9AA2B1]">
            {['Braking', 'Engine & Intake', 'Suspension', 'Ignition & Electrical', 'Exhaust & Cooling', 'Lighting'].map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold text-white tracking-wide">Customer Care</h3>
          <ul className="space-y-2 text-xs text-[#9AA2B1]">
            <li>
              <a href="#fitment" className="hover:text-white transition-colors">
                Fitment Lookup
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenOrders}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Order History
              </button>
            </li>
            <li>
              <a href="#heritage" className="hover:text-white transition-colors">
                Warranty &amp; Returns
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-xs font-semibold text-white tracking-wide">US Dispatch Hubs</h3>
          <ul className="space-y-2 text-xs text-[#9AA2B1] font-mono tabular-nums">
            <li>Detroit, MI · Midwest Central</li>
            <li>Dallas, TX · South &amp; Gulf</li>
            <li>Reno, NV · West Coast</li>
          </ul>
          <p className="text-xs text-[#7F8796] pt-1">
            Support: Mon–Sat, 7 AM–7 PM CT
            <br />
            parts@torchlinemotor.com
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7F8796]">
          <span>© 2026 Torchline Motor Parts LLC. All rights reserved.</span>
          <span>Free ground shipping on US orders over $149 · 30-day returns</span>
        </div>
      </div>
    </footer>
  );
}
