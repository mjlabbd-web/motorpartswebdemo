import { useState } from 'react';
import { Check, CheckCircle2, Plus } from 'lucide-react';
import { MotorPart, VehicleSelection } from '../types/store';
import { doesPartFitVehicle, formatCurrency } from '../data/catalog';
import { PartSchematicArt } from './PartSchematicArt';

interface ProductCardProps {
  part: MotorPart;
  selectedVehicle: VehicleSelection | null;
  onViewDetails: (part: MotorPart) => void;
  onQuickAdd: (part: MotorPart) => void;
}

export function ProductCard({
  part,
  selectedVehicle,
  onViewDetails,
  onQuickAdd,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const fitsVehicle = doesPartFitVehicle(part, selectedVehicle);

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(part);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1300);
  };

  return (
    <article
      className="group bg-white border border-[#D4D7DC] rounded-md overflow-hidden flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#9AA2B1]"
    >
      {/* Uniform 4:3 visual media frame */}
      <button
        type="button"
        onClick={() => onViewDetails(part)}
        className="relative aspect-[4/3] w-full bg-[#D7DCE0] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C83E2B]"
        aria-label={`Inspect ${part.name}`}
      >
        {part.image && !imgError ? (
          <img
            src={part.image}
            alt={part.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : part.schematic ? (
          <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
            <PartSchematicArt type={part.schematic} sku={part.sku} />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#E1E5E8] text-[#525866] text-xs font-mono">
            {part.sku}
          </div>
        )}
      </button>

      {/* Card body: clean unboxed metadata, identical field order */}
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 text-xs text-[#525866]">
          <span className="truncate">
            {part.category}
            <span className="mx-1.5 text-[#B4BAC4]" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{part.sku}</span>
          </span>
          <span
            className={`shrink-0 font-medium ${
              part.availability === 'Low Stock' ? 'text-[#A6510A]' : 'text-[#1B6B45]'
            }`}
          >
            {part.availability}
          </span>
        </div>

        <div>
          <button
            type="button"
            onClick={() => onViewDetails(part)}
            className="text-left w-full cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-display text-[17px] font-semibold leading-snug text-[#111317] group-hover:text-[#C83E2B] transition-colors">
              {part.name}
            </h3>
          </button>
          <p className="text-[13px] text-[#525866] mt-1.5 line-clamp-1">
            {part.shortSpec}
          </p>
        </div>

        {selectedVehicle && (
          <div
            className={`text-xs font-medium flex items-center gap-1.5 ${
              fitsVehicle ? 'text-[#1B6B45]' : 'text-[#6A717E]'
            }`}
          >
            {fitsVehicle ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  Direct fit for {selectedVehicle.year} {selectedVehicle.model}
                </span>
              </>
            ) : (
              <span className="truncate">Verify fitment for {selectedVehicle.model}</span>
            )}
          </div>
        )}

        {/* Baseline-aligned price & CTA */}
        <div className="mt-auto pt-4 border-t border-[#ECEDF0] flex items-center justify-between gap-3">
          <div>
            <div className="font-mono text-base font-semibold text-[#111317] tabular-nums">
              {formatCurrency(part.price)}
            </div>
            <div className="text-[11px] text-[#6A717E]">Ships from {part.dispatchHub}</div>
          </div>

          <button
            type="button"
            onClick={handleQuickAddClick}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B] ${
              justAdded
                ? 'bg-[#1B6B45] text-white'
                : 'bg-[#111317] text-white hover:bg-[#C83E2B]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
