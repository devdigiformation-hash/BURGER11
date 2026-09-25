import { useState } from 'react';
import { 
  Users, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  ShoppingBag, 
  ArrowUpRight,
  Plus,
  X,
  LayoutGrid,
  List,
  TrendingUp,
  Wallet,
  CheckCircle2,
  Copy,
  Star
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import type { Customer } from '../types/restaurant';

export default function CustomersView() {
  const { customers, setActiveTab, addCustomer, showToast } = useRestaurant();
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // New Customer Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  });

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.address.toLowerCase().includes(search.toLowerCase())
  );

  // CRM Analytics deterministic calculations
  const totalProfiles = customers.length;
  const totalLifetimeSpend = customers.reduce((sum, c) => sum + c.totalSpent, 0);
  const totalOrdersCount = customers.reduce((sum, c) => sum + c.totalOrders, 0);
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalLifetimeSpend / totalOrdersCount) : 0;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      showToast('Please provide both Customer Name and Phone Number');
      return;
    }

    addCustomer({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || `${formData.name.toLowerCase().replace(/\s+/g, '')}@example.com`,
      address: formData.address.trim() || 'Bedian Road, Lahore',
    });

    setFormData({ name: '', phone: '', email: '', address: '' });
    setIsAddModalOpen(false);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard!`);
  };

  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden space-y-5 pb-8 select-none">
      {/* 1. CRM Metric Summary Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full min-w-0">
        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Total Profiles</span>
            <div className="w-8 h-8 rounded-xl bg-brand-primary/10 border border-brand-primary/25 flex items-center justify-center text-brand-primary">
              <Users size={16} />
            </div>
          </div>
          <div className="mt-2 text-2xl font-black text-white font-mono">{totalProfiles}</div>
          <div className="mt-1 text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <TrendingUp size={12} /> Verified Lahore Customers
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-muted uppercase tracking-wider">CRM Total Spend</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
              <Wallet size={16} />
            </div>
          </div>
          <div className="mt-2 text-2xl font-black text-white font-mono">
            PKR {totalLifetimeSpend.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-brand-muted">Lifetime Gross Revenue</div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Avg Order Value</span>
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
              <ShoppingBag size={16} />
            </div>
          </div>
          <div className="mt-2 text-2xl font-black text-white font-mono">
            PKR {avgOrderValue.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-blue-400 font-medium">Across {totalOrdersCount} Completed Deliveries</div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-muted uppercase tracking-wider">Loyalty Retention</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
              <Star size={16} />
            </div>
          </div>
          <div className="mt-2 text-2xl font-black text-white font-mono">94.2%</div>
          <div className="mt-1 text-[11px] text-amber-400 font-medium">Bedian & DHA Repeat Diners</div>
        </div>
      </div>

      {/* 2. Controls & Search Bar */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full min-w-0 shadow-md">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white shadow-md shadow-red-500/20 shrink-0">
            <Users size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-wide truncate">Customer Directory & CRM</h2>
              <span className="bg-brand-primary/15 text-brand-primary border border-brand-primary/25 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold shrink-0">
                {filtered.length} of {customers.length}
              </span>
            </div>
            <p className="text-[11px] text-brand-muted truncate">Lahore phone lookup, lifetime customer value & order dispatch</p>
          </div>
        </div>

        {/* Search, View Toggle & Add Button */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="relative min-w-[200px] sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={13} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search phone, name, address..."
              className="w-full bg-[#0D121F] border border-white/10 rounded-xl py-1.5 pl-8 pr-7 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Grid vs Table View Mode Switcher */}
          <div className="flex items-center bg-[#0D121F] border border-white/10 rounded-xl p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-[#1E2638] text-white shadow-sm' : 'text-brand-muted hover:text-white'
              }`}
              title="Cards Grid View"
            >
              <LayoutGrid size={14} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'table' ? 'bg-[#1E2638] text-white shadow-sm' : 'text-brand-muted hover:text-white'
              }`}
              title="Spreadsheet Table View"
            >
              <List size={14} />
            </button>
          </div>

          {/* Add New Customer Button */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="software-btn-primary text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <Plus size={14} /> Add Customer
          </button>
        </div>
      </div>

      {/* 3. CRM Content: Grid View or Table View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 w-full min-w-0">
          {filtered.map((customer) => {
            const initials = customer.name.slice(0, 2).toUpperCase();
            return (
              <div
                key={customer.id}
                onClick={() => setSelectedCustomer(customer)}
                className="software-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer hover:border-brand-primary/40 relative group w-full min-w-0 overflow-hidden"
              >
                <div className="w-full min-w-0">
                  {/* Top Bar: Avatar & Lifetime Value */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary/20 to-red-500/10 text-brand-primary font-mono font-bold flex items-center justify-center text-sm border border-brand-primary/30 shrink-0 shadow-inner">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-white text-sm truncate group-hover:text-brand-primary transition-colors">
                          {customer.name}
                        </h4>
                        <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5">
                          <CheckCircle2 size={10} /> Active VIP
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[9px] text-brand-muted uppercase font-mono tracking-wider">Lifetime Value</div>
                      <div className="font-extrabold text-white text-xs font-mono">
                        PKR {customer.totalSpent.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Customer Information Rows */}
                  <div className="space-y-2 mt-3 pt-3 border-t border-white/[0.06] text-xs text-brand-muted w-full min-w-0">
                    {/* Phone with copy */}
                    <div className="flex items-center justify-between group/phone">
                      <div className="flex items-center gap-2 min-w-0">
                        <Phone size={12} className="text-brand-primary shrink-0" />
                        <span className="text-white font-mono text-xs truncate">{customer.phone}</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(customer.phone, 'Phone number');
                        }}
                        className="opacity-0 group-hover/phone:opacity-100 hover:text-white transition-opacity p-1"
                        title="Copy phone"
                      >
                        <Copy size={11} />
                      </button>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-2 min-w-0">
                      <Mail size={12} className="text-blue-400 shrink-0" />
                      <span className="truncate text-slate-300 text-[11px]">{customer.email}</span>
                    </div>

                    {/* Lahore Address */}
                    <div className="flex items-start gap-2 min-w-0">
                      <MapPin size={12} className="text-amber-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2 text-slate-300 text-[11px] leading-relaxed break-words">
                        {customer.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Order Summary & POS Action */}
                <div className="pt-3 mt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 w-full min-w-0">
                  <span className="text-[11px] text-brand-muted flex items-center gap-1 font-mono shrink-0">
                    <ShoppingBag size={12} className="text-brand-primary" /> {customer.totalOrders} Orders
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab('pos');
                      showToast(`Order initialized for ${customer.name}`);
                    }}
                    className="bg-[#121927] hover:bg-brand-primary hover:text-white text-slate-200 px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all border border-white/10 shrink-0 cursor-pointer shadow-sm"
                  >
                    New POS Order <ArrowUpRight size={11} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="w-full max-w-full min-w-0 overflow-x-auto software-surface rounded-2xl border border-white/[0.08] shadow-lg">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead className="bg-[#0A0E18] text-brand-muted uppercase text-[10px] font-mono tracking-wider border-b border-white/[0.08]">
              <tr>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Contact Phone</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Lahore Delivery Address</th>
                <th className="py-3 px-4 text-center">Orders</th>
                <th className="py-3 px-4 text-right">Lifetime Spent</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => setSelectedCustomer(customer)}
                  className="hover:bg-white/[0.02] cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 font-bold text-white flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-brand-primary/20 text-brand-primary font-mono text-[10px] flex items-center justify-center border border-brand-primary/30">
                      {customer.name.slice(0, 1)}
                    </div>
                    <span>{customer.name}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-200 font-mono text-[11px]">{customer.phone}</td>
                  <td className="py-3 px-4 text-brand-muted text-[11px] truncate max-w-[150px]">{customer.email}</td>
                  <td className="py-3 px-4 text-slate-300 text-[11px] truncate max-w-[200px]">{customer.address}</td>
                  <td className="py-3 px-4 text-center font-mono text-white">{customer.totalOrders}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-400">
                    PKR {customer.totalSpent.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTab('pos');
                        showToast(`Order initiated for ${customer.name}`);
                      }}
                      className="bg-[#141A29] hover:bg-brand-primary hover:text-white text-slate-200 px-2 py-1 rounded text-[10px] font-bold inline-flex items-center gap-1 border border-white/10"
                    >
                      POS <ArrowUpRight size={10} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. Add Customer Modal Dialog */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="software-surface border border-white/15 rounded-3xl p-6 w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center">
                  <Users size={16} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Add New Lahore Customer</h3>
                  <p className="text-[11px] text-brand-muted font-mono">Burger 11 CRM Profile Entry</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-brand-muted hover:text-white p-1 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Asad Naveed"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0D121F] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Lahore Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 0321-7654321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0D121F] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. asad@gmail.com (Optional)"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0D121F] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Delivery Address in Lahore</label>
                <input
                  type="text"
                  placeholder="e.g. Bedian Road, DHA Phase 5, Lahore"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-[#0D121F] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-brand-muted hover:text-white bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="software-btn-primary text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Customer Quick Details Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="software-surface border border-white/15 rounded-3xl p-6 w-full max-w-lg shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-primary to-rose-600 text-white font-mono font-bold flex items-center justify-center text-lg shadow-lg">
                  {selectedCustomer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedCustomer.name}</h3>
                  <div className="text-xs text-emerald-400 font-mono">VIP Patron • Lahore Branch</div>
                </div>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="text-brand-muted hover:text-white p-1 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#0A0E18] p-3 rounded-xl border border-white/[0.06]">
                <div className="text-brand-muted text-[10px] uppercase font-mono">Total Completed Orders</div>
                <div className="text-lg font-mono font-bold text-white mt-1">{selectedCustomer.totalOrders}</div>
              </div>
              <div className="bg-[#0A0E18] p-3 rounded-xl border border-white/[0.06]">
                <div className="text-brand-muted text-[10px] uppercase font-mono">Total Lifetime Value</div>
                <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
                  PKR {selectedCustomer.totalSpent.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs bg-[#0A0E18] p-4 rounded-xl border border-white/[0.06]">
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-brand-primary" />
                <span className="text-white font-mono">{selectedCustomer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-blue-400" />
                <span className="text-slate-300">{selectedCustomer.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{selectedCustomer.address}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between pt-4 border-t border-white/[0.08]">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-brand-muted hover:text-white bg-white/5"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedCustomer(null);
                  setActiveTab('pos');
                  showToast(`Opening POS terminal for ${selectedCustomer.name}`);
                }}
                className="software-btn-primary text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                Launch POS Order <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
