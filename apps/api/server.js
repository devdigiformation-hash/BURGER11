import http from 'http';
import { Server } from 'socket.io';

const PORT = process.env.PORT || 3001;

// Seed data
let stats = {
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

let products = [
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

let orders = [
  { id: '00124', customerName: 'Usman Rafiq', phone: '0321-4905145', items: [{ name: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', qty: 1, price: 2199 }], itemSummary: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', total: 2199, status: 'Preparing', type: 'Delivery', time: '12:45 PM', paymentMethod: 'Cash', paymentStatus: 'Pending', riderId: 'r1', address: 'Bedian Rd, near Amber Hospital, Lahore' },
  { id: '00123', customerName: 'Fatima Noor', phone: '0300-8877665', items: [{ name: 'Crown Crust Stuff Kabab Pizza (M)', qty: 1, price: 1000 }], itemSummary: 'Crown Crust Stuff Kabab Pizza (M)', total: 1000, status: 'Cooking', type: 'Dine-In', time: '12:42 PM', paymentMethod: 'Card', paymentStatus: 'Paid', riderId: null, address: 'Table 4' },
  { id: '00122', customerName: 'Bilal Cheema', phone: '0333-4455667', items: [{ name: 'Zinger Burger x2 + Loaded Fries', qty: 1, price: 1060 }], itemSummary: 'Zinger Burger x2 + Loaded Fries', total: 1060, status: 'Ready', type: 'Takeaway', time: '12:38 PM', paymentMethod: 'JazzCash', paymentStatus: 'Paid', riderId: null, address: 'Counter Pickup' },
  { id: '00121', customerName: 'Zainab Malik', phone: '0345-1122334', items: [{ name: 'Combo 5', qty: 1, price: 750 }], itemSummary: 'Combo 5 (1 Small Pizza + 1 Zinger + Half Coke)', total: 750, status: 'Picked Up', type: 'Delivery', time: '12:32 PM', paymentMethod: 'Easypaisa', paymentStatus: 'Paid', riderId: 'r2', address: 'Haji Park Gohawa, Lahore' },
  { id: '00120', customerName: 'Kamran Ali', phone: '0312-9988776', items: [{ name: 'Yum Pump Grilled Burger + Large Fries', qty: 1, price: 650 }], itemSummary: 'Yum Pump Grilled Burger + Large Fries', total: 650, status: 'Delivered', type: 'Delivery', time: '12:28 PM', paymentMethod: 'Cash', paymentStatus: 'Paid', riderId: 'r5', address: 'DHA Phase 5, Lahore' },
  { id: '00119', customerName: 'Tariq Mehmood', phone: '0301-3344556', items: [{ name: 'Loaded Fries', qty: 1, price: 500 }], itemSummary: 'Loaded Fries', total: 500, status: 'Preparing', type: 'Dine-In', time: '12:25 PM', paymentMethod: 'Cash', paymentStatus: 'Paid', riderId: null, address: 'Table 2' },
];

let riders = [
  { id: 'r1', name: 'Ali Raza', phone: '0321-1122334', status: 'On Delivery', location: '1.2 km (Bedian Rd)', currentOrderId: '00124', totalDeliveries: 16, totalEarnings: 2400, icon: 'https://i.pravatar.cc/150?img=12', latitude: 31.4721, longitude: 74.4124 },
  { id: 'r2', name: 'Usman Gujjar', phone: '0300-5566778', status: 'On Delivery', location: '2.5 km (Gohawa Phatak)', currentOrderId: '00121', totalDeliveries: 19, totalEarnings: 2850, icon: 'https://i.pravatar.cc/150?img=13', latitude: 31.4688, longitude: 74.4215 },
  { id: 'r3', name: 'Hassan Butt', phone: '0333-8899001', status: 'To Restaurant', location: '0.4 km (Amber Hospital)', currentOrderId: null, totalDeliveries: 11, totalEarnings: 1650, icon: 'https://i.pravatar.cc/150?img=14', latitude: 31.4745, longitude: 74.4098 },
  { id: 'r4', name: 'Ahmed Bajwa', phone: '0346-2233445', status: 'Available', location: 'At Branch', currentOrderId: null, totalDeliveries: 14, totalEarnings: 2100, icon: 'https://i.pravatar.cc/150?img=15', latitude: 31.4735, longitude: 74.4112 },
  { id: 'r5', name: 'Zain Malik', phone: '0302-6677889', status: 'On Delivery', location: '3.8 km (DHA Phase 5)', currentOrderId: '00120', totalDeliveries: 25, totalEarnings: 3750, icon: 'https://i.pravatar.cc/150?img=16', latitude: 31.4589, longitude: 74.3980 },
];

let inventory = [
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

let customers = [
  { id: 'c1', name: 'Hamza Tariq', phone: '0321-4905145', email: 'hamza.t@example.com', address: 'Bedian Rd, near Amber Hospital, Lahore', totalOrders: 14, totalSpent: 18450 },
  { id: 'c2', name: 'Sara Ahmed', phone: '0300-1122334', email: 'sara.ahmed@example.com', address: 'DHA Phase 5, Lahore', totalOrders: 9, totalSpent: 11200 },
  { id: 'c3', name: 'Bilal Khan', phone: '0333-5551234', email: 'bilal.k@example.com', address: 'Askari 10, Lahore', totalOrders: 21, totalSpent: 24600 },
  { id: 'c4', name: 'Zubair Shah', phone: '0345-8889999', email: 'zubair.shah@example.com', address: 'Cantt, Lahore', totalOrders: 6, totalSpent: 5900 },
  { id: 'c5', name: 'Ayesha Noor', phone: '0312-3334444', email: 'ayesha.noor@example.com', address: 'Haji Park Gohawa, Lahore', totalOrders: 18, totalSpent: 16800 },
  { id: 'c6', name: 'Usman Ghani', phone: '0301-7776655', email: 'usman.g@example.com', address: 'Ring Road Interchange, Lahore', totalOrders: 10, totalSpent: 9400 },
];

let kitchenTickets = [
  { id: 'k1', orderId: '00124', station: 'Burger & Pizza Station', items: [{ name: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', qty: 1, note: 'Extra garlic sauce' }], status: 'preparing', timeElapsed: '12m', createdTime: '12:45 PM' },
  { id: 'k2', orderId: '00123', station: 'Pizza Oven', items: [{ name: 'Crown Crust Stuff Kabab Pizza (Medium)', qty: 1, note: 'Well baked, extra cheese' }], status: 'cooking', timeElapsed: '8m', createdTime: '12:42 PM' },
  { id: 'k3', orderId: '00122', station: 'Burger & Fryer Station', items: [{ name: 'Zinger Burger', qty: 2, note: 'Extra spicy' }, { name: 'Loaded Fries', qty: 1 }], status: 'ready', timeElapsed: '4m', createdTime: '12:38 PM' },
  { id: 'k4', orderId: '00119', station: 'Fryer Station', items: [{ name: 'Loaded Fries', qty: 1, note: 'Jalapeno on top' }], status: 'preparing', timeElapsed: '15m', createdTime: '12:25 PM' },
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const method = req.method;

  // 1. Stats
  if (pathname === '/api/v1/stats' && method === 'GET') {
    return sendJson(res, 200, stats);
  }

  // 2. Catalog / Products
  if (pathname === '/api/v1/catalog/products') {
    if (method === 'GET') {
      return sendJson(res, 200, products);
    }
    if (method === 'POST') {
      const body = await parseBody(req);
      const newProduct = {
        id: `p${Date.now()}`,
        name: body.name || 'New Item',
        category: body.category || 'Burgers',
        price: Number(body.price) || 0,
        stock: body.stock !== false,
        image: body.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
        description: body.description || '',
      };
      products.push(newProduct);
      return sendJson(res, 201, newProduct);
    }
  }

  if (pathname.startsWith('/api/v1/catalog/products/') && method === 'PATCH') {
    const id = pathname.split('/').pop();
    const body = await parseBody(req);
    const prod = products.find((p) => p.id === id);
    if (prod) {
      Object.assign(prod, body);
      return sendJson(res, 200, prod);
    }
    return sendJson(res, 404, { error: 'Product not found' });
  }

  // 3. Orders
  if (pathname === '/api/v1/orders') {
    if (method === 'GET') {
      return sendJson(res, 200, orders);
    }
    if (method === 'POST') {
      const body = await parseBody(req);
      const newId = String(orders.length + 125).padStart(5, '0');
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const newOrder = {
        id: newId,
        customerName: body.customerName || 'Walk-in Customer',
        phone: body.phone || '0300-0000000',
        items: body.items || [],
        itemSummary: (body.items || []).map((i) => `${i.name}${i.qty > 1 ? ` x${i.qty}` : ''}`).join(', ') || 'Custom Order',
        total: Number(body.total) || 0,
        status: 'Preparing',
        type: body.type || 'Dine-In',
        time: timeStr,
        paymentMethod: body.paymentMethod || 'Cash',
        paymentStatus: body.paymentStatus || 'Paid',
        riderId: body.riderId || null,
        address: body.address || 'Table / Counter',
      };

      orders.unshift(newOrder);

      kitchenTickets.unshift({
        id: `k${Date.now()}`,
        orderId: newId,
        station: 'Burger Station',
        items: newOrder.items,
        status: 'preparing',
        timeElapsed: '0m',
        createdTime: timeStr,
      });

      const bun = inventory.find((i) => i.id === 'inv4');
      if (bun && bun.currentQty > 0) bun.currentQty = Math.max(0, bun.currentQty - (newOrder.items.length || 1));

      stats.totalOrders += 1;
      stats.pending += 1;
      stats.totalRevenue += newOrder.total;
      stats.formattedRevenue = `PKR ${stats.totalRevenue.toLocaleString()}`;

      io.emit('newOrder', newOrder);
      io.emit('statsUpdated', stats);

      return sendJson(res, 201, newOrder);
    }
  }

  if (pathname.match(/^\/api\/v1\/orders\/[^/]+\/status$/) && method === 'PATCH') {
    const parts = pathname.split('/');
    const orderId = parts[parts.length - 2];
    const body = await parseBody(req);
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      const oldStatus = order.status;
      order.status = body.status;
      if (body.status === 'Delivered' && oldStatus !== 'Delivered') {
        stats.delivered += 1;
        stats.pending = Math.max(0, stats.pending - 1);
      }
      io.emit('orderStatusChanged', { orderId, status: body.status });
      return sendJson(res, 200, order);
    }
    return sendJson(res, 404, { error: 'Order not found' });
  }

  // 4. Riders & Delivery API
  if ((pathname === '/api/v1/riders' || pathname === '/api/v1/riders/active') && method === 'GET') {
    return sendJson(res, 200, riders);
  }

  if ((pathname === '/delivery/riders/location' || pathname === '/api/v1/riders/location') && method === 'PUT') {
    const body = await parseBody(req);
    const rider = riders.find((r) => r.id === body.riderId);
    if (rider) {
      if (body.latitude) rider.latitude = body.latitude;
      if (body.longitude) rider.longitude = body.longitude;
      if (body.status) rider.status = body.status;
      if (body.currentOrderId) rider.currentOrderId = body.currentOrderId;
      io.of('/riders').emit('updateLocation', { ...rider, timestamp: new Date().toISOString() });
      return sendJson(res, 200, { success: true, rider });
    }
    return sendJson(res, 404, { error: 'Rider not found' });
  }

  if (pathname.match(/^\/delivery\/riders\/[^/]+\/assign$/) && method === 'PUT') {
    const riderId = pathname.split('/')[3];
    const body = await parseBody(req);
    const rider = riders.find((r) => r.id === riderId);
    if (rider) {
      rider.status = 'On Delivery';
      rider.currentOrderId = body.orderId;
      const order = orders.find((o) => o.id === body.orderId);
      if (order) order.riderId = riderId;
      return sendJson(res, 200, { success: true, rider });
    }
    return sendJson(res, 404, { error: 'Rider not found' });
  }

  if (pathname.match(/^\/delivery\/riders\/[^/]+\/(accept|en-route-restaurant|picked-up|en-route-customer|delivered|failed-delivery|returned)$/) && method === 'PUT') {
    const parts = pathname.split('/');
    const riderId = parts[3];
    const action = parts[4];
    const rider = riders.find((r) => r.id === riderId);
    if (rider) {
      const statusMap = {
        'accept': 'Accepted',
        'en-route-restaurant': 'To Restaurant',
        'picked-up': 'Picked Up',
        'en-route-customer': 'On Delivery',
        'delivered': 'Delivered',
        'failed-delivery': 'Failed Delivery',
        'returned': 'Available',
      };
      rider.status = statusMap[action] || rider.status;
      if (action === 'delivered') {
        rider.totalDeliveries += 1;
        rider.totalEarnings += 150;
        rider.status = 'Available';
        rider.currentOrderId = null;
      }
      return sendJson(res, 200, { success: true, rider });
    }
    return sendJson(res, 404, { error: 'Rider not found' });
  }

  // 5. Kitchen Tickets (KDS)
  if (pathname === '/api/v1/kitchen/tickets' && method === 'GET') {
    return sendJson(res, 200, kitchenTickets);
  }

  if (pathname.match(/^\/api\/v1\/kitchen\/tickets\/[^/]+\/status$/) && method === 'PATCH') {
    const parts = pathname.split('/');
    const ticketId = parts[parts.length - 2];
    const body = await parseBody(req);
    const ticket = kitchenTickets.find((k) => k.id === ticketId);
    if (ticket) {
      ticket.status = body.status;
      return sendJson(res, 200, ticket);
    }
    return sendJson(res, 404, { error: 'Ticket not found' });
  }

  // 6. Inventory
  if (pathname === '/api/v1/inventory') {
    if (method === 'GET') {
      return sendJson(res, 200, inventory);
    }
    if (method === 'POST') {
      const body = await parseBody(req);
      const item = inventory.find((i) => i.id === body.id);
      if (item) {
        if (body.type === 'restock') item.currentQty += Number(body.quantity);
        if (body.type === 'wastage') item.currentQty = Math.max(0, item.currentQty - Number(body.quantity));
        if (body.type === 'audit') item.currentQty = Number(body.quantity);
        item.lowStock = item.currentQty <= item.reorderThreshold;
        return sendJson(res, 200, item);
      }
      return sendJson(res, 404, { error: 'Ingredient not found' });
    }
  }

  // 7. Customers CRM
  if (pathname === '/api/v1/customers' && method === 'GET') {
    return sendJson(res, 200, customers);
  }

  // 8. Reports & Analytics
  if (pathname === '/api/v1/reports' && method === 'GET') {
    const reportData = {
      dailyRevenue: 48750,
      totalOrders: 124,
      avgOrderValue: 393,
      sources: [
        { name: 'In App', value: 52, percentage: '52%' },
        { name: 'Website', value: 23, percentage: '23%' },
        { name: 'Walk-in', value: 15, percentage: '15%' },
        { name: 'Others', value: 10, percentage: '10%' },
      ],
      paymentBreakdown: [
        { method: 'Cash', count: 68, amount: 26800 },
        { method: 'Card', count: 24, amount: 10500 },
        { method: 'JazzCash', count: 18, amount: 6950 },
        { method: 'Easypaisa', count: 14, amount: 4500 },
      ],
      hourly: [
        { time: '8 AM', orders: 15, revenue: 1200 },
        { time: '10 AM', orders: 30, revenue: 3000 },
        { time: '12 PM', orders: 85, revenue: 8500 },
        { time: '2 PM', orders: 120, revenue: 12000 },
        { time: '4 PM', orders: 60, revenue: 6000 },
        { time: '6 PM', orders: 90, revenue: 9000 },
        { time: '8 PM', orders: 140, revenue: 14000 },
        { time: '10 PM', orders: 40, revenue: 4000 },
      ],
    };
    return sendJson(res, 200, reportData);
  }

  // Health check / root
  if (pathname === '/' || pathname === '/health') {
    return sendJson(res, 200, {
      status: 'online',
      system: 'Burger 11 Restaurant OS API',
      branch: 'Bedian Rd, near to Amber Hospital, Haji Park Gohawa, Lahore',
      phone: '0321 4905145',
      owner: 'Hamza Arif',
      version: '1.0.0',
    });
  }

  return sendJson(res, 404, { error: 'Route not found' });
});

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  },
});

io.of('/riders').on('connection', (socket) => {
  socket.on('subscribeToRider', (data) => {
    socket.join(`rider_${data.riderId}`);
  });
  socket.on('updateLocation', (data) => {
    io.of('/riders').emit('updateLocation', data);
  });
});

io.on('connection', (socket) => {
  socket.emit('connected', { message: 'Connected to Burger 11 Restaurant OS Realtime Server' });
});

server.listen(PORT, () => {
  console.log(`🍔 Burger 11 Restaurant OS API running on http://localhost:${PORT}`);
});
