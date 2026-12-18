import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  CATEGORIES,
  MOTOR_PARTS,
  doesPartFitVehicle,
} from './data/catalog';
import {
  CartItem,
  MotorPart,
  OrderRecord,
  PartCategory,
  PartVariant,
  SortOption,
  VehicleSelection,
} from './types/store';
import { Header } from './components/Header';
import { HeroAndFitment } from './components/HeroAndFitment';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, DrawerView } from './components/CartDrawer';
import { StorySection } from './components/StorySection';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  cart: 'torchline_cart_v1',
  vehicle: 'torchline_vehicle_v1',
  orders: 'torchline_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleSelection | null>(() =>
    readStorage<VehicleSelection | null>(STORAGE_KEYS.vehicle, null)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );

  const [activeCategory, setActiveCategory] = useState<PartCategory>('All Parts');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyDirectFit, setOnlyDirectFit] = useState(false);

  const [activePart, setActivePart] = useState<MotorPart | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerView, setDrawerView] = useState<DrawerView>('cart');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (selectedVehicle) {
        window.localStorage.setItem(STORAGE_KEYS.vehicle, JSON.stringify(selectedVehicle));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.vehicle);
      }
    } catch {
      // Ignore storage errors
    }
  }, [selectedVehicle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    if (!selectedVehicle) setOnlyDirectFit(false);
  }, [selectedVehicle]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToCart = (part: MotorPart, variant: PartVariant, quantity: number) => {
    const key = `${part.id}__${variant.id}`;
    const unitPrice = part.price + variant.priceDelta;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          partId: part.id,
          sku: part.sku,
          name: part.name,
          brand: part.brand,
          variantLabel: variant.label,
          unitPrice,
          quantity,
          image: part.image,
          schematic: part.schematic,
          dispatchHub: part.dispatchHub,
        },
      ];
    });
    showToast(`Added ${quantity}× ${part.name} to cart`);
  };

  const handleQuickAdd = (part: MotorPart) => {
    handleAddToCart(part, part.variants[0], 1);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const vehicleMatchCount = useMemo(() => {
    if (!selectedVehicle) return 0;
    return MOTOR_PARTS.filter((p) => doesPartFitVehicle(p, selectedVehicle)).length;
  }, [selectedVehicle]);

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MOTOR_PARTS.filter((part) => {
      if (activeCategory !== 'All Parts' && part.category !== activeCategory) return false;
      if (onlyDirectFit && selectedVehicle && !doesPartFitVehicle(part, selectedVehicle)) {
        return false;
      }
      if (q) {
        const hay = `${part.name} ${part.sku} ${part.brand} ${part.category} ${part.shortSpec}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'sku') return [...list].sort((a, b) => a.sku.localeCompare(b.sku));
    return list;
  }, [activeCategory, searchQuery, sortBy, onlyDirectFit, selectedVehicle]);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);

  const openCartDrawer = () => {
    setDrawerView('cart');
    setDrawerOpen(true);
  };

  const openOrdersDrawer = () => {
    setDrawerView('orders');
    setDrawerOpen(true);
  };

  const handleFooterCategory = (cat: string) => {
    setActiveCategory(cat as PartCategory);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setActiveCategory('All Parts');
    setSearchQuery('');
    setOnlyDirectFit(false);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F6] text-[#111317]">
      <Header
        cartCount={cartCount}
        onOpenCart={openCartDrawer}
        onOpenOrders={openOrdersDrawer}
      />

      <main className="flex-1">
        <HeroAndFitment
          selectedVehicle={selectedVehicle}
          onSelectVehicle={setSelectedVehicle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          matchingCount={vehicleMatchCount}
        />

        {/* Featured Catalog Section */}
        <section id="catalog" className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#D4D7DC]">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#C83E2B]">
                Direct-fit hardware catalog
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#111317] mt-1">
                Featured Motor Parts
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {selectedVehicle && (
                <button
                  type="button"
                  onClick={() => setOnlyDirectFit((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 h-9 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    onlyDirectFit
                      ? 'bg-[#1B6B45] text-white border-[#1B6B45]'
                      : 'bg-white text-[#111317] border-[#D4D7DC] hover:border-[#9AA2B1]'
                  }`}
                >
                  <span>Direct fit only ({vehicleMatchCount})</span>
                </button>
              )}

              <div className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#525866]" />
                <label htmlFor="sort-parts" className="sr-only">
                  Sort parts
                </label>
                <select
                  id="sort-parts"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-9 px-3 text-xs font-medium bg-white border border-[#D4D7DC] rounded-md text-[#111317] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="sku">Part Number (SKU)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Category Segmented Filter Bar */}
          <div className="py-5 flex items-center justify-between gap-4 flex-wrap">
            <div
              className="flex items-center gap-1 p-1 bg-[#E6E8EB] rounded-md overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Filter parts by category"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#111317] shadow-xs'
                        : 'text-[#525866] hover:text-[#111317]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#525866] font-mono tabular-nums whitespace-nowrap">
              {filteredParts.length} {filteredParts.length === 1 ? 'part' : 'parts'} shown
            </span>
          </div>

          {/* 3-Column Product Grid */}
          {filteredParts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredParts.map((part) => (
                <ProductCard
                  key={part.id}
                  part={part}
                  selectedVehicle={selectedVehicle}
                  onViewDetails={setActivePart}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#D4D7DC] rounded-md p-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#111317]">
                No matching parts found
              </p>
              <p className="text-sm text-[#525866] max-w-[44ch] mx-auto">
                Try clearing your search query, choosing a different category, or turning off the direct-fit filter.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#111317] hover:bg-[#C83E2B] rounded-md transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>

        <StorySection />
      </main>

      <Footer
        onOpenOrders={openOrdersDrawer}
        onSelectCategory={handleFooterCategory}
      />

      <ProductDetailModal
        part={activePart}
        selectedVehicle={selectedVehicle}
        onClose={() => setActivePart(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={drawerOpen}
        initialView={drawerView}
        items={cart}
        orders={orders}
        selectedVehicle={selectedVehicle}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Quiet Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#111317] text-white text-xs font-medium rounded-md shadow-lg border border-white/10 flex items-center gap-3"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={openCartDrawer}
            className="text-[#C83E2B] hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
