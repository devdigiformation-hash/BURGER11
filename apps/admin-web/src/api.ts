import axios from 'axios';
import type { Product, Order, Rider, KitchenTicket, InventoryItem, Customer, DashboardStats } from './types/restaurant';

const getApiOrigin = (): string | null => {
  const configured = import.meta.env.VITE_API_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  if (typeof window !== 'undefined') {
    const { hostname } = window.location;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:3001';
    }
  }
  return null;
};

const apiOrigin = getApiOrigin();

const api = axios.create({
  baseURL: apiOrigin ? `${apiOrigin}/api/v1` : undefined,
  timeout: 5000,
});

async function safeGet<T>(path: string, label: string): Promise<T | null> {
  if (!apiOrigin) return null;
  try {
    const res = await api.get<T>(path);
    return res.data;
  } catch (error) {
    console.warn(`API ${label} fallback`, error);
    return null;
  }
}

async function safeWrite<T>(
  method: 'post' | 'patch',
  path: string,
  payload: unknown,
  label: string
): Promise<T | null> {
  if (!apiOrigin) return null;
  try {
    const res = await api[method]<T>(path, payload);
    return res.data;
  } catch (error) {
    console.warn(`API ${label} fallback`, error);
    return null;
  }
}

export const fetchDashboardStats = (): Promise<DashboardStats | null> =>
  safeGet<DashboardStats>('/stats', 'fetchDashboardStats');

export const fetchProducts = (): Promise<Product[] | null> =>
  safeGet<Product[]>('/catalog/products', 'fetchProducts');

export const addProductApi = (product: Partial<Product>): Promise<Product | null> =>
  safeWrite<Product>('post', '/catalog/products', product, 'addProduct');

export const toggleProductStockApi = (id: string, stock: boolean): Promise<Product | null> =>
  safeWrite<Product>('patch', `/catalog/products/${id}`, { stock }, 'toggleProductStock');

export const fetchLiveOrders = (): Promise<Order[] | null> =>
  safeGet<Order[]>('/orders', 'fetchLiveOrders');

export const createOrderApi = (orderData: Partial<Order>): Promise<Order | null> =>
  safeWrite<Order>('post', '/orders', orderData, 'createOrder');

export const updateOrderStatusApi = (orderId: string, status: string): Promise<Order | null> =>
  safeWrite<Order>('patch', `/orders/${orderId}/status`, { status }, 'updateOrderStatus');

export const fetchRiders = (): Promise<Rider[] | null> =>
  safeGet<Rider[]>('/riders', 'fetchRiders');

export const assignRiderApi = async (riderId: string, orderId: string): Promise<boolean> => {
  if (!apiOrigin) return false;
  try {
    await axios.put(`${apiOrigin}/delivery/riders/${riderId}/assign`, { orderId });
    return true;
  } catch (error) {
    console.warn('API assignRider fallback', error);
    return false;
  }
};

export const transitionRiderStatusApi = async (riderId: string, action: string): Promise<boolean> => {
  if (!apiOrigin) return false;
  try {
    await axios.put(`${apiOrigin}/delivery/riders/${riderId}/${action}`);
    return true;
  } catch (error) {
    console.warn('API transitionRiderStatus fallback', error);
    return false;
  }
};

export const fetchKitchenTickets = (): Promise<KitchenTicket[] | null> =>
  safeGet<KitchenTicket[]>('/kitchen/tickets', 'fetchKitchenTickets');

export const updateKitchenTicketStatusApi = async (ticketId: string, status: string): Promise<boolean> => {
  const res = await safeWrite('patch', `/kitchen/tickets/${ticketId}/status`, { status }, 'updateKitchenTicketStatus');
  return res !== null;
};

export const fetchInventory = (): Promise<InventoryItem[] | null> =>
  safeGet<InventoryItem[]>('/inventory', 'fetchInventory');

export const adjustInventoryApi = (
  id: string,
  type: 'restock' | 'wastage' | 'audit',
  quantity: number
): Promise<InventoryItem | null> =>
  safeWrite<InventoryItem>('post', '/inventory', { id, type, quantity }, 'adjustInventory');

export const fetchCustomers = (): Promise<Customer[] | null> =>
  safeGet<Customer[]>('/customers', 'fetchCustomers');

export default api;
