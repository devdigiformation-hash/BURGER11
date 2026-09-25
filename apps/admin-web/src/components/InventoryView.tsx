import { useState } from 'react';
import { 
  ClipboardList, 
  AlertTriangle, 
  PlusCircle, 
  Search, 
  Layers,
  X
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import type { InventoryItem } from '../types/restaurant';

export default function InventoryView() {
  const { inventory, adjustStock } = useRestaurant();
  const [search, setSearch] = useState('');
  const [showAdjustModal, setShowAdjustModal] = useState<InventoryItem | null>(null);
  const [adjustType, setAdjustType] = useState<'restock' | 'wastage' | 'audit'>('restock');
  const [adjustQty, setAdjustQty] = useState('');

  const lowStockItems = inventory.filter((i) => i.lowStock);

  const filtered = inventory.filter((i) =>
    i.ingredient.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showAdjustModal || !adjustQty) return;
    await adjustStock(showAdjustModal.id, adjustType, Number(adjustQty));
    setShowAdjustModal(null);
    setAdjustQty('');
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto">
      {/* Header */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-white shadow-lg">
            <ClipboardList size={20} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              Raw Materials Inventory & BOM Audit
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded-full font-mono font-bold">
                {lowStockItems.length} Low Stock Signals
              </span>
            </h2>
            <p className="text-[11px] text-brand-muted mt-0.5">Deterministic order recipe deductions, automated warehouse stock counts, and purchase thresholds</p>
          </div>
        </div>
      </div>

      {/* Low Stock Warning Banner */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/30 p-3.5 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
              <AlertTriangle size={18} />
            </div>
            <div>
              <div className="text-white font-bold text-xs uppercase font-mono tracking-wider">
                Critical Material Shortage Alert
              </div>
              <div className="text-[11px] text-red-300/80 mt-0.5 font-mono">
                {lowStockItems.map((i) => `${i.ingredient} (${i.currentQty} ${i.unit})`).join(' • ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Table & Recipe Mapping */}
      <div className="grid grid-cols-12 gap-5">
        {/* Ingredients Table */}
        <div className="col-span-8 software-surface rounded-2xl border border-white/[0.08] overflow-hidden shadow-xl flex flex-col">
          <div className="p-3.5 border-b border-white/[0.08] flex items-center justify-between bg-[#080B12]">
            <h3 className="text-white font-bold text-xs uppercase font-mono tracking-wider">Warehouse Material Ledger</h3>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={13} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter ingredients..."
                className="w-full bg-[#101624] border border-white/10 rounded-xl py-1.5 pl-8 pr-3 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#06080E] text-brand-muted font-mono font-bold text-[9px] uppercase border-b border-white/[0.06] tracking-wider">
                <tr>
                  <th className="py-3 px-4">INGREDIENT</th>
                  <th className="py-3 px-4">CURRENT BALANCE</th>
                  <th className="py-3 px-4">MIN LEVEL</th>
                  <th className="py-3 px-4">UNIT COST</th>
                  <th className="py-3 px-4">HEALTH</th>
                  <th className="py-3 px-4 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-4 font-bold text-white text-xs">{item.ingredient}</td>
                    <td className="py-3 px-4 font-mono font-extrabold text-xs text-white">
                      {item.currentQty} <span className="text-[10px] font-normal text-brand-muted">{item.unit}</span>
                    </td>
                    <td className="py-3 px-4 text-brand-muted font-mono text-[11px]">
                      {item.reorderThreshold} {item.unit}
                    </td>
                    <td className="py-3 px-4 text-brand-muted font-mono text-[11px]">PKR {item.costPerUnit}</td>
                    <td className="py-3 px-4">
                      {item.lowStock ? (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono bg-rose-500/20 text-rose-400 border border-rose-500/30">
                          REORDER
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          OPTIMAL
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setShowAdjustModal(item)}
                        className="bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-white px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Adjust
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recipe BOM Reference */}
        <div className="col-span-4 software-surface rounded-2xl p-4 border border-white/[0.08] flex flex-col gap-3">
          <div className="flex items-center gap-2 border-b border-white/[0.06] pb-2.5">
            <Layers size={16} className="text-brand-primary" />
            <h3 className="font-bold text-white text-xs uppercase font-mono tracking-wider">Deterministic Recipe BOM</h3>
          </div>
          <p className="text-[11px] text-brand-muted leading-relaxed">
            Every order completed via POS or online automatically decrements raw ingredient inventory through pure deterministic formula:
          </p>

          <div className="space-y-2.5">
            <div className="bg-[#080B12] p-3 rounded-xl border border-white/[0.06] text-xs">
              <div className="font-bold text-white flex items-center justify-between mb-1.5">
                <span>Classic / Zinger Burger</span>
                <span className="text-brand-primary font-mono text-[10px]">1 Unit</span>
              </div>
              <ul className="text-brand-muted text-[10px] space-y-1 list-disc list-inside font-mono">
                <li>1 × Burger Bun (inv4)</li>
                <li>0.15 kg × Chicken / Patty (inv1)</li>
                <li>20g × Eleven Special Sauce (inv9)</li>
                <li>15g × Fresh Tomatoes & Salad (inv2)</li>
              </ul>
            </div>

            <div className="bg-[#080B12] p-3 rounded-xl border border-white/[0.06] text-xs">
              <div className="font-bold text-white flex items-center justify-between mb-1.5">
                <span>Chicken Pizza Medium</span>
                <span className="text-brand-primary font-mono text-[10px]">1 Unit</span>
              </div>
              <ul className="text-brand-muted text-[10px] space-y-1 list-disc list-inside font-mono">
                <li>1 × Pizza Dough Ball (inv8)</li>
                <li>0.2 kg × Mozzarella Cheese (inv3)</li>
                <li>0.18 kg × Fajita Chicken (inv1)</li>
              </ul>
            </div>

            <div className="bg-[#080B12] p-3 rounded-xl border border-white/[0.06] text-xs">
              <div className="font-bold text-white flex items-center justify-between mb-1.5">
                <span>Loaded French Fries</span>
                <span className="text-brand-primary font-mono text-[10px]">1 Unit</span>
              </div>
              <ul className="text-brand-muted text-[10px] space-y-1 list-disc list-inside font-mono">
                <li>0.25 kg × Potatoes (inv7)</li>
                <li>0.08 kg × Cheddar Cheese (inv3)</li>
                <li>50 ml × Cooking Oil (inv6)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {showAdjustModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <form
            onSubmit={handleAdjust}
            className="software-surface border border-white/15 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/[0.08] bg-[#0A0D15]">
              <h3 className="font-bold text-white text-xs flex items-center gap-2">
                <PlusCircle size={15} className="text-brand-primary" /> Adjust {showAdjustModal.ingredient}
              </h3>
              <button
                type="button"
                onClick={() => setShowAdjustModal(null)}
                className="text-brand-muted hover:text-white cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="p-4 space-y-3 text-xs">
              <div>
                <label className="text-brand-muted block mb-1.5 text-[11px]">Adjustment Operation</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setAdjustType('restock')}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      adjustType === 'restock'
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                        : 'bg-[#080B12] border-white/10 text-brand-muted'
                    }`}
                  >
                    + Restock
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdjustType('wastage')}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      adjustType === 'wastage'
                        ? 'bg-rose-600/20 border-rose-500 text-rose-400'
                        : 'bg-[#080B12] border-white/10 text-brand-muted'
                    }`}
                  >
                    - Wastage
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdjustType('audit')}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      adjustType === 'audit'
                        ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                        : 'bg-[#080B12] border-white/10 text-brand-muted'
                    }`}
                  >
                    = Set Count
                  </button>
                </div>
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px]">
                  Quantity ({showAdjustModal.unit})
                </label>
                <input
                  type="number"
                  step="any"
                  required
                  placeholder="e.g. 10"
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(e.target.value)}
                  className="w-full bg-[#080B12] border border-white/10 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="text-[11px] text-brand-muted bg-[#080B12] p-2.5 rounded-xl border border-white/[0.06] font-mono">
                Current Registered Balance: <strong className="text-white">{showAdjustModal.currentQty} {showAdjustModal.unit}</strong>
              </div>
            </div>

            <div className="p-3.5 bg-[#080B12] border-t border-white/[0.08] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdjustModal(null)}
                className="px-3.5 py-1.5 text-brand-muted hover:text-white cursor-pointer text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="software-btn-primary text-white px-4 py-1.5 rounded-xl font-bold cursor-pointer text-xs"
              >
                Commit Adjustment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
