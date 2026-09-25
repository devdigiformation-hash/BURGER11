import { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  TrendingUp, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  CheckCircle2,
  Calendar,
  Search,
  FileSpreadsheet,
  Layers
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

export default function ReportsView() {
  const { orders, showToast } = useRestaurant();
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('24h');
  const [searchTable, setSearchTable] = useState('');

  const currentStats = PERIOD_DATA[selectedPeriod];

  const handleExport = () => {
    exportExcelReport(selectedPeriod, orders);
    showToast(`Downloaded Excel audit report for ${currentStats.label}!`);
  };

  // Sample historical order transactions for this period
  const historicalLedger = [
    { id: '#00124', time: '12:45 PM', customer: 'Usman Rafiq', area: 'Bedian Rd, near Amber Hospital', items: 'Combo 1 (4 Zinger + Large Pizza + 1.5L Coke)', total: 2199, method: 'Cash on Delivery', status: 'Delivered' },
    { id: '#00123', time: '12:42 PM', customer: 'Fatima Noor', area: 'DHA Phase 5, Lahore', items: 'Crown Crust Stuff Kabab Pizza (M)', total: 1000, method: 'Card', status: 'Delivered' },
    { id: '#00122', time: '12:38 PM', customer: 'Bilal Cheema', area: 'Haji Park Gohawa, Lahore', items: 'Zinger Burger x2 + Loaded Fries', total: 1060, method: 'JazzCash', status: 'Delivered' },
    { id: '#00121', time: '12:32 PM', customer: 'Zainab Malik', area: 'Cantt, Lahore', items: 'Combo 5 (1 Small Pizza + 1 Zinger + Half Coke)', total: 750, method: 'Easypaisa', status: 'Delivered' },
    { id: '#00120', time: '12:28 PM', customer: 'Kamran Ali', area: 'Askari 10, Lahore', items: 'Yum Pump Grilled Burger + Large Fries', total: 650, method: 'Cash on Delivery', status: 'Delivered' },
    { id: '#00119', time: '12:25 PM', customer: 'Tariq Mehmood', area: 'Bedian Road, Lahore', items: 'Loaded Fries', total: 500, method: 'Cash on Delivery', status: 'Delivered' },
    { id: '#00118', time: '12:10 PM', customer: 'Hamza Tariq', area: 'Amber Hospital Stop, Lahore', items: 'Special Eleven Square Pizza (L) + 1.5L Coke', total: 1560, method: 'Card', status: 'Delivered' },
    { id: '#00117', time: '11:50 AM', customer: 'Ayesha Noor', area: 'Gohawa Phatak, Lahore', items: 'Combo 2 (2 Zinger Burgers + Large Fries)', total: 999, method: 'JazzCash', status: 'Delivered' },
    { id: '#00116', time: '11:30 AM', customer: 'Zubair Shah', area: 'Ring Road Interchange, Lahore', items: 'Patty Burger x3 + Small Fries', total: 650, method: 'Cash on Delivery', status: 'Delivered' },
    { id: '#00115', time: '11:05 AM', customer: 'Sara Ahmed', area: 'DHA Phase 6, Lahore', items: 'Chicken Tikka Pizza (M) + Loaded Fries', total: 1300, method: 'Card', status: 'Delivered' },
    { id: '#00114', time: '10:40 AM', customer: 'Usman Ghani', area: 'Haji Park, Lahore', items: 'Combo 4 (1 Large Pizza + 1 1.5L Coke)', total: 1400, method: 'Cash on Delivery', status: 'Delivered' },
    { id: '#00113', time: '10:15 AM', customer: 'Hassan Raza', area: 'Bedian Rd, Lahore', items: 'Chicken Shawarma Platter + Cold Drinks', total: 850, method: 'Easypaisa', status: 'Delivered' },
  ];

  const filteredLedger = historicalLedger.filter(
    (row) =>
      row.id.toLowerCase().includes(searchTable.toLowerCase()) ||
      row.customer.toLowerCase().includes(searchTable.toLowerCase()) ||
      row.area.toLowerCase().includes(searchTable.toLowerCase()) ||
      row.items.toLowerCase().includes(searchTable.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto pb-8 select-none">
      {/* 1. Header Bar with Period Selector & 1-Click Excel Download */}
      <div className="software-surface p-4 sm:p-5 rounded-2xl border border-white/[0.08] flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/25 shrink-0">
            <BarChart3 size={22} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-white tracking-wide truncate">
                Financial Audit & Sales Telemetry
              </h2>
              <span className="bg-purple-500/20 text-purple-400 border border-purple-500/30 text-[10px] px-2.5 py-0.5 rounded-full font-mono font-bold shrink-0">
                {currentStats.label}
              </span>
            </div>
            <p className="text-[11px] text-brand-muted truncate mt-0.5">
              Multi-range sales reconciliation, PRA tax accounting, and one-click spreadsheet download
            </p>
          </div>
        </div>

        {/* 6-Period Time Range Switcher & Excel Export Button */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="software-segmented-track p-1 rounded-xl flex items-center gap-1 overflow-x-auto max-w-full">
            {TIME_PERIODS.map((period) => (
              <button
                key={period.key}
                onClick={() => setSelectedPeriod(period.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  selectedPeriod === period.key
                    ? 'software-segmented-pill-active text-white shadow-md'
                    : 'text-brand-muted hover:text-white'
                }`}
              >
                <Calendar size={11} className={selectedPeriod === period.key ? 'text-brand-primary' : 'text-slate-500'} />
                <span>{period.label}</span>
              </button>
            ))}
          </div>

          {/* 1-Click Excel Download Button */}
          <button
            onClick={handleExport}
            className="software-btn-primary text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg active:scale-95 shrink-0"
          >
            <FileSpreadsheet size={15} /> Download Excel
          </button>
        </div>
      </div>

      {/* 2. Top 4 Dynamic KPI Cards for the Selected Period */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 w-full min-w-0">
        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider mb-1">
            Total Sales Revenue ({currentStats.badge})
          </div>
          <div className="text-xl sm:text-2xl font-black text-white font-mono">{currentStats.formattedRevenue}</div>
          <div className="text-[11px] text-emerald-400 font-mono font-bold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> {currentStats.trendRevenue} vs previous cycle
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider mb-1">
            Total Orders Settled
          </div>
          <div className="text-xl sm:text-2xl font-black text-white font-mono">
            {currentStats.totalOrders.toLocaleString()} Tickets
          </div>
          <div className="text-[11px] text-emerald-400 font-mono font-bold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> {currentStats.trendOrders} volume growth
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider mb-1">
            Average Basket (AOV)
          </div>
          <div className="text-xl sm:text-2xl font-black text-white font-mono">
            PKR {currentStats.averageTicket}
          </div>
          <div className="text-[11px] text-blue-400 font-mono font-bold mt-2 flex items-center gap-1">
            <Layers size={12} /> Standard customer order size
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider mb-1">
            Delivered Orders Rate
          </div>
          <div className="text-xl sm:text-2xl font-black text-white font-mono">
            {currentStats.delivered.toLocaleString()} Complete
          </div>
          <div className="text-[11px] text-emerald-400 font-mono font-bold mt-2 flex items-center gap-1">
            <CheckCircle2 size={12} /> {currentStats.trendDelivered} completion rate
          </div>
        </div>
      </div>

      {/* 3. Interactive Charts Section (Velocity Line Chart & Channel Pie Chart) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 w-full min-w-0">
        {/* Line Chart */}
        <div className="xl:col-span-8 software-surface p-4 sm:p-5 rounded-2xl border border-white/[0.08] flex flex-col h-[340px] shadow-md min-w-0">
          <div className="flex flex-wrap justify-between items-center mb-3 border-b border-white/[0.06] pb-2 gap-2">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
              Sales & Order Velocity Curve ({currentStats.label})
            </h3>
            <div className="flex gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1.5 text-white/90">
                <div className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_8px_#FF2E4D]"></div> Volume (Tickets)
              </span>
              <span className="flex items-center gap-1.5 text-brand-muted">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div> Revenue (PKR)
              </span>
            </div>
          </div>
          <div className="flex-1 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentStats.chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8892B0' }} dy={5} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8892B0' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D121F',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: '#fff',
                  }}
                />
                <Line type="monotone" dataKey="orders" stroke="#FF2E4D" strokeWidth={2.5} dot={{ r: 3, fill: '#FF2E4D' }} />
                <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Distribution Pie Chart */}
        <div className="xl:col-span-4 software-surface p-4 sm:p-5 rounded-2xl border border-white/[0.08] flex flex-col h-[340px] shadow-md min-w-0">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono mb-2 border-b border-white/[0.06] pb-2">
            Channel Distribution ({currentStats.badge})
          </h3>
          <div className="flex-1 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={currentStats.sourceData}
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {currentStats.sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="font-black text-xl text-white font-mono">
                {currentStats.totalOrders.toLocaleString()}
              </div>
              <div className="text-[9px] text-brand-muted uppercase font-mono">Total Volume</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/[0.06]">
            {currentStats.sourceData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[10px] font-mono">
                <div className="flex items-center gap-1.5 truncate">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                  <span className="text-brand-muted truncate">{item.name}</span>
                </div>
                <span className="font-bold text-white shrink-0 ml-1">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Payment Methods Settlement Breakdown */}
      <div className="software-surface rounded-2xl p-4 sm:p-5 border border-white/[0.08] shadow-md">
        <div className="flex items-center justify-between mb-3 border-b border-white/[0.06] pb-2">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
            Payment Method Settlement Reconciliation ({currentStats.label})
          </h3>
          <span className="text-[10px] text-brand-muted font-mono">PRA 16% Compliant</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {currentStats.paymentBreakdown.map((item) => {
            const isCash = item.method.includes('Cash');
            const isCard = item.method.includes('Card');
            const isJazz = item.method.includes('JazzCash');

            return (
              <div key={item.method} className="bg-[#090D18] p-3.5 rounded-xl border border-white/[0.06] flex items-center gap-3.5 shadow-inner">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isCash ? 'bg-emerald-500/20 text-emerald-400' :
                  isCard ? 'bg-blue-500/20 text-blue-400' :
                  isJazz ? 'bg-red-500/20 text-red-400' : 'bg-teal-500/20 text-teal-400'
                }`}>
                  {isCash ? <Banknote size={20} /> :
                   isCard ? <CreditCard size={20} /> :
                   <Smartphone size={20} />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] text-brand-muted uppercase font-mono truncate">{item.method}</div>
                  <div className="text-base font-black text-white font-mono">
                    PKR {item.amount.toLocaleString()}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-1">
                    <span>{item.count.toLocaleString()} orders</span>
                    <span className="font-bold text-white">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isCash ? 'bg-emerald-500' :
                        isCard ? 'bg-blue-500' :
                        isJazz ? 'bg-red-500' : 'bg-teal-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Historical Order Ledger & Table with Instant Excel Export */}
      <div className="software-surface rounded-2xl border border-white/[0.08] p-4 sm:p-5 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-white text-sm">
              Settlement Transaction Logs ({currentStats.label})
            </h3>
            <p className="text-[11px] text-brand-muted font-mono">Itemized customer orders, delivery locations in Lahore, and invoice totals</p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-64">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                placeholder="Search ticket #, customer, area..."
                value={searchTable}
                onChange={(e) => setSearchTable(e.target.value)}
                className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-1.5 pl-8 pr-3 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary font-sans"
              />
            </div>

            <button
              onClick={handleExport}
              className="software-btn-primary text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md shrink-0"
            >
              <Download size={13} /> Export Excel
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto rounded-xl border border-white/[0.08]">
          <table className="w-full text-left text-xs min-w-[760px]">
            <thead className="bg-[#090C16] text-brand-muted uppercase text-[10px] font-mono tracking-wider border-b border-white/[0.08]">
              <tr>
                <th className="py-2.5 px-3.5">Ticket #</th>
                <th className="py-2.5 px-3.5">Time</th>
                <th className="py-2.5 px-3.5">Customer Name</th>
                <th className="py-2.5 px-3.5">Lahore Area</th>
                <th className="py-2.5 px-3.5">Order Items</th>
                <th className="py-2.5 px-3.5">Method</th>
                <th className="py-2.5 px-3.5 text-right">Total (PKR)</th>
                <th className="py-2.5 px-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filteredLedger.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-2.5 px-3.5 font-bold font-mono text-white text-xs">{row.id}</td>
                  <td className="py-2.5 px-3.5 font-mono text-slate-400 text-[11px]">{row.time}</td>
                  <td className="py-2.5 px-3.5 font-bold text-white text-xs">{row.customer}</td>
                  <td className="py-2.5 px-3.5 text-slate-300 text-[11px] truncate max-w-[180px]">{row.area}</td>
                  <td className="py-2.5 px-3.5 text-brand-muted text-[11px] truncate max-w-[220px]">{row.items}</td>
                  <td className="py-2.5 px-3.5 font-mono text-slate-300 text-[11px]">{row.method}</td>
                  <td className="py-2.5 px-3.5 font-mono font-bold text-emerald-400 text-right text-xs">
                    PKR {row.total.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3.5 text-center">
                    <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
