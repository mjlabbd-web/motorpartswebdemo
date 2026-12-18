export type PartCategory =
  | 'All Parts'
  | 'Braking'
  | 'Engine & Intake'
  | 'Suspension'
  | 'Ignition & Electrical'
  | 'Exhaust & Cooling'
  | 'Lighting';

export interface VehicleSelection {
  year: string;
  make: string;
  model: string;
  engine: string;
}

export interface VehicleOption {
  make: string;
  model: string;
  years: string[];
  engines: string[];
}

export interface PartVariant {
  id: string;
  label: string;
  finishNote: string;
  priceDelta: number;
}

export interface PartCompatibility {
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  engines: string[];
}

export type SchematicType =
  | 'exhaust_header'
  | 'radiator'
  | 'control_arm'
  | 'alternator'
  | 'led_headlight';

export interface MotorPart {
  id: string;
  sku: string;
  brand: string;
  name: string;
  category: Exclude<PartCategory, 'All Parts'>;
  shortSpec: string;
  description: string;
  price: number;
  availability: 'In Stock' | 'Low Stock' | 'Made to Order';
  stockCount: number;
  dispatchHub: 'Detroit, MI' | 'Dallas, TX' | 'Reno, NV';
  warranty: string;
  weightLbs: number;
  image?: string;
  imageAlt: string;
  schematic?: SchematicType;
  variants: PartVariant[];
  specs: Array<{ label: string; value: string }>;
  compatibility: PartCompatibility[];
  featured?: boolean;
}

export interface CartItem {
  key: string;
  partId: string;
  sku: string;
  name: string;
  brand: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  schematic?: SchematicType;
  dispatchHub: string;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  paymentMethod: 'card' | 'cod';
  customerName: string;
  phone: string;
  address: string;
  cityStateZip: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  vehicleLabel?: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'sku';
