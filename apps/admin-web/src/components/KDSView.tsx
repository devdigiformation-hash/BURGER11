import { useState } from 'react';
import { 
  ChefHat, 
  Clock, 
  CheckCircle, 
  Flame, 
  Bell, 
  Sparkles
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export default function KDSView() {
  const { kitchenTickets, advanceKitchenTicket } = useRestaurant();
  const [stationFilter, setStationFilter] = useState('All');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const stations = ['All', 'Burger Station', 'Pizza Oven', 'Fryer Station'];

  const filteredTickets = kitchenTickets.filter((t) => {
    return stationFilter === 'All' || t.station === stationFilter;
  });

  const getUrgencyCardStyle = (status: string) => {
    if (status === 'ready') return 'border-emerald-500/50 bg-gradient-to-b from-emerald-950/20 to-[#0A0D15]';
    if (status === 'cooking') return 'border-blue-500/50 bg-gradient-to-b from-blue-950/20 to-[#0A0D15]';
    return 'border-amber-500/40 bg-gradient-to-b from-amber-950/20 to-[#0A0D15]';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'preparing':
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      case 'cooking':
        return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
      case 'ready':
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
      case 'completed':
        return 'bg-gray-800 text-gray-400 border border-gray-700';
      default:
        return 'bg-white/5 text-brand-muted';
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto">
      {/* Kitchen Industrial Workstation Header */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg">
            <ChefHat size={20} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              Kitchen Display Station (KDS)
              <span className="bg-brand-primary text-white text-[11px] px-2.5 py-0.5 rounded-full font-mono font-bold shadow-sm">
                {kitchenTickets.filter((t) => t.status !== 'completed').length} Pending
              </span>
            </h2>
            <p className="text-[11px] text-brand-muted mt-0.5">Station queue routing, bump bar workflows, and cooking timers</p>
          </div>
        </div>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            soundEnabled
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-sm'
              : 'bg-[#10141E] text-brand-muted border-white/10'
          }`}
        >
          <Bell size={13} /> Chime {soundEnabled ? 'ACTIVE' : 'MUTED'}
        </button>
      </div>

      {/* Station Tabs */}
      <div className="software-segmented-track p-1 rounded-xl flex gap-1">
        {stations.map((s) => (
          <button
            key={s}
            onClick={() => setStationFilter(s)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              stationFilter === s
                ? 'software-segmented-pill-active text-white shadow-sm'
                : 'text-brand-muted hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Kitchen Tickets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTickets.map((ticket) => (
          <div
            key={ticket.id}
            className={`rounded-2xl border p-4 flex flex-col justify-between transition-all shadow-xl software-card ${getUrgencyCardStyle(
              ticket.status
            )}`}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3 border-b border-white/[0.08] pb-2.5">
                <div>
                  <span className="font-mono font-black text-lg text-white">#{ticket.orderId}</span>
                  <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider mt-0.5">{ticket.station}</div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase tracking-wider ${getStatusBadge(ticket.status)}`}>
                    {ticket.status}
                  </span>
                  <div className="text-[10px] text-brand-muted mt-1 flex items-center justify-end gap-1 font-mono">
                    <Clock size={10} /> {ticket.createdTime} ({ticket.timeElapsed})
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2 my-2.5">
                {ticket.items.map((item, idx) => (
                  <div key={idx} className="bg-[#080B12] p-2.5 rounded-xl border border-white/[0.06]">
                    <div className="flex items-center justify-between text-white font-bold text-xs">
                      <span>{item.name}</span>
                      <span className="bg-[#141C2B] border border-white/10 px-2 py-0.5 rounded text-[11px] font-mono text-brand-primary font-black">
                        × {item.qty}
                      </span>
                    </div>
                    {item.note && (
                      <div className="text-[10px] text-amber-300 font-medium mt-1 flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        <Sparkles size={10} /> {item.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Industrial Action Bump Button */}
            <div className="pt-3 border-t border-white/[0.08] mt-2">
              {ticket.status === 'preparing' && (
                <button
                  onClick={() => advanceKitchenTicket(ticket.id)}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer active:scale-98"
                >
                  <Flame size={14} /> Start Cooking (Bump)
                </button>
              )}
              {ticket.status === 'cooking' && (
                <button
                  onClick={() => advanceKitchenTicket(ticket.id)}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer active:scale-98"
                >
                  <CheckCircle size={14} /> Mark Ready For Pickup
                </button>
              )}
              {ticket.status === 'ready' && (
                <button
                  onClick={() => advanceKitchenTicket(ticket.id)}
                  className="software-btn-primary text-white w-full py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer active:scale-98"
                >
                  <CheckCircle size={14} /> Complete Order
                </button>
              )}
              {ticket.status === 'completed' && (
                <div className="text-center text-[11px] text-brand-muted py-1 flex items-center justify-center gap-1 font-mono">
                  <CheckCircle size={12} className="text-emerald-400" /> Completed
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
