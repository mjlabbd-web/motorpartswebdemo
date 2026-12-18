import { useState } from 'react';
import { STORY_IMAGE, TESTIMONIALS } from '../data/catalog';

export function StorySection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="heritage" className="bg-white border-t border-b border-[#D4D7DC]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial facility photo */}
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] rounded-md overflow-hidden bg-[#D7DCE0]">
            {!imgError ? (
              <img
                src={STORY_IMAGE}
                alt="Torchline Motor Parts CNC machining bay and distribution facility in Detroit"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#E1E5E8] text-[#525866] p-8 text-sm">
                Detroit Engineering &amp; Fulfillment Hub
              </div>
            )}
          </div>

          {/* Craftsmanship copy + adjacent measurable proof */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.06em] text-[#C83E2B]">
                American engineering &amp; fulfillment
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111317] leading-[1.12]">
                Machined to factory-plus tolerances. Stocked close to your lift.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#525866] max-w-[58ch]">
                Every Torchline component begins with laser-scanned OEM geometry in our Detroit metrology lab, then ships direct from regional warehouses in Michigan, Texas, and Nevada. No drop-shipped mystery boxes, no guesswork hardware.
              </p>
            </div>

            {/* 3 concrete quantitative metrics */}
            <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#E6E8EB]">
              <div>
                <div className="font-mono text-2xl md:text-[28px] font-semibold text-[#111317] tabular-nums">
                  48 hr
                </div>
                <div className="text-xs text-[#525866] mt-1">
                  Avg. ground delivery to 92% of US ZIP codes
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl md:text-[28px] font-semibold text-[#111317] tabular-nums">
                  0.14%
                </div>
                <div className="text-xs text-[#525866] mt-1">
                  Annual warranty return rate (2025–2026)
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl md:text-[28px] font-semibold text-[#111317] tabular-nums">
                  36 mo
                </div>
                <div className="text-xs text-[#525866] mt-1">
                  No-hassle direct replacement guarantee
                </div>
              </div>
            </div>

            {/* Attributable shop testimonials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t) => (
                <figure key={t.author} className="space-y-3">
                  <blockquote className="text-[13px] leading-relaxed text-[#111317]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="text-xs text-[#525866]">
                    <span className="font-semibold text-[#111317]">{t.author}</span>
                    <span className="mx-1.5 text-[#B4BAC4]" aria-hidden="true">·</span>
                    <span>{t.role}, {t.company}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
