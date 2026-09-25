import { useState, useRef } from 'react';
import { 
  X, 
  Camera, 
  Upload, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Check, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import type { OwnerProfile } from '../types/restaurant';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_AVATARS = [
  {
    name: 'Current Friendly Male (Heavy-Set)',
    url: 'https://images.unsplash.com/photo-1548778797-7d8cf3eefd24?w=200&q=80',
  },
  {
    name: 'Executive Chef & Owner',
    url: 'https://images.unsplash.com/photo-1600603406200-5b2a104684ac?w=200&q=80',
  },
  {
    name: 'Modern Restaurant Manager',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    name: 'Burger 11 Official Mascot Emblem',
    url: '/burger11-logo.jpg',
  },
];

export default function EditProfileModal({ isOpen, onClose }: EditProfileModalProps) {
  const { ownerProfile, updateOwnerProfile } = useRestaurant();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<OwnerProfile>({ ...ownerProfile });
  const [urlInput, setUrlInput] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'presets'>('upload');

  if (!isOpen) return null;

  // Handle local file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFormData((prev) => ({
          ...prev,
          avatar: event.target!.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    if (urlInput.trim()) {
      setFormData((prev) => ({ ...prev, avatar: urlInput.trim() }));
      setUrlInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateOwnerProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto select-none">
      <div className="software-surface border border-white/15 rounded-3xl w-full max-w-xl shadow-2xl relative animate-in fade-in zoom-in-95 duration-150 overflow-hidden my-6">
        {/* Modal Top Header */}
        <div className="p-5 border-b border-white/[0.08] flex items-center justify-between bg-[#0A0E18]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-primary to-rose-600 flex items-center justify-center text-white shadow-lg shadow-red-500/25">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                Edit Owner Profile & Credentials
                <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                  Verified Owner
                </span>
              </h2>
              <p className="text-[11px] text-brand-muted">Update Hamza Arif profile photo, contact details, and branch role</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-brand-muted hover:text-white p-1.5 rounded-xl hover:bg-white/5 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Section 1: Profile Photo Customization Card */}
          <div className="bg-[#080B14] p-4 rounded-2xl border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Camera size={14} className="text-brand-primary" /> Profile Photo & Avatar
              </span>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    avatar: 'https://images.unsplash.com/photo-1548778797-7d8cf3eefd24?w=200&q=80',
                  }))
                }
                className="text-[10px] text-brand-muted hover:text-white flex items-center gap-1 font-mono transition-colors"
              >
                <RotateCcw size={10} /> Reset Default
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Live Avatar Preview */}
              <div className="relative group shrink-0">
                <img
                  src={formData.avatar}
                  alt={formData.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1548778797-7d8cf3eefd24?w=200&q=80';
                  }}
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-brand-primary shadow-xl shadow-red-500/20 ring-4 ring-white/10"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/60 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white text-[9px] font-bold gap-1"
                >
                  <Camera size={16} />
                  <span>Change</span>
                </button>
              </div>

              {/* Photo Source Selector & Options */}
              <div className="flex-1 w-full space-y-2.5">
                <div className="software-segmented-track p-0.5 rounded-xl flex gap-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('upload')}
                    className={`flex-1 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      activeTab === 'upload' ? 'software-segmented-pill-active text-white' : 'text-brand-muted'
                    }`}
                  >
                    Upload Computer File
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('url')}
                    className={`flex-1 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      activeTab === 'url' ? 'software-segmented-pill-active text-white' : 'text-brand-muted'
                    }`}
                  >
                    Paste Image URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('presets')}
                    className={`flex-1 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      activeTab === 'presets' ? 'software-segmented-pill-active text-white' : 'text-brand-muted'
                    }`}
                  >
                    Pick Preset
                  </button>
                </div>

                {activeTab === 'upload' && (
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="software-btn-primary text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Upload size={13} /> Select Photo from PC
                    </button>
                    <span className="text-[10px] text-brand-muted font-mono truncate">
                      JPG, PNG, WEBP (Instant Update)
                    </span>
                  </div>
                )}

                {activeTab === 'url' && (
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      placeholder="Paste image web link (https://...)"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      className="flex-1 bg-[#101624] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary"
                    />
                    <button
                      type="button"
                      onClick={handleApplyUrl}
                      className="bg-[#1A2234] hover:bg-brand-primary text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-colors border border-white/10"
                    >
                      Apply
                    </button>
                  </div>
                )}

                {activeTab === 'presets' && (
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {PRESET_AVATARS.map((preset) => (
                      <div
                        key={preset.name}
                        onClick={() => setFormData((prev) => ({ ...prev, avatar: preset.url }))}
                        className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all p-0.5 ${
                          formData.avatar === preset.url
                            ? 'border-brand-primary ring-2 ring-brand-primary/40'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                        title={preset.name}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-11 object-cover rounded-lg" />
                        {formData.avatar === preset.url && (
                          <div className="absolute top-1 right-1 bg-brand-primary text-white rounded-full p-0.5 shadow-md">
                            <Check size={8} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Owner Personal & Professional Details */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono border-b border-white/[0.06] pb-1.5 flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-400" /> Executive Profile Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div>
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Owner Full Name (English) *
                </label>
                <div className="relative">
                  <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 pl-9 pr-3 text-white font-medium focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Owner Name (Urdu - اردو)
                </label>
                <input
                  type="text"
                  value={formData.urduName}
                  onChange={(e) => setFormData({ ...formData, urduName: e.target.value })}
                  placeholder="حمزہ عارف"
                  className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 px-3 text-white font-medium focus:outline-none focus:border-brand-primary text-right"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Title / Executive Role
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="Owner & Managing Director"
                  className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 px-3 text-white font-medium focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Direct Mobile / Telephone *
                </label>
                <div className="relative">
                  <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary" />
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 pl-9 pr-3 text-white font-mono focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Official Email Address
                </label>
                <div className="relative">
                  <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 pl-9 pr-3 text-white focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Branch Name
                </label>
                <input
                  type="text"
                  value={formData.branchName}
                  onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
                  className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-brand-primary font-medium"
                />
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  City & Jurisdiction
                </label>
                <input
                  type="text"
                  disabled
                  value="Lahore, Punjab (PRA Compliant)"
                  className="w-full bg-[#080B12] border border-white/5 rounded-xl py-2 px-3 text-brand-muted font-mono cursor-not-allowed"
                />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="text-brand-muted block mb-1 text-[11px] font-semibold">
                  Lahore Branch Address
                </label>
                <div className="relative">
                  <MapPin size={13} className="absolute left-3 top-3 text-amber-400" />
                  <textarea
                    rows={2}
                    value={formData.branchAddress}
                    onChange={(e) => setFormData({ ...formData, branchAddress: e.target.value })}
                    className="w-full bg-[#0A0E18] border border-white/10 rounded-xl py-2 pl-9 pr-3 text-white focus:outline-none focus:border-brand-primary text-xs leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer Controls */}
          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
            <span className="text-[10px] text-brand-muted font-mono flex items-center gap-1">
              <Sparkles size={11} className="text-amber-400" /> Automatically persists to local storage
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-brand-muted hover:text-white bg-white/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="software-btn-primary text-white px-5 py-2 rounded-xl text-xs font-bold shadow-lg cursor-pointer flex items-center gap-1.5 active:scale-95"
              >
                <Check size={14} /> Save Profile Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
