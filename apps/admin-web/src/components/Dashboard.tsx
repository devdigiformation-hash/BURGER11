import { useState } from 'react';
import { 
  Plus, 
  Bike, 
  BarChart2, 
  ShoppingCart, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  ChevronRight, 
  Search as SearchIcon, 
  ChefHat, 
  Users,
  PackagePlus,
  ArrowUp,
  ArrowDown,
  Activity,
  Layers,
  FileSpreadsheet,
  Calendar,
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { useRestaurant } from '../context/RestaurantContext';
import { 
  TIME_PERIODS, 
  PERIOD_DATA, 
  exportExcelReport, 
  type TimePeriod 
} from '../utils/reportsData';

const dataLine = [
  { time: '8 AM', orders: 15, revenue: 1200 },
  { time: '10 AM', orders: 30, revenue: 3000 },
  { time: '12 PM', orders: 85, revenue: 8500 },
  { time: '2 PM', orders: 120, revenue: 12000 },
  { time: '4 PM', orders: 60, revenue: 6000 },
  { time: '6 PM', orders: 90, revenue: 9000 },
  { time: '8 PM', orders: 140, revenue: 14000 },
  { time: '10 PM', orders: 40, revenue: 4000 },
];

const dataPie = [
  { name: 'In App', value: 52, color: '#FF2E4D' },
  { name: 'Website', value: 23, color: '#3B82F6' },
  { name: 'Walk-in', value: 15, color: '#10B981' },
  { name: 'Others', value: 10, color: '#8B5CF6' },
];

export default function Dashboard() {
  const { 
    products, 
    orders, 
    riders, 
    inventory, 
    addToCart, 
    setActiveTab, 
    setPrintReceiptOrder,
    cart,
    showToast,
  } = useRestaurant();

  const [timePeriod, setTimePeriod] = useState<TimePeriod>('24h');
  const currentPeriod = PERIOD_DATA[timePeriod];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [productSearch, setProductSearch] = useState('');

  const handleExport = () => {
    exportExcelReport(timePeriod, orders);
    showToast(`Downloaded Excel audit report for ${currentPeriod.label}!`);
  };

  const categories = ['All', 'Deals / Combos', 'Pizza Flavours', 'Special Pizzas', 'Fast Food Items', 'Fries'];

  const filteredProducts = products.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(productSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const lowStockAlerts = inventory.filter((i) => i.lowStock);

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto pb-4">
      {/* 0. Workstation Period Selector & Quick 1-Click Excel Export Bar */}
      <div className="software-surface p-3.5 sm:p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-mono font-bold">
            <Activity size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-wide">Live Sales & Order Velocity</span>
              <span className="bg-purple-500/15 text-purple-400 border border-purple-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                {currentPeriod.label}
              </span>
            </div>
            <p className="text-[10px] text-brand-muted">Select time range to review historical sales volume or export spreadsheet</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented Switcher for 24h, 1W, 1M, 3M, 6M, 1Y */}
          <div className="software-segmented-track p-1 rounded-xl flex items-center gap-1 overflow-x-auto max-w-full">
            {TIME_PERIODS.map((period) => (
              <button
                key={period.key}
                onClick={() => setTimePeriod(period.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  timePeriod === period.key
                    ? 'software-segmented-pill-active text-white shadow-sm'
                    : 'text-brand-muted hover:text-white'
                }`}
              >
                <Calendar size={10} className={timePeriod === period.key ? 'text-brand-primary' : 'text-slate-500'} />
                <span>{period.label}</span>
              </button>
            ))}
          </div>

          {/* 1-Click Excel Download Button */}
          <button
            onClick={handleExport}
            className="software-btn-primary text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md active:scale-95 shrink-0"
          >
            <FileSpreadsheet size={13} /> Export Excel
          </button>
        </div>
      </div>

      {/* Top 5 Native Software Metric Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5 w-full min-w-0">
        <SoftwareStatTile
          title={`Total Orders (${currentPeriod.badge})`}
          value={currentPeriod.totalOrders.toLocaleString()}
          icon={ShoppingCart}
          accentColor="#FF2E4D"
          iconBg="bg-gradient-to-br from-red-500 to-rose-600"
          trend={currentPeriod.trendOrders}
          trendUp={true}
        />
        <SoftwareStatTile
          title="Online Orders"
          value={currentPeriod.onlineOrders.toLocaleString()}
          icon={PackagePlus}
          accentColor="#10B981"
          iconBg="bg-gradient-to-br from-emerald-500 to-teal-600"
          trend={currentPeriod.trendOnline}
          trendUp={true}
        />
        <SoftwareStatTile
          title="Delivered"
          value={currentPeriod.delivered.toLocaleString()}
          icon={CheckCircle}
          accentColor="#3B82F6"
          iconBg="bg-gradient-to-br from-blue-500 to-indigo-600"
          trend={currentPeriod.trendDelivered}
          trendUp={true}
        />
        <SoftwareStatTile
          title="Pending"
          value={currentPeriod.pending.toLocaleString()}
          icon={Clock}
          accentColor="#F59E0B"
          iconBg="bg-gradient-to-br from-amber-500 to-yellow-600"
          trend={currentPeriod.trendPending}
          trendUp={false}
        />
        <SoftwareStatTile
          title={`Total Revenue (${currentPeriod.badge})`}
          value={currentPeriod.formattedRevenue}
          icon={DollarSign}
          accentColor="#A855F7"
          iconBg="bg-gradient-to-br from-purple-500 to-violet-600"
          trend={currentPeriod.trendRevenue}
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Left Column (8 cols): Software Ribbon Actions + Menu / Products Grid */}
        <div className="col-span-8 flex flex-col gap-5">
          {/* Quick Actions Tool Ribbon */}
          <div className="software-surface rounded-2xl p-4 flex items-center justify-between border border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <img
                src="/burger11-logo.jpg"
                alt="Burger 11 Logo"
                className="w-8 h-8 rounded-xl object-cover border border-brand-primary/40 shadow-md ring-1 ring-white/10 shrink-0"
              />
              <div>
                <h2 className="text-xs font-bold text-white uppercase tracking-wider">Burger 11 Workstation</h2>
                <span className="text-[10px] text-brand-muted font-mono">Lahore Hub Terminal</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('pos')}
                className="software-btn-primary text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <ShoppingCart size={15} /> New POS Ticket
              </button>
              <button
                onClick={() => setActiveTab('menu')}
                className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Plus size={15} className="text-brand-primary" /> Add Item
              </button>
              <button
                onClick={() => setActiveTab('riders')}
                className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Bike size={15} className="text-blue-400" /> Dispatch Riders
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <BarChart2 size={15} className="text-purple-400" /> Audit Reports
              </button>
            </div>
          </div>

          {/* Menu / Products Section with Flutter Segmented Control */}
          <div className="software-surface rounded-2xl p-5 border border-white/[0.08] flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary">
                  <Layers size={15} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white leading-tight">Live Menu Catalog</h2>
                  <p className="text-[10px] text-brand-muted">Touch items to immediately dispatch to active cart</p>
                </div>
              </div>

              {/* Embedded Search Box */}
              <div className="relative w-64">
                <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Filter menu..."
                  className="w-full bg-[#0B0F19] border border-white/10 rounded-xl py-1.5 pl-8 pr-3 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary shadow-inner"
                />
              </div>
            </div>

            {/* Flutter-style Segmented Control for Categories */}
            <div className="software-segmented-track p-1 rounded-xl flex gap-1 mb-4 overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === c
                      ? 'software-segmented-pill-active text-white shadow-sm'
                      : 'text-brand-muted hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Product Cards Grid with Touch Screen 1-Tap Ordering */}
            <div className="grid grid-cols-4 gap-3.5 flex-1">
              {filteredProducts.slice(0, 8).map((product) => {
                const inCartItem = cart.find((i) => i.product.id === product.id);
                const inCartQty = inCartItem ? inCartItem.qty : 0;

                return (
                  <div
                    key={product.id}
                    onClick={() => addToCart(product)}
                    className={`software-card rounded-xl overflow-hidden flex flex-col justify-between group cursor-pointer active:scale-95 transition-all select-none touch-manipulation ${
                      inCartQty > 0 ? 'border-emerald-500/50 ring-1 ring-emerald-500/30 bg-[#0E1524]' : ''
                    }`}
                  >
                    <div className="h-28 overflow-hidden relative bg-[#090D16]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Floating In-Cart Badge */}
                      {inCartQty > 0 && (
                        <div className="absolute top-2 left-2 bg-emerald-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-lg font-mono flex items-center gap-1 border border-white/20 animate-pulse">
                          <span>✓</span> {inCartQty} in cart
                        </div>
                      )}
                      {/* Floating Price Pill */}
                      <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/15 text-[10px] font-extrabold text-white font-mono shadow-md">
                        PKR {product.price}
                      </div>
                      {/* Category micro badge */}
                      <div className="absolute bottom-2 left-2 bg-[#0C111C]/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-[8px] font-bold text-brand-muted uppercase tracking-wider border border-white/10">
                        {product.category}
                      </div>
                    </div>

                    <div className="p-3 flex flex-col justify-between flex-1">
                      <h4 className="font-bold text-white text-xs truncate mb-2">{product.name}</h4>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className={`software-btn-primary text-white w-full py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md ${
                          inCartQty > 0 ? 'bg-gradient-to-r from-emerald-600 to-teal-600' : ''
                        }`}
                      >
                        <ShoppingCart size={11} /> {inCartQty > 0 ? `Add Another (${inCartQty})` : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Live Orders Data Grid + Rider GPS Monitor */}
        <div className="col-span-4 flex flex-col gap-5">
          {/* Live Orders Software Grid */}
          <div className="software-surface rounded-2xl p-4 border border-white/[0.08] h-[320px] flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-white/[0.06] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                </span>
                <h2 className="text-xs font-bold text-white uppercase tracking-wider">Live Kitchen Stream</h2>
              </div>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-[11px] text-brand-muted hover:text-white flex items-center gap-0.5 cursor-pointer font-medium"
              >
                All Orders <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              <table className="w-full text-xs text-left">
                <thead className="text-[9px] uppercase text-brand-muted border-b border-white/[0.06] font-mono tracking-wider">
                  <tr>
                    <th className="pb-2">TICKET</th>
                    <th className="pb-2">ITEMS</th>
                    <th className="pb-2">STATUS</th>
                    <th className="pb-2 text-right">TIME</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {orders.slice(0, 6).map((order) => {
                    const statusStyles: Record<string, string> = {
                      Preparing: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
                      Cooking: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                      Ready: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                      'Picked Up': 'text-purple-400 bg-purple-500/10 border-purple-500/20',
                      Delivered: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
                    };
                    return (
                      <tr
                        key={order.id}
                        onClick={() => setPrintReceiptOrder(order)}
                        className="hover:bg-white/[0.04] cursor-pointer transition-colors group"
                      >
                        <td className="py-2.5 font-mono font-bold text-white text-[11px]">#{order.id}</td>
                        <td className="py-2.5 max-w-[110px] truncate text-white/90 text-[11px] font-medium">
                          {order.itemSummary}
                        </td>
                        <td className="py-2.5">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${statusStyles[order.status] || 'text-brand-muted'}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right text-brand-muted font-mono text-[10px]">{order.time}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Rider Tracking Workstation Panel */}
          <div className="software-surface rounded-2xl p-4 border border-white/[0.08] flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-white/[0.06] pb-2.5">
              <div className="flex items-center gap-2">
                <Bike size={15} className="text-brand-primary" />
                <h2 className="text-xs font-bold text-white uppercase tracking-wider">Fleet GPS Monitor</h2>
              </div>
              <button
                onClick={() => setActiveTab('riders')}
                className="text-[11px] text-brand-muted hover:text-white flex items-center gap-0.5 cursor-pointer font-medium"
              >
                Fleet Grid <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              <table className="w-full text-xs text-left">
                <thead className="text-[9px] uppercase text-brand-muted border-b border-white/[0.06] font-mono tracking-wider">
                  <tr>
                    <th className="pb-2">RIDER</th>
                    <th className="pb-2">STATE</th>
                    <th className="pb-2 text-right">DISTANCE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {riders.map((rider) => {
                    const statusStyles: Record<string, string> = {
                      'On Delivery': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                      'To Restaurant': 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                      Available: 'text-brand-muted bg-white/[0.03] border-white/10',
                    };
                    return (
                      <tr
                        key={rider.id}
                        onClick={() => setActiveTab('riders')}
                        className="hover:bg-white/[0.04] cursor-pointer transition-colors"
                      >
                        <td className="py-2.5 flex items-center gap-2.5">
                          <img src={rider.icon} alt={rider.name} className="w-6 h-6 rounded-full object-cover border border-white/10" />
                          <span className="font-bold text-white text-[11px]">{rider.name}</span>
                        </td>
                        <td className="py-2.5">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${statusStyles[rider.status] || 'text-brand-muted'}`}>
                            {rider.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-mono text-brand-muted text-[10px]">{rider.location}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Telemetry Analytics + Radar Lahore Map + Inventory Signals */}
      <div className="grid grid-cols-12 gap-5">
        {/* Restaurant Overview Chart */}
        <div className="col-span-5 software-surface rounded-2xl p-4 border border-white/[0.08] h-[270px] flex flex-col">
          <div className="flex justify-between items-center mb-2 border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-brand-primary" />
              <h2 className="text-xs font-bold text-white uppercase tracking-wider">Hourly Telemetry</h2>
            </div>
            <div className="flex gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1.5 text-white/90">
                <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_8px_#FF2E4D]"></div> Orders
              </span>
              <span className="flex items-center gap-1.5 text-brand-muted">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div> Revenue (PKR)
              </span>
            </div>
          </div>

          <div className="flex-1 flex gap-4">
            <div className="w-2/3 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dataLine} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} dy={5} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#6B7280' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '11px' }} />
                  <Line type="monotone" dataKey="orders" stroke="#FF2E4D" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="revenue" stroke="#9CA3AF" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/3 h-full flex flex-col items-center relative">
              <div className="text-[10px] text-brand-muted mb-1 font-mono tracking-wider w-full text-center">CHANNELS</div>
              <div className="flex-1 w-full relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={dataPie} innerRadius={28} outerRadius={42} paddingAngle={4} dataKey="value" stroke="none">
                      {dataPie.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <div className="font-extrabold text-xs text-white font-mono">124</div>
                  <div className="text-[7px] text-brand-muted uppercase">Orders</div>
                </div>
              </div>
              <div className="w-full grid grid-cols-1 gap-0.5">
                {dataPie.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-[8px] font-mono">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-brand-muted">{item.name}</span>
                    </div>
                    <span className="font-bold text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Delivery Map with Radar Style */}
        <div className="col-span-4 software-surface rounded-2xl p-4 border border-white/[0.08] h-[270px] flex flex-col">
          <div className="flex items-center justify-between mb-2 border-b border-white/[0.06] pb-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Live Lahore Dispatch Radar</h2>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              GPS ACTIVE
            </span>
          </div>

          <div className="flex-1 bg-[#070A11] rounded-xl border border-white/[0.08] relative overflow-hidden flex items-center justify-center shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
              alt="Map"
              className="w-full h-full object-cover opacity-35 filter contrast-125 saturate-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070A11] via-transparent to-[#070A11]/60"></div>

            {/* Central Station Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-rose-600 rounded-full border-2 border-white flex items-center justify-center text-white shadow-xl shadow-red-500/50">
                <ChefHat size={15} />
              </div>
              <span className="bg-black/90 px-1.5 py-0.2 rounded text-[8px] font-bold text-white mt-0.5 border border-white/10 font-mono">
                Main Hub
              </span>
            </div>

            {/* Rider Pin */}
            <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-emerald-500 rounded-full border border-white flex items-center justify-center text-white shadow-lg shadow-emerald-500/40">
              <Bike size={12} />
            </div>

            {/* Customer Pin */}
            <div className="absolute bottom-1/4 right-1/4 w-5 h-5 bg-blue-500 rounded-full border border-white flex items-center justify-center text-white shadow-lg shadow-blue-500/40">
              <Users size={10} />
            </div>

            {/* Micro Tech Legend */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/85 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[9px] font-mono">
              <span className="flex items-center gap-1 text-emerald-400"><Bike size={10} /> Rider</span>
              <span className="flex items-center gap-1 text-rose-400"><ChefHat size={10} /> Hub</span>
              <span className="flex items-center gap-1 text-blue-400"><Users size={10} /> Order</span>
            </div>
          </div>
        </div>

        {/* Inventory Signals */}
        <div className="col-span-3 software-surface rounded-2xl p-4 border border-white/[0.08] h-[270px] flex flex-col">
          <div className="flex items-center justify-between mb-2 border-b border-white/[0.06] pb-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Stock Warning Signals</h2>
            <button
              onClick={() => setActiveTab('inventory')}
              className="text-[10px] text-brand-muted hover:text-white flex items-center gap-0.5 cursor-pointer font-medium"
            >
              Auditing <ChevronRight size={12} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {lowStockAlerts.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveTab('inventory')}
                className="bg-[#0C111C] border border-white/[0.06] hover:border-white/20 p-2 rounded-xl flex items-center justify-between cursor-pointer transition-colors shadow-sm"
              >
                <div className="text-xs">
                  <div className="font-bold text-white text-[11px]">{item.ingredient}</div>
                  <div className="text-[9px] text-brand-muted font-mono mt-0.5">
                    {item.currentQty} {item.unit} rem. (Min: {item.reorderThreshold})
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[8px] font-bold font-mono bg-red-500/15 text-red-400 border border-red-500/30">
                  REORDER
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SoftwareStatTile({
  title,
  value,
  icon: Icon,
  accentColor,
  iconBg,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  icon: any;
  accentColor: string;
  iconBg: string;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between relative overflow-hidden group hover:border-white/20 transition-all">
      {/* Top subtle color glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
        style={{ backgroundColor: accentColor }}
      ></div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-bold text-brand-muted uppercase tracking-wider">{title}</span>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md ${iconBg}`}>
          <Icon size={16} />
        </div>
      </div>

      <div className="text-xl font-extrabold text-white font-mono tracking-tight my-1">{value}</div>

      <div className="flex items-center gap-1.5 text-[11px] font-mono">
        {trendUp ? (
          <span className="flex items-center text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
            <ArrowUp size={11} className="mr-0.5" /> {trend}
          </span>
        ) : (
          <span className="flex items-center text-rose-400 font-bold bg-rose-500/10 px-1.5 py-0.2 rounded border border-rose-500/20">
            <ArrowDown size={11} className="mr-0.5" /> {trend}
          </span>
        )}
        <span className="text-brand-muted text-[10px]">Today</span>
      </div>
    </div>
  );
}
