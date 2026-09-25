import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  ChefHat, 
  Bike, 
  Users, 
  ClipboardList, 
  BarChart3, 
  Settings as SettingsIcon,
  Search,
  MapPin,
  Bell,
  ChevronDown,
  CheckCircle,
  HardDrive,
  Camera
} from 'lucide-react';
import classNames from 'classnames';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import Dashboard from './components/Dashboard';
import POSTerminal from './components/POSTerminal';
import OrdersView from './components/OrdersView';
import KDSView from './components/KDSView';
import RidersView from './components/RidersView';
import MenuView from './components/MenuView';
import InventoryView from './components/InventoryView';
import CustomersView from './components/CustomersView';
import ReportsView from './components/ReportsView';
import SettingsView from './components/SettingsView';
import ReceiptModal from './components/ReceiptModal';
import EditProfileModal from './components/EditProfileModal';

function SidebarItem({
  icon: Icon,
  label,
  active,
  badge,
  onClick,
}: {
  icon: any;
  label: string;
  active?: boolean;
  badge?: string;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={classNames(
        'flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all mb-1 select-none font-medium',
        active
          ? 'bg-gradient-to-r from-[#FF2E4D] to-[#E01E3B] text-white shadow-lg shadow-red-500/25 border border-white/20'
          : 'text-brand-muted hover:bg-white/[0.04] hover:text-white'
      )}
    >
      <div className="flex items-center gap-3">
        <Icon size={17} className={active ? 'text-white' : 'text-brand-muted'} />
        <span className="text-xs font-semibold">{label}</span>
      </div>
      {badge && (
        <div
          className={classNames(
            'text-[9px] font-extrabold font-mono px-2 py-0.5 rounded-full',
            active ? 'bg-white text-brand-primary' : 'bg-[#1C2538] text-white/90 border border-white/10'
          )}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

function Sidebar() {
  const { activeTab, setActiveTab, orders, riders } = useRestaurant();

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
  ).length;

  const activeRidersCount = riders.filter((r) => r.status === 'On Delivery').length;

  return (
    <aside className="w-[250px] bg-[#07090F] flex flex-col h-screen border-r border-white/[0.07] flex-shrink-0 select-none shadow-2xl">
      {/* Brand Header */}
      <div
        onClick={() => setActiveTab('dashboard')}
        className="flex items-center gap-3 px-4 py-4 cursor-pointer border-b border-white/[0.06] bg-[#090C14] hover:bg-white/[0.02] transition-colors"
      >
        <img
          src="/burger11-logo.jpg"
          alt="Burger 11 Official Logo"
          className="w-11 h-11 rounded-2xl object-cover border-2 border-brand-primary/50 shadow-lg shadow-red-500/30 ring-2 ring-white/10 shrink-0"
        />
        <div className="min-w-0">
          <h1 className="text-white font-black text-sm tracking-wide leading-tight flex items-center gap-1">
            BURGER <span className="text-brand-primary font-mono font-extrabold text-base">11</span>
          </h1>
          <p className="text-[9px] text-brand-muted uppercase tracking-wider font-mono truncate">
            Pizza & Fast Food OS
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto">
        <SidebarItem
          icon={LayoutDashboard}
          label="Dashboard"
          active={activeTab === 'dashboard'}
          onClick={() => setActiveTab('dashboard')}
        />
        <SidebarItem
          icon={ShoppingCart}
          label="Orders"
          badge={activeOrdersCount ? String(activeOrdersCount) : '12'}
          active={activeTab === 'orders'}
          onClick={() => setActiveTab('orders')}
        />
        <SidebarItem
          icon={Package}
          label="Menu / Products"
          active={activeTab === 'menu'}
          onClick={() => setActiveTab('menu')}
        />
        <SidebarItem
          icon={ChefHat}
          label="Kitchen (KDS)"
          active={activeTab === 'kds'}
          onClick={() => setActiveTab('kds')}
        />
        <SidebarItem
          icon={Bike}
          label="Riders / Delivery"
          badge={activeRidersCount ? String(activeRidersCount) : '5'}
          active={activeTab === 'riders'}
          onClick={() => setActiveTab('riders')}
        />
        <SidebarItem
          icon={Users}
          label="Customers / CRM"
          active={activeTab === 'customers'}
          onClick={() => setActiveTab('customers')}
        />
        <SidebarItem
          icon={ClipboardList}
          label="Inventory"
          active={activeTab === 'inventory'}
          onClick={() => setActiveTab('inventory')}
        />
        <SidebarItem
          icon={BarChart3}
          label="Reports & Analytics"
          active={activeTab === 'reports'}
          onClick={() => setActiveTab('reports')}
        />
        <SidebarItem
          icon={SettingsIcon}
          label="Settings"
          active={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
        />
      </nav>

      {/* Workstation Promo Card */}
      <div className="p-3">
        <div className="software-surface p-3 rounded-2xl text-center relative overflow-hidden border border-white/[0.08]">
          <div className="relative w-full h-24 rounded-xl overflow-hidden mb-2 border border-brand-primary/30 shadow-md">
            <img
              src="/burger11-logo.jpg"
              alt="Burger 11 Official Logo"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-1.5 left-2 right-2 text-center">
              <span className="text-white font-extrabold text-[11px] font-mono tracking-wider drop-shadow-md">
                BURGER 11 LAHORE
              </span>
            </div>
          </div>
          <p className="text-brand-muted text-[10px] leading-tight mb-2.5">
            Pizza, Burgers & Fast Food
          </p>
          <button
            onClick={() => setActiveTab('pos')}
            className="software-btn-primary text-white w-full py-1.5 rounded-lg text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer"
          >
            Launch POS →
          </button>
        </div>
      </div>

      {/* System Status Footer */}
      <div className="px-4 py-2.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-brand-muted font-mono bg-[#06080E]">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]"></div>
          <span className="text-white/80 font-bold">ONLINE</span>
        </div>
        <span className="text-brand-muted text-[9px]">TERMINAL-01</span>
      </div>
    </aside>
  );
}

function Header() {
  const { searchQuery, setSearchQuery, setActiveTab, ownerProfile } = useRestaurant();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.getElementById('global-search-input');
        if (input) input.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="h-[68px] flex items-center justify-between px-7 bg-[#080B12] border-b border-white/[0.07] shrink-0 select-none shadow-sm">
      {/* Search Input */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={14} />
        <input
          id="global-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products, orders, riders..."
          className="w-full bg-[#101624] border border-white/10 rounded-xl py-1.5 pl-8 pr-14 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary transition-colors shadow-inner"
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center text-[9px] text-brand-muted font-mono bg-[#182032] px-1.5 py-0.5 rounded border border-white/10 pointer-events-none">
          Ctrl + K
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Lahore Branch Location Selector */}
        <div
          onClick={() => setActiveTab('settings')}
          className="flex items-center gap-2.5 bg-[#101624] border border-white/10 rounded-xl px-3 py-1.5 cursor-pointer hover:border-white/20 transition-all shadow-sm"
          title="Branch Settings & Location"
        >
          <div className="w-7 h-7 bg-brand-primary/10 border border-brand-primary/20 rounded-lg flex items-center justify-center text-brand-primary">
            <MapPin size={14} />
          </div>
          <div>
            <div className="text-xs font-bold text-white leading-tight">{ownerProfile.branchName}</div>
            <div className="text-[10px] text-brand-muted font-mono">Lahore, PK</div>
          </div>
          <ChevronDown size={13} className="text-brand-muted ml-1" />
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <div
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative cursor-pointer text-brand-muted hover:text-white p-2 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
          >
            <Bell size={17} />
            <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-primary rounded-full text-[8px] font-bold text-white flex items-center justify-center border-2 border-[#080B12]">
              3
            </div>
          </div>

          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 software-surface border border-white/15 rounded-2xl shadow-2xl p-4 z-50">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 mb-3">
                <span className="font-bold text-white text-xs uppercase font-mono">Telemetry Alerts</span>
                <span className="text-[10px] text-brand-primary cursor-pointer font-bold">Mark all read</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#080B12] border border-white/[0.06]">
                  <div className="font-bold text-white text-xs">New Delivery Order #00124</div>
                  <div className="text-[10px] text-brand-muted font-mono mt-0.5">Combo 1 • Bedian Rd, Lahore</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#080B12] border border-white/[0.06]">
                  <div className="font-bold text-amber-400 text-xs">Low Stock Warning</div>
                  <div className="text-[10px] text-brand-muted font-mono mt-0.5">Chicken Zinger Fillets (6 kg) below minimum.</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#080B12] border border-white/[0.06]">
                  <div className="font-bold text-emerald-400 text-xs">Rider Ali Raza Delivered #00120</div>
                  <div className="text-[10px] text-brand-muted font-mono mt-0.5">COD Cash collected: PKR 650.</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Owner Controls */}
        <div
          onClick={() => setIsEditProfileOpen(true)}
          className="flex items-center gap-2.5 pl-3 border-l border-white/[0.08] cursor-pointer group hover:opacity-95 transition-all"
          title="Click to Edit Owner Profile & Photo"
        >
          <div className="relative">
            <img
              src={ownerProfile.avatar}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1548778797-7d8cf3eefd24?w=200&q=80';
              }}
              alt={ownerProfile.name}
              className="w-9 h-9 rounded-full object-cover border-2 border-brand-primary/50 shadow-md ring-2 ring-white/10 group-hover:border-brand-primary transition-all"
            />
            <div className="absolute -bottom-0.5 -right-0.5 bg-[#080B12] rounded-full p-0.5 border border-white/20 text-brand-primary group-hover:scale-110 transition-transform">
              <Camera size={8} />
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-white leading-tight flex items-center gap-1.5">
              <span>{ownerProfile.name}</span>
              <span className="text-[8px] bg-brand-primary/20 text-brand-primary px-1 rounded font-mono font-bold border border-brand-primary/30 uppercase">
                Edit
              </span>
            </div>
            <div className="text-[10px] text-brand-muted font-mono">{ownerProfile.role} ({ownerProfile.urduName})</div>
          </div>
        </div>
      </div>

      {/* Edit Owner Profile Modal */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
      />
    </header>
  );
}

function MainContent() {
  const { activeTab, setActiveTab, printReceiptOrder, setPrintReceiptOrder, toastMessage } = useRestaurant();

  return (
    <div className="flex-1 min-w-0 flex flex-col overflow-hidden relative bg-[#07090E]">
      <Header />
      <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden p-3 sm:p-5">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'pos' && <POSTerminal />}
        {activeTab === 'orders' && <OrdersView />}
        {activeTab === 'menu' && <MenuView />}
        {activeTab === 'kds' && <KDSView />}
        {activeTab === 'riders' && <RidersView />}
        {activeTab === 'customers' && <CustomersView />}
        {activeTab === 'inventory' && <InventoryView />}
        {activeTab === 'reports' && <ReportsView />}
        {activeTab === 'settings' && <SettingsView />}
      </main>

      {/* Desktop Bottom Status Diagnostics Bar */}
      <footer className="h-9 bg-[#07090F] border-t border-white/[0.07] px-6 flex items-center justify-between text-[10px] text-brand-muted font-mono shrink-0 select-none">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]"></div>
            <span className="text-white/80 font-bold">BURGER-11 OS READY</span>
          </div>
          <span className="text-white/20">|</span>
          <span className="flex items-center gap-1">
            <HardDrive size={11} className="text-blue-400" /> LOCAL DB SYNC: OK
          </span>
          <span className="text-white/20">|</span>
          <span>LATENCY: 12ms</span>
        </div>

        {/* Quick Launch Chips */}
        <div className="flex items-center gap-4 font-bold text-[11px] font-sans">
          <button
            onClick={() => setActiveTab('pos')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'pos' ? 'text-brand-primary' : 'hover:text-white'
            }`}
          >
            <ShoppingCart size={12} /> POS
          </button>
          <button
            onClick={() => setActiveTab('kds')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'kds' ? 'text-brand-primary' : 'hover:text-white'
            }`}
          >
            <ChefHat size={12} /> Kitchen
          </button>
          <button
            onClick={() => setActiveTab('riders')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'riders' ? 'text-brand-primary' : 'hover:text-white'
            }`}
          >
            <Bike size={12} /> Riders
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'reports' ? 'text-brand-primary' : 'hover:text-white'
            }`}
          >
            <BarChart3 size={12} /> Reports
          </button>
        </div>
      </footer>

      {/* Thermal Receipt Print Modal */}
      {printReceiptOrder && (
        <ReceiptModal
          order={printReceiptOrder}
          onClose={() => setPrintReceiptOrder(null)}
        />
      )}

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-12 right-6 z-50 bg-[#121927] border border-white/20 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-bounce">
          <CheckCircle size={15} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <RestaurantProvider>
      <div className="flex h-screen w-screen max-w-full bg-[#07090E] overflow-hidden text-brand-text">
        <Sidebar />
        <MainContent />
      </div>
    </RestaurantProvider>
  );
}
