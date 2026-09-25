import axios from 'axios';
import type { Product, Order, Rider, KitchenTicket, InventoryItem, Customer, DashboardStats } from './types/restaurant';

const api = axios.create({
  baseURL: 'http://localhost:3001/api/v1',
  timeout: 5000,
});

export const fetchDashboardStats = async (): Promise<DashboardStats | null> => {
  try {
    const res = await api.get('/stats');
    return res.data;
  } catch (error) {
    console.warn('API fetchDashboardStats fallback', error);
    return null;
  }
};

export const fetchProducts = async (): Promise<Product[] | null> => {
  try {
    const res = await api.get('/catalog/products');
    return res.data;
  } catch (error) {
    console.warn('API fetchProducts fallback', error);
    return null;
  }
};

export const addProductApi = async (product: Partial<Product>): Promise<Product | null> => {
  try {
    const res = await api.post('/catalog/products', product);
    return res.data;
  } catch (error) {
    console.warn('API addProduct fallback', error);
    return null;
  }
};

export const toggleProductStockApi = async (id: string, stock: boolean): Promise<Product | null> => {
  try {
    const res = await api.patch(`/catalog/products/${id}`, { stock });
    return res.data;
  } catch (error) {
    console.warn('API toggleProductStock fallback', error);
    return null;
  }
};

export const fetchLiveOrders = async (): Promise<Order[] | null> => {
  try {
    const res = await api.get('/orders');
    return res.data;
  } catch (error) {
    console.warn('API fetchLiveOrders fallback', error);
    return null;
  }
};

export const createOrderApi = async (orderData: Partial<Order>): Promise<Order | null> => {
  try {
    const res = await api.post('/orders', orderData);
    return res.data;
  } catch (error) {
    console.warn('API createOrder fallback', error);
    return null;
  }
};

export const updateOrderStatusApi = async (orderId: string, status: string): Promise<Order | null> => {
  try {
    const res = await api.patch(`/orders/${orderId}/status`, { status });
    return res.data;
  } catch (error) {
    console.warn('API updateOrderStatus fallback', error);
    return null;
  }
};

export const fetchRiders = async (): Promise<Rider[] | null> => {
  try {
    const res = await api.get('/riders');
    return res.data;
  } catch (error) {
    console.warn('API fetchRiders fallback', error);
    return null;
  }
};

export const assignRiderApi = async (riderId: string, orderId: string): Promise<boolean> => {
  try {
    await axios.put(`http://localhost:3001/delivery/riders/${riderId}/assign`, { orderId });
    return true;
  } catch (error) {
    console.warn('API assignRider fallback', error);
    return false;
  }
};

export const transitionRiderStatusApi = async (riderId: string, action: string): Promise<boolean> => {
  try {
    await axios.put(`http://localhost:3001/delivery/riders/${riderId}/${action}`);
    return true;
  } catch (error) {
    console.warn('API transitionRiderStatus fallback', error);
    return false;
  }
};

export const fetchKitchenTickets = async (): Promise<KitchenTicket[] | null> => {
  try {
    const res = await api.get('/kitchen/tickets');
    return res.data;
  } catch (error) {
    console.warn('API fetchKitchenTickets fallback', error);
    return null;
  }
};

export const updateKitchenTicketStatusApi = async (ticketId: string, status: string): Promise<boolean> => {
  try {
    await api.patch(`/kitchen/tickets/${ticketId}/status`, { status });
    return true;
  } catch (error) {
    console.warn('API updateKitchenTicketStatus fallback', error);
    return false;
  }
};

export const fetchInventory = async (): Promise<InventoryItem[] | null> => {
  try {
    const res = await api.get('/inventory');
    return res.data;
  } catch (error) {
    console.warn('API fetchInventory fallback', error);
    return null;
  }
};

export const adjustInventoryApi = async (id: string, type: 'restock' | 'wastage' | 'audit', quantity: number): Promise<InventoryItem | null> => {
  try {
    const res = await api.post('/inventory', { id, type, quantity });
    return res.data;
  } catch (error) {
    console.warn('API adjustInventory fallback', error);
    return null;
  }
};

export const fetchCustomers = async (): Promise<Customer[] | null> => {
  try {
    const res = await api.get('/customers');
    return res.data;
  } catch (error) {
    console.warn('API fetchCustomers fallback', error);
    return null;
  }
};

export default api;
