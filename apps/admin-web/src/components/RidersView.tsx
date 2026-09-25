import { useState } from 'react';
import { 
  Bike, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Navigation, 
  DollarSign, 
  ChefHat, 
  Users,
  ArrowRight
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export default function RidersView() {
  const { riders, orders, transitionRider } = useRestaurant();
  const [selectedRider, setSelectedRider] = useState<string | null>(null);

  const activeRiders = riders.filter((r) => r.status === 'On Delivery');
  const availableRiders = riders.filter((r) => r.status === 'Available');

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto">
      {/* Header Bar */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <Bike size={20} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              Rider Fleet Dispatch & GPS Telemetry
              <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs px-2.5 py-0.5 rounded-full font-mono font-bold">
                {activeRiders.length} Live On Route
              </span>
            </h2>
            <p className="text-[11px] text-brand-muted mt-0.5">Real-time rider coordinates in Lahore, delivery transitions, and COD cash accounting</p>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 w-full min-w-0">
        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-brand-primary/15 text-brand-primary flex items-center justify-center">
            <Bike size={20} />
          </div>
          <div>
            <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider">Total Fleet</div>
            <div className="text-lg font-black text-white font-mono">{riders.length} Riders</div>
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <Navigation size={20} />
          </div>
          <div>
            <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider">Active Route</div>
            <div className="text-lg font-black text-white font-mono">{activeRiders.length} Active</div>
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
            <CheckCircle size={20} />
          </div>
          <div>
            <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider">Available</div>
            <div className="text-lg font-black text-white font-mono">{availableRiders.length} Ready</div>
          </div>
        </div>

        <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center">
            <DollarSign size={20} />
          </div>
          <div>
            <div className="text-[10px] text-brand-muted uppercase font-mono tracking-wider">COD Collected</div>
            <div className="text-lg font-black text-white font-mono">PKR 11,050</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Rider Fleet Cards */}
        <div className="col-span-7 flex flex-col gap-3">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono">Active Fleet Workstation</h3>
          <div className="space-y-3">
            {riders.map((rider) => {
              const activeOrder = orders.find((o) => o.id === rider.currentOrderId);
              return (
                <div
                  key={rider.id}
                  onClick={() => setSelectedRider(rider.id)}
                  className={`software-surface p-4 rounded-2xl transition-all cursor-pointer border ${
                    selectedRider === rider.id
                      ? 'border-brand-primary shadow-lg shadow-red-500/15'
                      : 'border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={rider.icon} alt={rider.name} className="w-11 h-11 rounded-full object-cover border border-white/10" />
                      <div>
                        <div className="text-white font-bold text-xs flex items-center gap-2">
                          {rider.name}
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold border ${
                            rider.status === 'On Delivery' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                            rider.status === 'To Restaurant' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : 'bg-white/5 text-gray-300 border-white/10'
                          }`}>
                            {rider.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-brand-muted flex items-center gap-3 mt-1 font-mono">
                          <span className="flex items-center gap-1"><Phone size={11} /> {rider.phone}</span>
                          <span className="flex items-center gap-1"><MapPin size={11} /> {rider.location}</span>
                          <span className="text-white font-semibold">Deliveries: {rider.totalDeliveries}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick status progression actions */}
                    <div className="flex items-center gap-2">
                      {rider.status === 'On Delivery' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            transitionRider(rider.id, 'delivered');
                          }}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md cursor-pointer active:scale-95"
                        >
                          <CheckCircle size={12} /> Mark Delivered
                        </button>
                      )}
                      {rider.status === 'To Restaurant' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            transitionRider(rider.id, 'picked-up');
                          }}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md cursor-pointer active:scale-95"
                        >
                          <ArrowRight size={12} /> Picked Up
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Active Order snippet if any */}
                  {activeOrder && (
                    <div className="mt-3 pt-3 border-t border-white/[0.06] bg-[#070A11] p-2.5 rounded-xl flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-brand-muted text-[10px]">CURRENT ASSIGNMENT: </span>
                        <span className="font-bold text-white">#{activeOrder.id} • {activeOrder.customerName}</span>
                        <div className="text-[10px] text-brand-muted mt-0.5">{activeOrder.address}</div>
                      </div>
                      <span className="font-black text-brand-primary">PKR {activeOrder.total}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Lahore GPS Radar Screen */}
        <div className="col-span-5 software-surface rounded-2xl p-4 border border-white/[0.08] flex flex-col h-[520px]">
          <div className="flex items-center justify-between mb-3 border-b border-white/[0.06] pb-2">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono">Lahore GPS Dispatch Grid</h3>
            <span className="text-[9px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              TELEMETRY: ONLINE
            </span>
          </div>

          <div className="flex-1 bg-[#06080F] rounded-xl border border-white/[0.08] relative overflow-hidden flex items-center justify-center shadow-inner">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
              alt="Lahore Map"
              className="w-full h-full object-cover opacity-35 filter contrast-125 saturate-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080F] via-transparent to-[#06080F]/50"></div>

            {/* Restaurant Central Hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-rose-600 rounded-full border-2 border-white flex items-center justify-center text-white shadow-xl shadow-red-500/50">
                <ChefHat size={18} />
              </div>
              <span className="bg-black/90 px-2 py-0.5 rounded text-[9px] font-bold text-white mt-1 border border-white/10 font-mono">
                Burger 11 Bedian Lahore Hub
              </span>
            </div>

            {/* Rider Pins */}
            <div className="absolute top-1/3 left-1/3 flex flex-col items-center">
              <div className="w-7 h-7 bg-emerald-500 rounded-full border border-white flex items-center justify-center text-white shadow-lg shadow-emerald-500/40">
                <Bike size={13} />
              </div>
              <span className="bg-black/90 px-1.5 py-0.2 rounded text-[8px] font-bold text-emerald-400 mt-0.5 font-mono">
                Ali (1.2km)
              </span>
            </div>

            <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
              <div className="w-7 h-7 bg-emerald-500 rounded-full border border-white flex items-center justify-center text-white shadow-lg shadow-emerald-500/40">
                <Bike size={13} />
              </div>
              <span className="bg-black/90 px-1.5 py-0.2 rounded text-[8px] font-bold text-emerald-400 mt-0.5 font-mono">
                Usman (2.5km)
              </span>
            </div>

            {/* Customer Drop-off */}
            <div className="absolute bottom-1/3 left-1/4 flex flex-col items-center">
              <div className="w-6 h-6 bg-purple-500 rounded-full border border-white flex items-center justify-center text-white shadow">
                <Users size={11} />
              </div>
              <span className="bg-black/90 px-1.5 py-0.2 rounded text-[8px] font-bold text-purple-300 mt-0.5 font-mono">
                Clifton #00120
              </span>
            </div>

            {/* Map Legend */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-[9px] font-mono font-bold">
              <span className="flex items-center gap-1 text-emerald-400"><Bike size={11} /> Rider</span>
              <span className="flex items-center gap-1 text-rose-400"><ChefHat size={11} /> Hub</span>
              <span className="flex items-center gap-1 text-purple-400"><Users size={11} /> Customer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
