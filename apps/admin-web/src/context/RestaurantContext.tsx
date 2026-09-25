import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Product, Order, Rider, KitchenTicket, InventoryItem, Customer, DashboardStats, OwnerProfile } from '../types/restaurant';
import {
  fetchDashboardStats,
  fetchProducts,
  fetchLiveOrders,
  fetchRiders,
  fetchKitchenTickets,
  fetchInventory,
  fetchCustomers,
  createOrderApi,
  updateOrderStatusApi,
  assignRiderApi,
  transitionRiderStatusApi,
  updateKitchenTicketStatusApi,
  addProductApi,
  toggleProductStockApi,
  adjustInventoryApi,
} from '../api';

export interface CartItem {
  product: Product;
  qty: number;
  modifiers: string[];
}

interface RestaurantContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stats: DashboardStats;
  products: Product[];
  orders: Order[];
  riders: Rider[];
  kitchenTickets: KitchenTicket[];
  inventory: InventoryItem[];
  customers: Customer[];
  cart: CartItem[];
  addToCart: (product: Product, modifiers?: string[]) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    type: 'Dine-In' | 'Takeaway' | 'Delivery';
    paymentMethod: 'Cash' | 'Card' | 'JazzCash' | 'Easypaisa' | 'Raast';
  }) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  advanceKitchenTicket: (ticketId: string) => Promise<void>;
  assignRiderToOrder: (riderId: string, orderId: string) => Promise<void>;
  transitionRider: (riderId: string, action: string) => Promise<void>;
  toggleStock: (productId: string) => Promise<void>;
  addNewProduct: (product: Partial<Product>) => Promise<void>;
  adjustStock: (id: string, type: 'restock' | 'wastage' | 'audit', quantity: number) => Promise<void>;
  printReceiptOrder: Order | null;
  setPrintReceiptOrder: (order: Order | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addCustomer: (customer: { name: string; phone: string; email: string; address: string }) => void;
  ownerProfile: OwnerProfile;
  updateOwnerProfile: (profile: Partial<OwnerProfile>) => void;
}

const defaultStats: DashboardStats = {
  totalOrders: 124,
  trendOrders: '+12%',
  onlineOrders: 86,
  trendOnline: '+18%',
  delivered: 71,
  trendDelivered: '+15%',
  pending: 27,
  trendPending: '-6%',
  totalRevenue: 48750,
  formattedRevenue: 'PKR 48,750',
  trendRevenue: '+20%',
};

