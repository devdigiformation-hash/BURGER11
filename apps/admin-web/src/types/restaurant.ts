export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: boolean;
  image: string;
  description?: string;
  sizes?: { [size: string]: number };
}

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
  note?: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  items: OrderItem[];
  itemSummary: string;
  total: number;
  status: 'Preparing' | 'Cooking' | 'Ready' | 'Picked Up' | 'Delivered' | 'Cancelled';
  type: 'Dine-In' | 'Takeaway' | 'Delivery';
  time: string;
  paymentMethod: 'Cash' | 'Card' | 'JazzCash' | 'Easypaisa' | 'Raast';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  riderId: string | null;
  address: string;
}

export interface Rider {
  id: string;
  name: string;
  phone: string;
  status: 'On Delivery' | 'To Restaurant' | 'Available' | 'Offline';
  location: string;
  currentOrderId: string | null;
  totalDeliveries: number;
  totalEarnings: number;
  icon: string;
  latitude: number;
  longitude: number;
}

export interface KitchenTicket {
  id: string;
  orderId: string;
  station: string;
  items: { name: string; qty: number; note?: string }[];
  status: 'new' | 'preparing' | 'cooking' | 'ready' | 'completed';
  timeElapsed: string;
  createdTime: string;
}

export interface InventoryItem {
  id: string;
  ingredient: string;
  currentQty: number;
  unit: string;
  reorderThreshold: number;
  lowStock: boolean;
  costPerUnit: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
}

export interface DashboardStats {
  totalOrders: number;
  trendOrders: string;
  onlineOrders: number;
  trendOnline: string;
  delivered: number;
  trendDelivered: string;
  pending: number;
  trendPending: string;
  totalRevenue: number;
  formattedRevenue: string;
  trendRevenue: string;
}

export interface OwnerProfile {
  name: string;
  urduName: string;
  role: string;
  phone: string;
  email: string;
  avatar: string;
  branchName: string;
  branchAddress: string;
}
