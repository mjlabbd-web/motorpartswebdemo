import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { HERO_IMAGE, VEHICLE_OPTIONS } from '../data/catalog';
import { VehicleSelection } from '../types/store';

interface HeroAndFitmentProps {
  selectedVehicle: VehicleSelection | null;
  onSelectVehicle: (vehicle: VehicleSelection | null) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  matchingCount: number;
}

export function HeroAndFitment({
  selectedVehicle,
  onSelectVehicle,
  searchQuery,
  onSearchChange,
  matchingCount,
}: HeroAndFitmentProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  const [draftYear, setDraftYear] = useState(selectedVehicle?.year || '');
  const [draftMake, setDraftMake] = useState(selectedVehicle?.make || '');
  const [draftModel, setDraftModel] = useState(selectedVehicle?.model || '');
  const [draftEngine, setDraftEngine] = useState(selectedVehicle?.engine || '');

  const makes = useMemo(
    () => Array.from(new Set(VEHICLE_OPTIONS.map((v) => v.make))).sort(),
    []
  );

  const models = useMemo(() => {
    if (!draftMake) return [];
    return VEHICLE_OPTIONS.filter((v) => v.make === draftMake).map((v) => v.model);
  }, [draftMake]);

  const activeVehicleRecord = useMemo(
    () => VEHICLE_OPTIONS.find((v) => v.make === draftMake && v.model === draftModel),
    [draftMake, draftModel]
  );

  const years = activeVehicleRecord?.years ?? ['2024', '2023', '2022', '2021', '2020', '2019', '2018'];
  const engines = activeVehicleRecord?.engines ?? [];

  const handleMakeChange = (value: string) => {
    setDraftMake(value);
    setDraftModel('');
    setDraftEngine('');
  };

  const handleModelChange = (value: string) => {
    setDraftModel(value);
    const record = VEHICLE_OPTIONS.find((v) => v.make === draftMake && v.model === value);
    if (record && !record.years.includes(draftYear)) {
      setDraftYear('');
    }
    setDraftEngine('');
  };

  const handleApplyFitment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftYear || !draftMake || !draftModel) return;
    onSelectVehicle({
      year: draftYear,
      make: draftMake,
      model: draftModel,
      engine: draftEngine,
    });
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClear = () => {
    setDraftYear('');
    setDraftMake('');
    setDraftModel('');
    setDraftEngine('');
    onSelectVehicle(null);
  };

  const canApply = Boolean(draftYear && draftMake && draftModel);

  return (
    <section id="top" className="bg-[#111317] text-white border-b border-[#252932]">
      {/* Asymmetric Split Hero */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12 pt-10 pb-10 lg:pt-14 lg:pb-12">
        <div className="lg:col-span-5 flex flex-col justify-center gap-6">
          <p className="text-xs font-medium tracking-[0.08em] text-[#C83E2B]">
            Detroit engineered · Nationwide US dispatch
          </p>
          <h1 className="font-display font-bold tracking-tight leading-[1.06] text-[clamp(2.25rem,3.8vw,3.5rem)] text-white">
            Precision motor parts built for American roads.
          </h1>
          <p className="text-[15px] md:text-base leading-relaxed text-[#B6BCC8] max-w-[46ch]">
            Direct-fit braking, intake, suspension, and ignition hardware machined to factory-plus tolerances. Every SKU is VIN-cross-referenced across domestic trucks, muscle cars, and daily drivers.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C83E2B] hover:bg-[#AD3322] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111317]"
            >
              <span>Shop Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#fitment"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#E6E8EB] hover:text-white border border-white/20 hover:border-white/40 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Select Vehicle</span>
            </a>
          </div>
          <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 max-w-[440px]">
            <div>
              <div className="font-mono text-lg font-semibold tabular-nums text-white">3 Hubs</div>
              <div className="text-xs text-[#9AA2B1]">MI · TX · NV</div>
            </div>
            <div>
              <div className="font-mono text-lg font-semibold tabular-nums text-white">3-Yr</div>
              <div className="text-xs text-[#9AA2B1]">Direct warranty</div>
            </div>
            <div>
              <div className="font-mono text-lg font-semibold tabular-nums text-white">100%</div>
              <div className="text-xs text-[#9AA2B1]">Fitment verified</div>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-md overflow-hidden bg-[#191C22]">
          {!heroImgError ? (
            <img
              src={HERO_IMAGE}
              alt="Precision machined American V8 engine block with billet aluminum intake manifold and stainless tubular exhaust headers"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1F26] to-[#111317] text-[#9AA2B1] p-8 text-center">
              <span className="font-display text-xl font-bold text-white">Torchline V8 Billet Program</span>
              <span className="text-sm mt-2">Detroit precision drivetrain &amp; chassis components</span>
            </div>
          )}
          {/* Measured gradient scrim for bottom specification strip */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111317]/90 via-[#111317]/40 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-[#E6E8EB]">
            <span className="truncate">Shown: Forged Billet Intake &amp; 304 Stainless Header Program</span>
            <span className="font-mono tabular-nums text-[#C83E2B] shrink-0">DET-2026</span>
          </div>
        </div>
      </div>

      {/* Full-Width Fitment Selector & Live Search Strip */}
      <div id="fitment" className="bg-[#F4F5F6] text-[#111317] border-t border-[#D4D7DC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-6">
          <form
            onSubmit={handleApplyFitment}
            className="bg-white border border-[#D4D7DC] rounded-md p-4 md:p-5 flex flex-col gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold text-[#111317]">
                  Verify vehicle fitment
                </h2>
                <p className="text-xs text-[#525866] mt-0.5">
                  Match parts directly to your year, make, model, and engine — or search by SKU or part name.
                </p>
              </div>
              {selectedVehicle && (
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B6B45] bg-[#E9F3EE] px-3 py-1.5 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">
                    {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
                    {selectedVehicle.engine ? ` · ${selectedVehicle.engine}` : ''}
                  </span>
                  <span className="text-[#1B6B45]/50" aria-hidden="true">|</span>
                  <span className="font-mono tabular-nums whitespace-nowrap">{matchingCount} fit</span>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="ml-1 p-0.5 hover:bg-[#1B6B45]/10 rounded cursor-pointer"
                    aria-label="Clear selected vehicle"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
              {/* Make */}
              <div className="lg:col-span-2">
                <label htmlFor="fitment-make" className="block text-[11px] font-medium text-[#525866] mb-1">
                  Make
                </label>
                <select
                  id="fitment-make"
                  value={draftMake}
                  onChange={(e) => handleMakeChange(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md text-[#111317] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                >
                  <option value="">All Makes</option>
                  {makes.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div className="lg:col-span-2">
                <label htmlFor="fitment-model" className="block text-[11px] font-medium text-[#525866] mb-1">
                  Model
                </label>
                <select
                  id="fitment-model"
                  value={draftModel}
                  onChange={(e) => handleModelChange(e.target.value)}
                  disabled={!draftMake}
                  className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md text-[#111317] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                >
                  <option value="">{draftMake ? 'Select Model' : 'Choose Make'}</option>
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div className="lg:col-span-1">
                <label htmlFor="fitment-year" className="block text-[11px] font-medium text-[#525866] mb-1">
                  Year
                </label>
                <select
                  id="fitment-year"
                  value={draftYear}
                  onChange={(e) => setDraftYear(e.target.value)}
                  disabled={!draftModel}
                  className="w-full h-10 px-2.5 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md text-[#111317] disabled:opacity-50 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                >
                  <option value="">Year</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              {/* Engine */}
              <div className="lg:col-span-2">
                <label htmlFor="fitment-engine" className="block text-[11px] font-medium text-[#525866] mb-1">
                  Engine
                </label>
                <select
                  id="fitment-engine"
                  value={draftEngine}
                  onChange={(e) => setDraftEngine(e.target.value)}
                  disabled={!draftModel}
                  className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md text-[#111317] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                >
                  <option value="">All Engines</option>
                  {engines.map((eng) => (
                    <option key={eng} value={eng}>
                      {eng}
                    </option>
                  ))}
                </select>
              </div>

              {/* Apply button */}
              <div className="lg:col-span-2 flex items-end">
                <button
                  type="submit"
                  disabled={!canApply}
                  className="w-full h-10 px-4 text-xs font-semibold text-white bg-[#111317] hover:bg-[#C83E2B] disabled:bg-[#B8BEC8] disabled:cursor-not-allowed rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                >
                  Apply Fitment
                </button>
              </div>

              {/* Live Part / SKU Search */}
              <div className="lg:col-span-3">
                <label htmlFor="part-search" className="block text-[11px] font-medium text-[#525866] mb-1">
                  Search part name or SKU
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#525866] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="part-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="e.g. Brake, TL-BK-604F"
                    className="w-full h-10 pl-9 pr-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md text-[#111317] placeholder:text-[#7A8291] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