const initialProducts: Product[] = [
  // 1. Deals / Combos
  { id: 'b11-c1', name: 'Combo 1', category: 'Deals / Combos', price: 2199, stock: true, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=85', description: '4 Zinger + 1 Large Pizza + 1.5 Liter Coke' },
  { id: 'b11-c2', name: 'Combo 2', category: 'Deals / Combos', price: 2199, stock: true, image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=600&q=85', description: '1 L Pizza + 1 M Pizza + 1 S Pizza + 1.5 Liter Coke' },
  { id: 'b11-c3', name: 'Combo 3', category: 'Deals / Combos', price: 2099, stock: true, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=85', description: '2 Medium Pizza + 2 Zinger Burger + 1.5 Liter Coke' },
  { id: 'b11-c4', name: 'Combo 4', category: 'Deals / Combos', price: 1500, stock: true, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=85', description: '5 Zinger + Free 1.5 Liter Coke' },
  { id: 'b11-c5', name: 'Combo 5', category: 'Deals / Combos', price: 750, stock: true, image: 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=600&q=85', description: '1 Small Pizza + 1 Zinger Burger + 1 Half Coke' },
  { id: 'b11-c6', name: 'Combo 6', category: 'Deals / Combos', price: 1500, stock: true, image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&q=85', description: '1 Medium Pizza + 2 Zinger Burger + 1.5 Liter Coke' },
  { id: 'b11-c7', name: 'Family Feast Combo', category: 'Deals / Combos', price: 2199, stock: true, image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600&q=85', description: '1 L Pizza + 1 M Pizza + 1 S Pizza + 1.5 Liter Coke' },
  { id: 'b11-c8', name: 'Triple Treat Combo', category: 'Deals / Combos', price: 1599, stock: true, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=85', description: '1 Medium Pizza, 2 Zingers Burgers, 1.5L Drink' },

  // 2. Pizza Flavours (Regular: Small: 400, Medium: 700, Large: 1000)
  { id: 'b11-p1', name: 'Chicken Tikka Pizza', category: 'Pizza Flavours', price: 700, stock: true, sizes: { Small: 400, Medium: 700, Large: 1000 }, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=85', description: 'Traditional tikka chunks, crisp onions, rich mozzarella cheese' },
  { id: 'b11-p2', name: 'Chicken Fajita Pizza', category: 'Pizza Flavours', price: 700, stock: true, sizes: { Small: 400, Medium: 700, Large: 1000 }, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=85', description: 'Spicy chicken, bell peppers, fresh onions, mozzarella' },
  { id: 'b11-p3', name: 'Seekh Kabab Pizza', category: 'Pizza Flavours', price: 700, stock: true, sizes: { Small: 400, Medium: 700, Large: 1000 }, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=85', description: 'Chunks of seasoned seekh kabab, special sauce, cheese' },
  { id: 'b11-p4', name: 'Chicken Supreme Pizza', category: 'Pizza Flavours', price: 700, stock: true, sizes: { Small: 400, Medium: 700, Large: 1000 }, image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600&q=85', description: 'Loaded with chicken chunks, sausages, black olives, veggies' },
  { id: 'b11-p5', name: 'Chicken Mexican Pizza', category: 'Pizza Flavours', price: 700, stock: true, sizes: { Small: 400, Medium: 700, Large: 1000 }, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=85', description: 'Spicy jalapenos, Mexican sauce, tender chicken shreds' },
  { id: 'b11-p6', name: 'Beef Pepperoni Pizza', category: 'Pizza Flavours', price: 700, stock: true, sizes: { Small: 400, Medium: 700, Large: 1000 }, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=85', description: 'Classic beef pepperoni slices, extra mozzarella layer' },

  // 3. Special Pizzas
  { id: 'b11-sp1', name: 'Special Spin Roll', category: 'Special Pizzas', price: 1000, stock: true, sizes: { Small: 500, Medium: 1000, Large: 1500 }, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=85', description: 'Spicy chicken, melted cheese aur special sauce ka perfect roll' },
  { id: 'b11-sp2', name: 'Cheesy Creamy Tikka Pizza', category: 'Special Pizzas', price: 1000, stock: true, sizes: { Small: 500, Medium: 1000, Large: 1500 }, image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=600&q=85', description: 'Spicy chicken tikka with creamy white sauce & extra melted cheese' },
  { id: 'b11-sp3', name: 'Crown Crust Stuff Kabab Pizza', category: 'Special Pizzas', price: 1000, stock: true, sizes: { Small: 500, Medium: 1000, Large: 1500 }, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=85', description: '👑 King of pizzas with delicious kabab stuffed crust' },
  { id: 'b11-sp4', name: 'Special D Shape Pizza', category: 'Special Pizzas', price: 800, stock: true, sizes: { Small: 450, Medium: 800, Large: 1100 }, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&q=85', description: 'Unique folded D-shape crust stuffed with special spices & cheese' },

  // 4. Fast Food Items
  { id: 'b11-f1', name: 'Zinger Burger', category: 'Fast Food Items', price: 280, stock: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=85', description: 'Crispy fried chicken fillet, mayo, fresh garden lettuce on toasted bun' },
  { id: 'b11-f2', name: 'Shawarma', category: 'Fast Food Items', price: 200, stock: true, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=85', description: 'Tender chicken slices, pickles, garlic sauce rolled in pita bread' },
  { id: 'b11-f3', name: 'Paratha Roll', category: 'Fast Food Items', price: 300, stock: true, image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?w=600&q=85', description: 'Crispy paratha wrap stuffed with spiced chicken boti and green chutney' },
  { id: 'b11-f4', name: 'Yum Pump Grilled Burger', category: 'Fast Food Items', price: 350, stock: true, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=85', description: 'Juicy flame-grilled patty, signature pump sauce, melted cheese slice' },
  { id: 'b11-f5', name: 'Club Sandwich', category: 'Fast Food Items', price: 400, stock: true, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=85', description: 'Triple layer toasted sandwich with shredded chicken, fried egg, cheese' },
  { id: 'b11-f6', name: 'Zinger Shawarma', category: 'Fast Food Items', price: 280, stock: true, image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&q=85', description: 'Crispy zinger crunch pieces with garlic mayo inside pita bread' },

  // 5. Fries
  { id: 'b11-fr1', name: 'Small Fries', category: 'Fries', price: 200, stock: true, image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=600&q=85', description: 'Classic golden salted fries cooked to crunchy perfection' },
  { id: 'b11-fr2', name: 'Large Fries', category: 'Fries', price: 300, stock: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=85', description: 'Golden salted fries, generous jumbo sharing portion' },
  { id: 'b11-fr3', name: 'Loaded Fries', category: 'Fries', price: 500, stock: true, image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600&q=85', description: 'Crispy fries topped with melted cheddar, chicken tikka chunks & spicy sauces' },
];

const initialOrders: Order[] = [
  { id: '00124', customerName: 'Usman Rafiq', phone: '0321-4905145', items: [{ name: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', qty: 1, price: 2199 }], itemSummary: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', total: 2199, status: 'Preparing', type: 'Delivery', time: '12:45 PM', paymentMethod: 'Cash', paymentStatus: 'Pending', riderId: 'r1', address: 'Bedian Rd, near Amber Hospital, Lahore' },
  { id: '00123', customerName: 'Fatima Noor', phone: '0300-8877665', items: [{ name: 'Crown Crust Stuff Kabab Pizza (M)', qty: 1, price: 1000 }], itemSummary: 'Crown Crust Stuff Kabab Pizza (M)', total: 1000, status: 'Cooking', type: 'Dine-In', time: '12:42 PM', paymentMethod: 'Card', paymentStatus: 'Paid', riderId: null, address: 'Table 4' },
  { id: '00122', customerName: 'Bilal Cheema', phone: '0333-4455667', items: [{ name: 'Zinger Burger x2 + Loaded Fries', qty: 1, price: 1060 }], itemSummary: 'Zinger Burger x2 + Loaded Fries', total: 1060, status: 'Ready', type: 'Takeaway', time: '12:38 PM', paymentMethod: 'JazzCash', paymentStatus: 'Paid', riderId: null, address: 'Counter Pickup' },
  { id: '00121', customerName: 'Zainab Malik', phone: '0345-1122334', items: [{ name: 'Combo 5', qty: 1, price: 750 }], itemSummary: 'Combo 5 (1 Small Pizza + 1 Zinger + Half Coke)', total: 750, status: 'Picked Up', type: 'Delivery', time: '12:32 PM', paymentMethod: 'Easypaisa', paymentStatus: 'Paid', riderId: 'r2', address: 'Haji Park Gohawa, Lahore' },
  { id: '00120', customerName: 'Kamran Ali', phone: '0312-9988776', items: [{ name: 'Yum Pump Grilled Burger + Large Fries', qty: 1, price: 650 }], itemSummary: 'Yum Pump Grilled Burger + Large Fries', total: 650, status: 'Delivered', type: 'Delivery', time: '12:28 PM', paymentMethod: 'Cash', paymentStatus: 'Paid', riderId: 'r5', address: 'DHA Phase 5, Lahore' },
  { id: '00119', customerName: 'Tariq Mehmood', phone: '0301-3344556', items: [{ name: 'Loaded Fries', qty: 1, price: 500 }], itemSummary: 'Loaded Fries', total: 500, status: 'Preparing', type: 'Dine-In', time: '12:25 PM', paymentMethod: 'Cash', paymentStatus: 'Paid', riderId: null, address: 'Table 2' },
];

const initialRiders: Rider[] = [
  { id: 'r1', name: 'Ali Raza', phone: '0321-1122334', status: 'On Delivery', location: '1.2 km (Bedian Rd)', currentOrderId: '00124', totalDeliveries: 16, totalEarnings: 2400, icon: 'https://i.pravatar.cc/150?img=12', latitude: 31.4721, longitude: 74.4124 },
  { id: 'r2', name: 'Usman Gujjar', phone: '0300-5566778', status: 'On Delivery', location: '2.5 km (Gohawa Phatak)', currentOrderId: '00121', totalDeliveries: 19, totalEarnings: 2850, icon: 'https://i.pravatar.cc/150?img=13', latitude: 31.4688, longitude: 74.4215 },
  { id: 'r3', name: 'Hassan Butt', phone: '0333-8899001', status: 'To Restaurant', location: '0.4 km (Amber Hospital)', currentOrderId: null, totalDeliveries: 11, totalEarnings: 1650, icon: 'https://i.pravatar.cc/150?img=14', latitude: 31.4745, longitude: 74.4098 },
  { id: 'r4', name: 'Ahmed Bajwa', phone: '0346-2233445', status: 'Available', location: 'At Branch', currentOrderId: null, totalDeliveries: 14, totalEarnings: 2100, icon: 'https://i.pravatar.cc/150?img=15', latitude: 31.4735, longitude: 74.4112 },
  { id: 'r5', name: 'Zain Malik', phone: '0302-6677889', status: 'On Delivery', location: '3.8 km (DHA Phase 5)', currentOrderId: '00120', totalDeliveries: 25, totalEarnings: 3750, icon: 'https://i.pravatar.cc/150?img=16', latitude: 31.4589, longitude: 74.3980 },
];

const initialInventory: InventoryItem[] = [
  { id: 'inv1', ingredient: 'Chicken Zinger Fillets', currentQty: 6, unit: 'kg', reorderThreshold: 10, lowStock: true, costPerUnit: 850 },
  { id: 'inv2', ingredient: 'Mozzarella Cheese', currentQty: 2, unit: 'kg', reorderThreshold: 5, lowStock: true, costPerUnit: 1450 },
  { id: 'inv3', ingredient: 'Pizza Dough', currentQty: 18, unit: 'pcs', reorderThreshold: 20, lowStock: true, costPerUnit: 70 },
  { id: 'inv4', ingredient: 'Burger Buns (Brioche)', currentQty: 12, unit: 'pcs', reorderThreshold: 50, lowStock: true, costPerUnit: 50 },
  { id: 'inv5', ingredient: 'Coke 1.5L Bottles', currentQty: 8, unit: 'pcs', reorderThreshold: 24, lowStock: true, costPerUnit: 160 },
  { id: 'inv6', ingredient: 'Frying Oil', currentQty: 25, unit: 'liters', reorderThreshold: 15, lowStock: false, costPerUnit: 550 },
  { id: 'inv7', ingredient: 'Potatoes (Fries)', currentQty: 40, unit: 'kg', reorderThreshold: 20, lowStock: false, costPerUnit: 90 },
  { id: 'inv8', ingredient: 'Chicken Tikka Boti', currentQty: 15, unit: 'kg', reorderThreshold: 8, lowStock: false, costPerUnit: 900 },
  { id: 'inv9', ingredient: 'Burger 11 Signature Sauce', currentQty: 10, unit: 'liters', reorderThreshold: 4, lowStock: false, costPerUnit: 400 },
  { id: 'inv10', ingredient: 'Shawarma Pita Breads', currentQty: 30, unit: 'pcs', reorderThreshold: 15, lowStock: false, costPerUnit: 35 },
];

const initialCustomers: Customer[] = [
  { id: 'c1', name: 'Hamza Tariq', phone: '0321-4905145', email: 'hamza.t@example.com', address: 'Bedian Rd, near Amber Hospital, Lahore', totalOrders: 14, totalSpent: 18450 },
  { id: 'c2', name: 'Sara Ahmed', phone: '0300-1122334', email: 'sara.ahmed@example.com', address: 'DHA Phase 5, Lahore', totalOrders: 9, totalSpent: 11200 },
  { id: 'c3', name: 'Bilal Khan', phone: '0333-5551234', email: 'bilal.k@example.com', address: 'Askari 10, Lahore', totalOrders: 21, totalSpent: 24600 },
  { id: 'c4', name: 'Zubair Shah', phone: '0345-8889999', email: 'zubair.shah@example.com', address: 'Cantt, Lahore', totalOrders: 6, totalSpent: 5900 },
  { id: 'c5', name: 'Ayesha Noor', phone: '0312-3334444', email: 'ayesha.noor@example.com', address: 'Haji Park Gohawa, Lahore', totalOrders: 18, totalSpent: 16800 },
  { id: 'c6', name: 'Usman Ghani', phone: '0301-7776655', email: 'usman.g@example.com', address: 'Ring Road Interchange, Lahore', totalOrders: 10, totalSpent: 9400 },
];

const initialKitchenTickets: KitchenTicket[] = [
  { id: 'k1', orderId: '00124', station: 'Burger & Pizza Station', items: [{ name: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', qty: 1, note: 'Extra garlic sauce' }], status: 'preparing', timeElapsed: '12m', createdTime: '12:45 PM' },
  { id: 'k2', orderId: '00123', station: 'Pizza Oven', items: [{ name: 'Crown Crust Stuff Kabab Pizza (Medium)', qty: 1, note: 'Well baked, extra cheese' }], status: 'cooking', timeElapsed: '8m', createdTime: '12:42 PM' },
  { id: 'k3', orderId: '00122', station: 'Burger & Fryer Station', items: [{ name: 'Zinger Burger', qty: 2, note: 'Extra spicy' }, { name: 'Loaded Fries', qty: 1 }], status: 'ready', timeElapsed: '4m', createdTime: '12:38 PM' },
  { id: 'k4', orderId: '00119', station: 'Fryer Station', items: [{ name: 'Loaded Fries', qty: 1, note: 'Jalapeno on top' }], status: 'preparing', timeElapsed: '15m', createdTime: '12:25 PM' },
];

const defaultOwnerProfile: OwnerProfile = {
  name: 'Hamza Arif',
  urduName: 'حمزہ عارف',
  role: 'Owner & Managing Director',
  phone: '0321 4905145',
  email: 'hamzaarif.burger11@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1548778797-7d8cf3eefd24?w=200&q=80',
  branchName: 'Bedian Branch',
  branchAddress: 'Bedian Rd, near to Amber Hospital, Haji Park Gohawa, Lahore',
};

const RestaurantContext = createContext<RestaurantContextType | null>(null);

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<DashboardStats>(defaultStats);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [riders, setRiders] = useState<Rider[]>(initialRiders);
  const [kitchenTickets, setKitchenTickets] = useState<KitchenTicket[]>(initialKitchenTickets);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [printReceiptOrder, setPrintReceiptOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [ownerProfile, setOwnerProfile] = useState<OwnerProfile>(() => {
    try {
      const saved = localStorage.getItem('burger11_owner_profile');
      if (saved) return { ...defaultOwnerProfile, ...JSON.parse(saved) };
    } catch (e) {}
    return defaultOwnerProfile;
  });

  const updateOwnerProfile = (newProfile: Partial<OwnerProfile>) => {
    setOwnerProfile((prev) => {
      const updated = { ...prev, ...newProfile };
      try {
        localStorage.setItem('burger11_owner_profile', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    showToast('Owner profile details updated successfully!');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync with API on mount
  useEffect(() => {
    const loadFromApi = async () => {
      const apiStats = await fetchDashboardStats();
      if (apiStats) setStats(apiStats);

      const apiProducts = await fetchProducts();
      if (apiProducts && apiProducts.length > 0) setProducts(apiProducts);

      const apiOrders = await fetchLiveOrders();
      if (apiOrders && apiOrders.length > 0) setOrders(apiOrders);

      const apiRiders = await fetchRiders();
      if (apiRiders && apiRiders.length > 0) setRiders(apiRiders);

      const apiKds = await fetchKitchenTickets();
      if (apiKds && apiKds.length > 0) setKitchenTickets(apiKds);

      const apiInv = await fetchInventory();
      if (apiInv && apiInv.length > 0) setInventory(apiInv);

      const apiCust = await fetchCustomers();
      if (apiCust && apiCust.length > 0) setCustomers(apiCust);
    };

    loadFromApi();
  }, []);

  const addToCart = (product: Product, modifiers: string[] = []) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1, modifiers }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter((i): i is CartItem => i !== null)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = async (details: {
    customerName: string;
    phone: string;
    address: string;
    type: 'Dine-In' | 'Takeaway' | 'Delivery';
    paymentMethod: 'Cash' | 'Card' | 'JazzCash' | 'Easypaisa' | 'Raast';
  }): Promise<Order> => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    const tax = Math.round(subtotal * 0.16); // 16% Sindh/PRA sales tax
    const total = subtotal + tax;

    const orderPayload = {
      customerName: details.customerName || 'Walk-in Customer',
      phone: details.phone || '0300-0000000',
      address: details.address || 'Bedian Rd, Lahore',
      type: details.type,
      paymentMethod: details.paymentMethod,
      paymentStatus: 'Paid' as const,
      total,
      items: cart.map((i) => ({
        name: i.product.name,
        qty: i.qty,
        price: i.product.price,
      })),
    };

    // Call API
    const apiOrder = await createOrderApi(orderPayload);
    const newOrder: Order = apiOrder || {
      id: String(orders.length + 125).padStart(5, '0'),
      customerName: orderPayload.customerName,
      phone: orderPayload.phone,
      address: orderPayload.address,
      type: orderPayload.type,
      paymentMethod: orderPayload.paymentMethod,
      paymentStatus: 'Paid',
      total,
      status: 'Preparing',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: orderPayload.items,
      itemSummary: orderPayload.items.map((i) => `${i.name} x${i.qty}`).join(', '),
      riderId: null,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Create KDS ticket
    setKitchenTickets((prev) => [
      {
        id: `k${Date.now()}`,
        orderId: newOrder.id,
        station: 'Burger Station',
        items: newOrder.items,
        status: 'preparing',
        timeElapsed: '0m',
        createdTime: newOrder.time,
      },
      ...prev,
    ]);

    // Deduct stock in local inventory
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === 'inv4' && item.currentQty > 0) {
          const newQty = Math.max(0, item.currentQty - cart.length);
          return { ...item, currentQty: newQty, lowStock: newQty <= item.reorderThreshold };
        }
        return item;
      })
    );

    // Update stats
    setStats((prev) => {
      const newTotalRev = prev.totalRevenue + total;
      return {
        ...prev,
        totalOrders: prev.totalOrders + 1,
        pending: prev.pending + 1,
        totalRevenue: newTotalRev,
        formattedRevenue: `PKR ${newTotalRev.toLocaleString()}`,
      };
    });

    clearCart();
    setPrintReceiptOrder(newOrder);
    showToast(`Order #${newOrder.id} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    await updateOrderStatusApi(orderId, status);
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return { ...o, status };
        }
        return o;
      })
    );

    if (status === 'Delivered') {
      setStats((prev) => ({
        ...prev,
        delivered: prev.delivered + 1,
        pending: Math.max(0, prev.pending - 1),
      }));
    }

    showToast(`Order #${orderId} marked as ${status}`);
  };

  const advanceKitchenTicket = async (ticketId: string) => {
    const ticket = kitchenTickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    const nextStatus: Record<string, 'preparing' | 'cooking' | 'ready' | 'completed'> = {
      'new': 'preparing',
      'preparing': 'cooking',
      'cooking': 'ready',
      'ready': 'completed',
    };

    const targetStatus = nextStatus[ticket.status] || 'completed';
    await updateKitchenTicketStatusApi(ticketId, targetStatus);

    setKitchenTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: targetStatus } : t))
    );

    // Also update order status
    const orderStatusMap: Record<string, Order['status']> = {
      'cooking': 'Cooking',
      'ready': 'Ready',
      'completed': 'Delivered',
    };
    if (orderStatusMap[targetStatus]) {
      updateOrderStatus(ticket.orderId, orderStatusMap[targetStatus]);
    }
  };

  const assignRiderToOrder = async (riderId: string, orderId: string) => {
    await assignRiderApi(riderId, orderId);
    setRiders((prev) =>
      prev.map((r) =>
        r.id === riderId ? { ...r, status: 'On Delivery', currentOrderId: orderId } : r
      )
    );
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, riderId } : o))
    );
    showToast(`Rider assigned to Order #${orderId}`);
  };

  const transitionRider = async (riderId: string, action: string) => {
    await transitionRiderStatusApi(riderId, action);
    setRiders((prev) =>
      prev.map((r) => {
        if (r.id === riderId) {
          if (action === 'delivered') {
            return {
              ...r,
              status: 'Available',
              currentOrderId: null,
              totalDeliveries: r.totalDeliveries + 1,
              totalEarnings: r.totalEarnings + 150,
            };
          }
          if (action === 'picked-up') return { ...r, status: 'On Delivery' };
          if (action === 'en-route-restaurant') return { ...r, status: 'To Restaurant' };
          return r;
        }
        return r;
      })
    );
    showToast(`Rider status updated: ${action}`);
  };

  const toggleStock = async (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const newStock = !prod.stock;
    await toggleProductStockApi(productId, newStock);
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: newStock } : p))
    );
    showToast(`${prod.name} marked as ${newStock ? 'In Stock' : 'Out of Stock'}`);
  };

  const addNewProduct = async (productData: Partial<Product>) => {
    const apiProd = await addProductApi(productData);
    const newProduct: Product = apiProd || {
      id: `p${Date.now()}`,
      name: productData.name || 'New Item',
      category: productData.category || 'Burgers',
      price: productData.price || 0,
      stock: true,
      image: productData.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
      description: productData.description || '',
    };
    setProducts((prev) => [...prev, newProduct]);
    showToast(`Added product: ${newProduct.name}`);
  };

  const addCustomer = (customerData: { name: string; phone: string; email: string; address: string }) => {
    const newCust: Customer = {
      id: `c${Date.now()}`,
      name: customerData.name || 'New Customer',
      phone: customerData.phone || '0300-0000000',
      email: customerData.email || 'customer@example.com',
      address: customerData.address || 'Lahore, Pakistan',
      totalOrders: 0,
      totalSpent: 0,
    };
    setCustomers((prev) => [newCust, ...prev]);
    showToast(`Customer "${newCust.name}" added to CRM!`);
  };

  const adjustStock = async (id: string, type: 'restock' | 'wastage' | 'audit', quantity: number) => {
    await adjustInventoryApi(id, type, quantity);
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          let newQty = item.currentQty;
          if (type === 'restock') newQty += quantity;
          if (type === 'wastage') newQty = Math.max(0, newQty - quantity);
          if (type === 'audit') newQty = quantity;
          return {
            ...item,
            currentQty: newQty,
            lowStock: newQty <= item.reorderThreshold,
          };
        }
        return item;
      })
    );
    showToast(`Inventory updated (${type} ${quantity})`);
  };

  return (
    <RestaurantContext.Provider
      value={{
        activeTab,
        setActiveTab,
        stats,
        products,
        orders,
        riders,
        kitchenTickets,
        inventory,
        customers,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        placeOrder,
        updateOrderStatus,
        advanceKitchenTicket,
        assignRiderToOrder,
        transitionRider,
        toggleStock,
        addNewProduct,
        adjustStock,
        printReceiptOrder,
        setPrintReceiptOrder,
        toastMessage,
        showToast,
        searchQuery,
        setSearchQuery,
        addCustomer,
        ownerProfile,
        updateOwnerProfile,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within RestaurantProvider');
  }
  return context;
}
