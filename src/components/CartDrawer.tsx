import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, OrderRecord, VehicleSelection } from '../types/store';
import { FREE_SHIPPING_THRESHOLD, formatCurrency } from '../data/catalog';
import { PartSchematicArt } from './PartSchematicArt';

export type DrawerView = 'cart' | 'checkout' | 'confirmation' | 'orders';

interface CartDrawerProps {
  open: boolean;
  initialView: DrawerView;
  items: CartItem[];
  orders: OrderRecord[];
  selectedVehicle: VehicleSelection | null;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export function CartDrawer({
  open,
  initialView,
  items,
  orders,
  selectedVehicle,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [view, setView] = useState<DrawerView>(initialView);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  // Checkout form fields
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cityStateZip, setCityStateZip] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (open) setView(initialView);
  }, [open, initialView]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shipping = items.length === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 18;
  const tax = items.length === 0 ? 0 : Number((subtotal * 0.065).toFixed(2));
  const total = subtotal + shipping + tax;
  const shippingProgressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !cityStateZip.trim()) {
      setFormError('Please fill in your full name, phone number, street address, and ZIP code.');
      return;
    }
    setFormError('');
    const orderNumber = `TL-${1048 + orders.length}`;
    const order: OrderRecord = {
      orderNumber,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      paymentMethod,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      cityStateZip: cityStateZip.trim(),
      items: [...items],
      subtotal,
      shipping,
      tax,
      total,
      vehicleLabel: selectedVehicle
        ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`
        : undefined,
    };
    setLastOrder(order);
    onPlaceOrder(order);
    setView('confirmation');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setCityStateZip('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111317]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and checkout"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[460px] h-full bg-white border-l border-[#D4D7DC] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#D4D7DC] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('cart')}
                className="p-1.5 -ml-1.5 text-[#525866] hover:text-[#111317] rounded cursor-pointer"
                aria-label="Back to cart"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#111317]">
              {view === 'cart' && `Shopping Cart (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {view === 'checkout' && 'Shipping & Payment'}
              {view === 'confirmation' && 'Order Confirmed'}
              {view === 'orders' && 'Order History'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {view === 'cart' && orders.length > 0 && (
              <button
                type="button"
                onClick={() => setView('orders')}
                className="text-xs font-medium text-[#525866] hover:text-[#111317] underline underline-offset-4 cursor-pointer"
              >
                Orders ({orders.length})
              </button>
            )}
            {view === 'orders' && (
              <button
                type="button"
                onClick={() => setView('cart')}
                className="text-xs font-medium text-[#525866] hover:text-[#111317] underline underline-offset-4 cursor-pointer"
              >
                Back to cart
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#525866] hover:text-[#111317] rounded cursor-pointer"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart View */}
        {view === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="px-5 py-3 bg-[#F4F5F6] border-b border-[#E6E8EB] shrink-0">
                <div className="text-xs text-[#111317] flex items-center justify-between mb-1.5">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-medium text-[#1B6B45]">
                      Free US ground shipping unlocked
                    </span>
                  ) : (
                    <span>
                      Add <strong className="font-mono tabular-nums">{formatCurrency(remainingForFreeShipping)}</strong> for free US ground shipping
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-[#525866] tabular-nums">
                    {Math.round(shippingProgressPct)}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#D4D7DC] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      remainingForFreeShipping === 0 ? 'bg-[#1B6B45]' : 'bg-[#C83E2B]'
                    }`}
                    style={{ width: `${shippingProgressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-16">
                  <ShoppingBag className="w-8 h-8 text-[#9AA2B1]" />
                  <p className="font-display text-base font-semibold text-[#111317]">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-[#525866] max-w-[26ch]">
                    Browse brake kits, intakes, suspension, and direct-fit electrical parts to get started.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#111317] hover:bg-[#C83E2B] rounded-md transition-colors cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E6E8EB]">
                  {items.map((item) => (
                    <li key={item.key} className="py-4 first:pt-0 flex gap-3.5">
                      <div className="w-20 h-16 rounded-md overflow-hidden bg-[#D7DCE0] border border-[#D4D7DC] shrink-0">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : item.schematic ? (
                          <PartSchematicArt type={item.schematic} sku={item.sku} />
                        ) : null}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#111317] leading-snug truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="p-1 text-[#7A8291] hover:text-[#C83E2B] shrink-0 cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-[11px] text-[#525866] mt-0.5 truncate">
                          <span className="font-mono">{item.sku}</span>
                          <span className="mx-1.5">·</span>
                          <span>{item.variantLabel}</span>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-[#D4D7DC] rounded-md bg-[#F4F5F6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#E6E8EB] rounded-l-md cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#E6E8EB] rounded-r-md cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-semibold text-[#111317] tabular-nums">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 bg-[#F4F5F6] border-t border-[#D4D7DC] space-y-3 shrink-0">
                <dl className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#525866]">Subtotal</dt>
                    <dd className="font-mono tabular-nums text-[#111317]">{formatCurrency(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#525866]">US Ground Shipping</dt>
                    <dd className="font-mono tabular-nums text-[#111317]">
                      {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#525866]">Est. Sales Tax (6.5%)</dt>
                    <dd className="font-mono tabular-nums text-[#111317]">{formatCurrency(tax)}</dd>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#D4D7DC] text-sm font-bold text-[#111317]">
                    <dt>Total</dt>
                    <dd className="font-mono tabular-nums">{formatCurrency(total)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="w-full h-11 text-sm font-semibold text-white bg-[#C83E2B] hover:bg-[#AD3322] rounded-md transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout View */}
        {view === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-[#111317]">
                  Delivery details
                </h3>
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-medium text-[#525866] mb-1">
                    Full Name / Shop Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Marcus Reed"
                    className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-[#525866] mb-1">
                    US Phone Number
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(313) 555-0194"
                    className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-address" className="block text-xs font-medium text-[#525866] mb-1">
                    Street Address
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="1420 Michigan Ave"
                    className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-medium text-[#525866] mb-1">
                    City, State &amp; ZIP Code
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    value={cityStateZip}
                    onChange={(e) => setCityStateZip(e.target.value)}
                    placeholder="Detroit, MI 48216"
                    className="w-full h-10 px-3 text-sm bg-[#F4F5F6] border border-[#D4D7DC] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#E6E8EB]">
                <h3 className="font-display text-sm font-bold text-[#111317]">
                  Payment method
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-3 px-3 text-xs font-semibold rounded-md border text-left cursor-pointer transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#111317] bg-[#F4F5F6] text-[#111317]'
                        : 'border-[#D4D7DC] text-[#525866] hover:border-[#9AA2B1]'
                    }`}
                  >
                    Credit / Debit Card
                    <span className="block font-normal text-[11px] text-[#525866] mt-0.5">
                      Simulated checkout
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-3 px-3 text-xs font-semibold rounded-md border text-left cursor-pointer transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#111317] bg-[#F4F5F6] text-[#111317]'
                        : 'border-[#D4D7DC] text-[#525866] hover:border-[#9AA2B1]'
                    }`}
                  >
                    Pay on Delivery
                    <span className="block font-normal text-[11px] text-[#525866] mt-0.5">
                      Cash / Shop check
                    </span>
                  </button>
                </div>
                {paymentMethod === 'cod' && (
                  <p className="text-[11px] text-[#525866] bg-[#F4F5F6] p-3 rounded-md border border-[#E6E8EB]">
                    Courier collects <strong className="font-mono text-[#111317]">{formatCurrency(total)}</strong> upon delivery confirmation. Order verification takes place via SMS/call before dispatch.
                  </p>
                )}
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#C83E2B] bg-[#FCEEEA] border border-[#C83E2B]/30 px-3 py-2 rounded-md">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-5 bg-[#F4F5F6] border-t border-[#D4D7DC] space-y-3 shrink-0">
              <div className="flex justify-between text-sm font-bold text-[#111317]">
                <span>Order Total</span>
                <span className="font-mono tabular-nums">{formatCurrency(total)}</span>
              </div>
              <button
                type="submit"
                className="w-full h-11 text-sm font-semibold text-white bg-[#C83E2B] hover:bg-[#AD3322] rounded-md transition-colors cursor-pointer"
              >
                Place Order · {formatCurrency(total)}
              </button>
              <p className="text-[11px] text-center text-[#6A717E]">
                Demo storefront — no real payment is processed.
              </p>
            </div>
          </form>
        )}

        {/* Confirmation Receipt View */}
        {view === 'confirmation' && lastOrder && (
          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
            <div className="p-4 bg-[#E9F3EE] border border-[#1B6B45]/25 rounded-md flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#1B6B45] shrink-0 mt-0.5" />
              <div>
                <p className="font-display text-sm font-bold text-[#1B6B45]">
                  Order #{lastOrder.orderNumber} Confirmed — Preparing Shipment
                </p>
                <p className="text-xs text-[#1B6B45]/90 mt-1">
                  Dispatched within 1 business day. Receipt saved to your Order History.
                </p>
              </div>
            </div>

            <div className="border border-[#D4D7DC] rounded-md divide-y divide-[#ECEDF0] text-xs">
              <div className="p-3.5 flex justify-between">
                <span className="text-[#525866]">Recipient</span>
                <span className="font-medium text-[#111317]">{lastOrder.customerName}</span>
              </div>
              <div className="p-3.5 flex justify-between gap-4">
                <span className="text-[#525866]">Ship To</span>
                <span className="font-medium text-[#111317] text-right">
                  {lastOrder.address}, {lastOrder.cityStateZip}
                </span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-[#525866]">Payment</span>
                <span className="font-medium text-[#111317]">
                  {lastOrder.paymentMethod === 'cod' ? 'Pay on Delivery (COD)' : 'Card (Simulated)'}
                </span>
              </div>
              {lastOrder.vehicleLabel && (
                <div className="p-3.5 flex justify-between">
                  <span className="text-[#525866]">Vehicle Tagged</span>
                  <span className="font-medium text-[#111317]">{lastOrder.vehicleLabel}</span>
                </div>
              )}
              <div className="p-3.5 flex justify-between font-bold text-sm text-[#111317]">
                <span>Total</span>
                <span className="font-mono tabular-nums">{formatCurrency(lastOrder.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 text-sm font-semibold text-white bg-[#111317] hover:bg-[#C83E2B] rounded-md transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}

        {/* Order History View */}
        {view === 'orders' && (
          <div className="flex-1 overflow-y-auto px-5 py-5">
            {orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-16">
                <Package className="w-8 h-8 text-[#9AA2B1]" />
                <p className="font-display text-base font-semibold text-[#111317]">
                  No orders yet
                </p>
                <p className="text-xs text-[#525866] max-w-[26ch]">
                  Completed orders and tracking numbers appear here in this browser.
                </p>
              </div>
            ) : (
              <ul className="space-y-4">
                {orders.map((ord) => (
                  <li key={ord.orderNumber} className="border border-[#D4D7DC] rounded-md p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#111317]">
                        Order #{ord.orderNumber}
                      </span>
                      <span className="text-[#525866]">{ord.placedAt}</span>
                    </div>
                    <div className="text-xs text-[#1B6B45] font-medium">
                      Confirmed — Preparing Shipment
                    </div>
                    <div className="text-xs text-[#525866]">
                      {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                    </div>
                    <div className="pt-2 border-t border-[#ECEDF0] flex items-center justify-between text-xs">
                      <span className="text-[#525866]">{ord.cityStateZip}</span>
                      <span className="font-mono font-semibold text-[#111317] tabular-nums">
                        {formatCurrency(ord.total)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
