import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Minus, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import { MotorPart, PartVariant, VehicleSelection } from '../types/store';
import { doesPartFitVehicle, formatCurrency } from '../data/catalog';
import { PartSchematicArt } from './PartSchematicArt';

interface ProductDetailModalProps {
  part: MotorPart | null;
  selectedVehicle: VehicleSelection | null;
  onClose: () => void;
  onAddToCart: (part: MotorPart, variant: PartVariant, quantity: number) => void;
}

export function ProductDetailModal({
  part,
  selectedVehicle,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setQuantity(1);
    setImgError(false);
    setAddedFeedback(false);
  }, [part?.id]);

  useEffect(() => {
    if (!part) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [part, onClose]);

  if (!part) return null;

  const variant = part.variants[selectedVariantIdx] ?? part.variants[0];
  const unitPrice = part.price + variant.priceDelta;
  const fitsVehicle = doesPartFitVehicle(part, selectedVehicle);

  const handleAdd = () => {
    onAddToCart(part, variant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#111317]/70 backdrop-blur-[2px] p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] max-h-[92vh] bg-white rounded-t-lg md:rounded-lg border border-[#D4D7DC] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="sticky top-3 float-right mr-3 z-20 p-2 bg-white/90 hover:bg-[#111317] hover:text-white text-[#111317] border border-[#D4D7DC] rounded-md transition-colors cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 clear-both md:clear-none">
          {/* Left: Product Gallery + Specs */}
          <div className="md:col-span-6 p-5 md:p-7 flex flex-col gap-6 bg-[#F4F5F6] md:border-r border-[#D4D7DC]">
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden bg-[#D7DCE0] border border-[#D4D7DC]">
              {part.image && !imgError ? (
                <img
                  src={part.image}
                  alt={part.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : part.schematic ? (
                <PartSchematicArt type={part.schematic} sku={part.sku} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#525866]">
                  {part.sku}
                </div>
              )}
            </div>

            {/* Technical specifications table */}
            <div>
              <h3 className="font-display text-sm font-bold text-[#111317] mb-3">
                Technical Specifications
              </h3>
              <dl className="divide-y divide-[#D4D7DC] border-y border-[#D4D7DC] text-xs">
                {part.specs.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#525866]">{spec.label}</dt>
                    <dd className="font-mono text-[#111317] font-medium text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#525866]">Shipping Weight</dt>
                  <dd className="font-mono text-[#111317] font-medium tabular-nums">
                    {part.weightLbs.toFixed(1)} lbs
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-5 md:p-8 flex flex-col gap-6">
            <div>
              <div className="text-xs text-[#525866] flex items-center gap-2">
                <span>{part.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{part.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{part.sku}</span>
              </div>
              <h2
                id="pdp-title"
                className="font-display text-2xl md:text-[28px] font-bold tracking-tight text-[#111317] mt-2 leading-tight"
              >
                {part.name}
              </h2>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-mono text-2xl font-semibold text-[#111317] tabular-nums">
                  {formatCurrency(unitPrice)}
                </span>
                <span
                  className={`text-xs font-medium ${
                    part.availability === 'Low Stock' ? 'text-[#A6510A]' : 'text-[#1B6B45]'
                  }`}
                >
                  {part.availability} · {part.stockCount} ready to ship
                </span>
              </div>
            </div>

            {selectedVehicle && (
              <div
                className={`px-3.5 py-2.5 rounded-md text-xs flex items-center gap-2 border ${
                  fitsVehicle
                    ? 'bg-[#E9F3EE] border-[#1B6B45]/25 text-[#1B6B45]'
                    : 'bg-[#F4F5F6] border-[#D4D7DC] text-[#525866]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {fitsVehicle
                    ? `Confirmed direct fit for your ${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}${selectedVehicle.engine ? ` (${selectedVehicle.engine})` : ''}.`
                    : `Not listed for ${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}. Check the compatibility chart below.`}
                </span>
              </div>
            )}

            <p className="text-sm leading-relaxed text-[#525866]">{part.description}</p>

            {/* Finish / Configuration Selector */}
            <div>
              <div className="text-xs font-semibold text-[#111317] mb-2.5">
                Configuration &amp; finish
              </div>
              <div className="grid grid-cols-1 gap-2">
                {part.variants.map((v, idx) => {
                  const active = idx === selectedVariantIdx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`w-full text-left px-4 py-3 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? 'border-[#111317] bg-[#F4F5F6]'
                          : 'border-[#D4D7DC] hover:border-[#9AA2B1] bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#111317]">{v.label}</div>
                        <div className="text-xs text-[#525866]">{v.finishNote}</div>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#111317] tabular-nums shrink-0">
                        {v.priceDelta === 0 ? 'Included' : `+${formatCurrency(v.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary Buy CTA */}
            <div className="flex items-stretch gap-3 pt-1">
              <div className="inline-flex items-center border border-[#D4D7DC] rounded-md bg-[#F4F5F6] shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-[#111317] hover:bg-[#E6E8EB] rounded-l-md cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums text-[#111317]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(part.stockCount, q + 1))}
                  className="w-10 h-11 flex items-center justify-center text-[#111317] hover:bg-[#E6E8EB] rounded-r-md cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-11 px-6 text-sm font-semibold text-white rounded-md transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer ${
                  addedFeedback ? 'bg-[#1B6B45]' : 'bg-[#C83E2B] hover:bg-[#AD3322]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <span>Add to Cart · {formatCurrency(unitPrice * quantity)}</span>
                )}
              </button>
            </div>

            {/* Dispatch & Warranty assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E6E8EB] text-xs text-[#525866]">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#111317] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#111317]">Ships from {part.dispatchHub}</div>
                  <div>Same-day cutoff 3 PM CT</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#111317] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#111317]">{part.warranty}</div>
                  <div>Free 30-day unopened returns</div>
                </div>
              </div>
            </div>

            {/* Compatibility chart */}
            <div className="pt-2">
              <h3 className="font-display text-sm font-bold text-[#111317] mb-2.5">
                Verified Vehicle Compatibility
              </h3>
              <div className="border border-[#D4D7DC] rounded-md overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F4F5F6] text-[#525866] border-b border-[#D4D7DC]">
                    <tr>
                      <th className="py-2 px-3 font-medium">Vehicle</th>
                      <th className="py-2 px-3 font-medium">Years</th>
                      <th className="py-2 px-3 font-medium">Engines</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEDF0] text-[#111317]">
                    {part.compatibility.map((row) => (
                      <tr key={`${row.make}-${row.model}`}>
                        <td className="py-2 px-3 font-medium whitespace-nowrap">
                          {row.make} {row.model}
                        </td>
                        <td className="py-2 px-3 font-mono tabular-nums whitespace-nowrap text-[#525866]">
                          {row.yearFrom}–{row.yearTo}
                        </td>
                        <td className="py-2 px-3 text-[#525866]">
                          {row.engines.join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
