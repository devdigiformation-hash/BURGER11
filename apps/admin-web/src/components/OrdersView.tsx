import { useState } from 'react';
import { 
  Search, 
  Printer, 
  Bike, 
  Eye, 
  CheckCircle2, 
  ArrowRight,
  Utensils,
  ShoppingBag,
  X
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import type { Order } from '../types/restaurant';

export default function OrdersView() {
  const { orders, updateOrderStatus, riders, assignRiderToOrder, setPrintReceiptOrder } = useRestaurant();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showRiderModal, setShowRiderModal] = useState<string | null>(null);

  const statuses = ['All', 'Preparing', 'Cooking', 'Ready', 'Picked Up', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter((o) => {
    const matchStatus = statusFilter === 'All' || o.status.toLowerCase() === statusFilter.toLowerCase();
    const matchSearch =
      o.id.includes(search) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search) ||
      o.itemSummary.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Preparing':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/25';
      case 'Cooking':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/25';
      case 'Ready':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25';
      case 'Picked Up':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/25';
      case 'Delivered':
        return 'text-teal-400 bg-teal-500/10 border-teal-500/25';
      case 'Cancelled':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/25';
      default:
        return 'text-brand-muted bg-white/5 border-white/10';
    }
  };

  const getNextStatus = (current: Order['status']): Order['status'] | null => {
    switch (current) {
      case 'Preparing':
        return 'Cooking';
      case 'Cooking':
        return 'Ready';
      case 'Ready':
        return 'Picked Up';
      case 'Picked Up':
        return 'Delivered';
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto">
      {/* Workstation Header Bar */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            Orders Ledger & Fulfillment Stream
            <span className="text-xs bg-brand-primary/20 text-brand-primary border border-brand-primary/30 font-mono px-2 py-0.5 rounded-full">
              {orders.length} Records
            </span>
          </h2>
          <p className="text-[11px] text-brand-muted mt-0.5">Audit order states, advance kitchen transitions, assign fleet riders, and re-print thermal tickets</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={14} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Ticket #, Name, Phone..."
            className="w-full bg-[#080C14] border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary shadow-inner"
          />
        </div>
      </div>

      {/* Segmented Status Filters */}
      <div className="software-segmented-track p-1 rounded-xl flex gap-1 overflow-x-auto">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              statusFilter === s
                ? 'software-segmented-pill-active text-white shadow-sm'
                : 'text-brand-muted hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Desktop Software Table Container */}
      <div className="software-surface rounded-2xl border border-white/[0.08] overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#080B12] text-brand-muted font-mono uppercase text-[9px] tracking-wider border-b border-white/[0.08]">
              <tr>
                <th className="py-3 px-4">TICKET #</th>
                <th className="py-3 px-4">TIME</th>
                <th className="py-3 px-4">CUSTOMER</th>
                <th className="py-3 px-4">CHANNEL</th>
                <th className="py-3 px-4">ITEMS SUMMARY</th>
                <th className="py-3 px-4">TOTAL (PKR)</th>
                <th className="py-3 px-4">PAYMENT</th>
                <th className="py-3 px-4">STATE</th>
                <th className="py-3 px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-brand-muted text-xs">
                    No orders found matching the filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const nextStatus = getNextStatus(order.status);
                  const assignedRider = riders.find((r) => r.id === order.riderId);
                  return (
                    <tr key={order.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-white">#{order.id}</td>
                      <td className="py-3 px-4 text-brand-muted font-mono text-[11px]">
                        {order.time}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-white text-[11px]">{order.customerName}</div>
                        <div className="text-[10px] text-brand-muted font-mono">{order.phone}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="flex items-center gap-1 font-semibold text-[11px]">
                          {order.type === 'Dine-In' && <Utensils size={12} className="text-blue-400" />}
                          {order.type === 'Takeaway' && <ShoppingBag size={12} className="text-amber-400" />}
                          {order.type === 'Delivery' && <Bike size={12} className="text-emerald-400" />}
                          {order.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 max-w-xs truncate text-brand-muted text-[11px]">
                        {order.itemSummary}
                      </td>
                      <td className="py-3 px-4 font-mono font-black text-white text-xs">
                        PKR {order.total}
                      </td>
                      <td className="py-3 px-4">
                        <span className="bg-[#121927] border border-white/10 px-2 py-0.5 rounded text-[10px] text-white/90 font-mono font-semibold">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border font-mono ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                        {assignedRider && (
                          <div className="text-[9px] text-brand-muted mt-1 flex items-center gap-1 font-mono">
                            <Bike size={10} className="text-emerald-400" /> {assignedRider.name}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Advance Status Button */}
                          {nextStatus && (
                            <button
                              onClick={() => updateOrderStatus(order.id, nextStatus)}
                              className="software-btn-primary text-white px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer shadow-sm"
                              title={`Advance to ${nextStatus}`}
                            >
                              {nextStatus} <ArrowRight size={10} />
                            </button>
                          )}

                          {/* Assign Rider Button */}
                          {order.type === 'Delivery' && !order.riderId && order.status !== 'Delivered' && (
                            <button
                              onClick={() => setShowRiderModal(order.id)}
                              className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-emerald-400 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Bike size={12} /> Assign
                            </button>
                          )}

                          {/* Print Receipt */}
                          <button
                            onClick={() => setPrintReceiptOrder(order)}
                            className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-brand-muted hover:text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                            title="Print Thermal Receipt"
                          >
                            <Printer size={13} />
                          </button>

                          {/* View Details */}
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-brand-muted hover:text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                            title="Details"
                          >
                            <Eye size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="software-surface border border-white/15 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-white/[0.08] bg-[#0A0D15]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-primary" />
                <h3 className="font-bold text-white text-sm">Order #{selectedOrder.id} Inspector</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-brand-muted hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-[#080B12] p-3.5 rounded-xl border border-white/[0.06]">
                <div>
                  <span className="text-brand-muted text-[10px] uppercase font-mono">Customer</span>
                  <div className="font-bold text-white text-xs">{selectedOrder.customerName}</div>
                  <div className="text-brand-muted font-mono text-[10px]">{selectedOrder.phone}</div>
                </div>
                <div>
                  <span className="text-brand-muted text-[10px] uppercase font-mono">Fulfillment</span>
                  <div className="font-bold text-white text-xs">{selectedOrder.type}</div>
                  <div className="text-brand-muted font-mono text-[10px]">{selectedOrder.time}</div>
                </div>
                {selectedOrder.type === 'Delivery' && (
                  <div className="col-span-2 pt-2 border-t border-white/[0.06]">
                    <span className="text-brand-muted text-[10px] uppercase font-mono">Drop-off Address</span>
                    <div className="font-medium text-white text-xs">{selectedOrder.address}</div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-white text-xs mb-2">Item Breakdown:</h4>
                <div className="space-y-1.5 border border-white/[0.06] rounded-xl p-3 bg-[#080B12]">
                  {selectedOrder.items.map((i, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1 border-b border-white/[0.04] last:border-0 font-mono text-xs">
                      <div>
                        <span className="font-semibold text-white">{i.name}</span>
                        <span className="text-brand-muted ml-2">× {i.qty}</span>
                      </div>
                      <span className="font-bold text-white">PKR {i.price * i.qty}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 font-bold text-sm text-brand-primary border-t border-white/10 font-mono">
                    <span>Total Amount:</span>
                    <span>PKR {selectedOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3.5 bg-[#080B12] border-t border-white/[0.08] flex justify-end gap-2">
              <button
                onClick={() => setPrintReceiptOrder(selectedOrder)}
                className="software-btn-primary text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={13} /> Print Bill
              </button>
              <button
                onClick={() => setSelectedOrder(null)}
                className="bg-[#141C2B] text-brand-muted hover:text-white px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border border-white/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fleet Dispatch Modal */}
      {showRiderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="software-surface border border-white/15 rounded-2xl w-full max-w-md p-5 shadow-2xl">
            <h3 className="text-white font-bold text-sm mb-1 flex items-center gap-2">
              <Bike size={16} className="text-brand-primary" /> Assign Rider to Ticket #{showRiderModal}
            </h3>
            <p className="text-[11px] text-brand-muted mb-3">Select available rider for immediate dispatch:</p>
            <div className="space-y-2 max-h-64 overflow-y-auto mb-4 pr-1">
              {riders.map((r) => (
                <div
                  key={r.id}
                  onClick={() => {
                    assignRiderToOrder(r.id, showRiderModal);
                    setShowRiderModal(null);
                  }}
                  className="bg-[#0B0F19] border border-white/[0.08] hover:border-brand-primary p-2.5 rounded-xl flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <img src={r.icon} alt={r.name} className="w-8 h-8 rounded-full object-cover border border-white/10" />
                    <div>
                      <div className="text-white font-bold text-xs">{r.name}</div>
                      <div className="text-[10px] text-brand-muted font-mono">{r.phone} • {r.location}</div>
                    </div>
                  </div>
                  <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded ${
                    r.status === 'Available' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowRiderModal(null)}
              className="w-full bg-[#141C2B] text-brand-muted hover:text-white py-2 rounded-xl text-xs font-semibold cursor-pointer border border-white/10"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
