import { useState } from 'react';
import { 
  Settings, 
  Store, 
  Percent, 
  Lock, 
  Save, 
  Printer 
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export default function SettingsView() {
  const { showToast } = useRestaurant();
  const [storeName, setStoreName] = useState('Burger 11 (Pizza & Fast Food)');
  const [branch, setBranch] = useState('Bedian Rd, near to Amber Hospital, Haji Park Gohawa, Lahore');
  const [phone, setPhone] = useState('0321 4905145');
  const [owner, setOwner] = useState('Hamza Arif (حمزہ عارف)');
  const [taxRate, setTaxRate] = useState('16');
  const [taxInclusive, setTaxInclusive] = useState(false);
  const [printerWidth, setPrinterWidth] = useState<'80mm' | '58mm'>('80mm');
  const [posPin, setPosPin] = useState('1122');
  const [openingCash, setOpeningCash] = useState('15000');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Restaurant configuration saved successfully!');
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-4xl min-w-0 mx-auto">
      {/* Header */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white shadow-lg">
            <Settings size={20} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              System Configuration & Terminal Preferences
            </h2>
            <p className="text-[11px] text-brand-muted mt-0.5">Configure provincial tax computation (SRB/PRA), thermal printer rolls, and POS cashier credentials</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Store Profile */}
        <div className="software-surface rounded-2xl p-4 border border-white/[0.08]">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono mb-3 flex items-center gap-2 border-b border-white/[0.06] pb-2">
            <Store size={15} className="text-brand-primary" /> Store Profile & Provincial Jurisdiction
          </h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-brand-muted block mb-1 text-[11px]">Brand Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-medium focus:outline-none focus:border-brand-primary"
              />
            </div>
            <div>
              <label className="text-brand-muted block mb-1 text-[11px]">Hotline / Telephone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-brand-primary"
              />
            </div>
            <div className="col-span-2">
              <label className="text-brand-muted block mb-1 text-[11px]">Physical Branch Address</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-primary"
              />
            </div>
            <div className="col-span-2">
              <label className="text-brand-muted block mb-1 text-[11px]">Owner / Proprietor</label>
              <input
                type="text"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-medium focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>
        </div>

        {/* Deterministic Tax Rules */}
        <div className="software-surface rounded-2xl p-4 border border-white/[0.08]">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono mb-2 flex items-center gap-2 border-b border-white/[0.06] pb-2">
            <Percent size={15} className="text-brand-primary" /> Deterministic Tax Computation
          </h3>
          <p className="text-[11px] text-brand-muted mb-3">
            Pakistan provincial sales tax engine (Sindh SRB 16% / Punjab PRA 16%). Applied cleanly to all POS & online tickets.
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-brand-muted block mb-1 text-[11px]">Provincial Sales Tax (%)</label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-brand-primary"
              />
            </div>
            <div className="flex items-center gap-3 pt-5">
              <label className="flex items-center gap-2 cursor-pointer text-white font-medium text-xs">
                <input
                  type="checkbox"
                  checked={taxInclusive}
                  onChange={(e) => setTaxInclusive(e.target.checked)}
                  className="rounded bg-[#080C14] border-white/10 text-brand-primary focus:ring-0 w-4 h-4"
                />
                Tax Inclusive Pricing (menu rates already include tax)
              </label>
            </div>
          </div>
        </div>

        {/* Hardware & Printer Roll Options */}
        <div className="software-surface rounded-2xl p-4 border border-white/[0.08]">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono mb-3 flex items-center gap-2 border-b border-white/[0.06] pb-2">
            <Printer size={15} className="text-brand-primary" /> Thermal Receipt Workstation
          </h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-brand-muted block mb-1 text-[11px]">Printer Roll Width</label>
              <div className="software-segmented-track p-1 rounded-xl flex gap-1">
                <button
                  type="button"
                  onClick={() => setPrinterWidth('80mm')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    printerWidth === '80mm'
                      ? 'software-segmented-pill-active text-white shadow-sm'
                      : 'text-brand-muted hover:text-white'
                  }`}
                >
                  80mm Standard
                </button>
                <button
                  type="button"
                  onClick={() => setPrinterWidth('58mm')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    printerWidth === '58mm'
                      ? 'software-segmented-pill-active text-white shadow-sm'
                      : 'text-brand-muted hover:text-white'
                  }`}
                >
                  58mm Compact
                </button>
              </div>
            </div>
            <div>
              <label className="text-brand-muted block mb-1 text-[11px]">Shift Starting Cash Float</label>
              <div className="flex items-center gap-2 bg-[#080C14] border border-white/10 rounded-xl px-3 py-1.5">
                <span className="text-brand-muted font-bold font-mono text-xs">PKR</span>
                <input
                  type="number"
                  value={openingCash}
                  onChange={(e) => setOpeningCash(e.target.value)}
                  className="w-full bg-transparent text-white font-mono font-bold focus:outline-none text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Cashier Quick PIN */}
        <div className="software-surface rounded-2xl p-4 border border-white/[0.08]">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono mb-2 flex items-center gap-2 border-b border-white/[0.06] pb-2">
            <Lock size={15} className="text-brand-primary" /> Cashier & Workstation PIN
          </h3>
          <div className="max-w-xs text-xs">
            <label className="text-brand-muted block mb-1 text-[11px]">Operator Quick PIN</label>
            <input
              type="password"
              maxLength={4}
              value={posPin}
              onChange={(e) => setPosPin(e.target.value)}
              className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-mono tracking-widest text-base focus:outline-none focus:border-brand-primary"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="software-btn-primary text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <Save size={15} /> Save Workstation Settings
          </button>
        </div>
      </form>
    </div>
  );
}
