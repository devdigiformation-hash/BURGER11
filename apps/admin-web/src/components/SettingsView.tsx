import { useState, useEffect, useRef } from 'react';
import { 
  Settings, 
  Store, 
  Percent, 
  Lock, 
  Save, 
  Printer,
  User,
  Camera,
  Upload
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import EditProfileModal from './EditProfileModal';

export default function SettingsView() {
  const { showToast, ownerProfile, updateOwnerProfile } = useRestaurant();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states initialized from ownerProfile & default settings
  const [storeName, setStoreName] = useState('Burger 11 (Pizza & Fast Food)');
  const [branch, setBranch] = useState(ownerProfile.branchAddress);
  const [phone, setPhone] = useState(ownerProfile.phone);
  const [ownerName, setOwnerName] = useState(ownerProfile.name);
  const [ownerUrduName, setOwnerUrduName] = useState(ownerProfile.urduName);
  const [ownerRole, setOwnerRole] = useState(ownerProfile.role);
  const [ownerEmail, setOwnerEmail] = useState(ownerProfile.email);
  const [avatar, setAvatar] = useState(ownerProfile.avatar);

  const [taxRate, setTaxRate] = useState('16');
  const [taxInclusive, setTaxInclusive] = useState(false);
  const [printerWidth, setPrinterWidth] = useState<'80mm' | '58mm'>('80mm');
  const [posPin, setPosPin] = useState('1122');
  const [openingCash, setOpeningCash] = useState('15000');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync state if ownerProfile updates via modal
  useEffect(() => {
    setBranch(ownerProfile.branchAddress);
    setPhone(ownerProfile.phone);
    setOwnerName(ownerProfile.name);
    setOwnerUrduName(ownerProfile.urduName);
    setOwnerRole(ownerProfile.role);
    setOwnerEmail(ownerProfile.email);
    setAvatar(ownerProfile.avatar);
  }, [ownerProfile]);

  const handleQuickPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const newAvatar = event.target.result as string;
        setAvatar(newAvatar);
        updateOwnerProfile({ avatar: newAvatar });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateOwnerProfile({
      name: ownerName,
      urduName: ownerUrduName,
      role: ownerRole,
      phone: phone,
      email: ownerEmail,
      branchAddress: branch,
      avatar: avatar
    });
    showToast('Restaurant configuration and Owner Profile saved successfully!');
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-4xl min-w-0 mx-auto select-none">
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
            <p className="text-[11px] text-brand-muted mt-0.5">
              Owner identity credentials, provincial tax computation (SRB/PRA), thermal printer rolls, and POS cashier credentials
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Section 1: Owner Profile & Executive Picture Customization */}
        <div className="software-surface rounded-2xl p-5 border border-white/[0.08] relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <User size={16} className="text-brand-primary" />
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
                Owner & Proprietor Profile (حمزہ عارف)
              </h3>
              <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                Owner Access Active
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="software-btn-primary text-white text-xs px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Camera size={13} />
              <span>Full Profile Editor</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* Owner Picture with 1-click change */}
            <div className="relative group shrink-0">
              <img
                src={avatar}
                alt={ownerName}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1548778797-7d8cf3eefd24?w=200&q=80';
                }}
                className="w-24 h-24 rounded-2xl object-cover border-2 border-brand-primary shadow-xl shadow-red-500/20 ring-4 ring-white/10"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/65 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white text-[10px] font-bold gap-1"
                title="Click to select picture from computer"
              >
                <Camera size={18} />
                <span>Upload PC</span>
              </button>
            </div>

            <div className="flex-1 w-full space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-black text-white flex items-center gap-2">
                    {ownerName} <span className="text-brand-primary font-urdu">({ownerUrduName})</span>
                  </div>
                  <div className="text-xs text-brand-muted font-mono">{ownerRole} • Burger 11 Lahore</div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleQuickPhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-[#121826] hover:bg-[#1A2234] border border-white/15 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
                  >
                    <Upload size={12} className="text-brand-primary" />
                    <span>Upload New Photo</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div>
                  <label className="text-brand-muted block mb-1 text-[11px]">Owner Full Name (English)</label>
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-medium focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="text-brand-muted block mb-1 text-[11px]">Owner Name (Urdu)</label>
                  <input
                    type="text"
                    value={ownerUrduName}
                    onChange={(e) => setOwnerUrduName(e.target.value)}
                    className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-medium focus:outline-none focus:border-brand-primary font-urdu"
                  />
                </div>
                <div>
                  <label className="text-brand-muted block mb-1 text-[11px]">Designation / Title</label>
                  <input
                    type="text"
                    value={ownerRole}
                    onChange={(e) => setOwnerRole(e.target.value)}
                    className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-medium focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="text-brand-muted block mb-1 text-[11px]">Direct Email</label>
                  <input
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Store Profile & Location */}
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
              <label className="text-brand-muted block mb-1 text-[11px]">Hotline / Official Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-brand-primary"
              />
            </div>
            <div className="col-span-2">
              <label className="text-brand-muted block mb-1 text-[11px]">Physical Branch Address (Lahore)</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Deterministic Tax Rules */}
        <div className="software-surface rounded-2xl p-4 border border-white/[0.08]">
          <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono mb-2 flex items-center gap-2 border-b border-white/[0.06] pb-2">
            <Percent size={15} className="text-brand-primary" /> Deterministic Tax Computation
          </h3>
          <p className="text-[11px] text-brand-muted mb-3">
            Pakistan provincial sales tax engine (Punjab PRA 16% / Sindh SRB 16%). Applied cleanly to all POS & online tickets.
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

        {/* Section 4: Hardware & Printer Roll Options */}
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

        {/* Section 5: Cashier Quick PIN */}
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
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            className="software-btn-primary text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <Save size={15} /> Save All Settings & Profile
          </button>
        </div>
      </form>

      {/* Edit Profile Full Modal */}
      <EditProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
