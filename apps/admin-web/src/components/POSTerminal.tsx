import { useState } from 'react';
import { 
  Search, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  Printer, 
  X,
  User,
  Phone,
  MapPin,
  Utensils,
  ShoppingBag,
  Bike
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export default function POSTerminal() {
  const { products, cart, addToCart, updateCartQty, removeFromCart, clearCart, placeOrder } = useRestaurant();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway' | 'Delivery'>('Dine-In');
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [phone, setPhone] = useState('0300-1234567');
  const [address, setAddress] = useState('Bedian Rd, near Amber Hospital, Lahore');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'JazzCash' | 'Easypaisa' | 'Raast'>('Cash');
  const [cashTendered, setCashTendered] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['All', 'Deals / Combos', 'Pizza Flavours', 'Special Pizzas', 'Fast Food Items', 'Fries'];

  const filteredProducts = products.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.16); // 16% Sindh/PRA sales tax
  const total = subtotal + tax;
  const tenderedNum = Number(cashTendered) || 0;
  const changeDue = tenderedNum > total ? tenderedNum - total : 0;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);
    try {
      await placeOrder({
        customerName,
        phone,
        address: orderType === 'Delivery' ? address : `Table / Counter (${orderType})`,
        type: orderType,
        paymentMethod,
      });
      setCashTendered('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickCash = (amt: number) => {
    setCashTendered(String(amt));
  };

  return (
    <div className="flex h-full gap-5 max-w-[1600px] mx-auto">
      {/* Products Touch Workspace */}
      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        {/* Top Control Ribbon */}
        <div className="software-surface p-3.5 rounded-2xl border border-white/[0.08] flex items-center justify-between gap-4">
          {/* Flutter Segmented Control for Order Type */}
          <div className="software-segmented-track p-1 rounded-xl flex gap-1">
            <button
              onClick={() => setOrderType('Dine-In')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                orderType === 'Dine-In' ? 'software-segmented-pill-active text-white shadow-sm' : 'text-brand-muted hover:text-white'
              }`}
            >
              <Utensils size={13} className="text-blue-400" /> Dine-In
            </button>
            <button
              onClick={() => setOrderType('Takeaway')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                orderType === 'Takeaway' ? 'software-segmented-pill-active text-white shadow-sm' : 'text-brand-muted hover:text-white'
              }`}
            >
              <ShoppingBag size={13} className="text-amber-400" /> Takeaway
            </button>
            <button
              onClick={() => setOrderType('Delivery')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                orderType === 'Delivery' ? 'software-segmented-pill-active text-white shadow-sm' : 'text-brand-muted hover:text-white'
              }`}
            >
              <Bike size={13} className="text-emerald-400" /> Delivery
            </button>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={14} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search POS items..."
              className="w-full bg-[#080C14] border border-white/10 rounded-xl py-1.5 pl-8 pr-4 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary shadow-inner"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white">
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Categories Bar */}
        <div className="software-segmented-track p-1 rounded-xl flex gap-1 overflow-x-auto shrink-0">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === c
                  ? 'software-segmented-pill-active text-white shadow-sm'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Products Grid - Optimized for Touch Screen 1-Tap Ordering */}
        <div className="flex-1 overflow-y-auto pr-1">
          <div className="grid grid-cols-3 xl:grid-cols-4 gap-3.5">
            {filteredProducts.map((p) => {
              const inCartItem = cart.find((item) => item.product.id === p.id);
              const qtyInCart = inCartItem ? inCartItem.qty : 0;
              const hasSizesInCart = p.sizes 
                ? (Object.keys(p.sizes) as string[]).reduce((sum, sz) => {
                    const found = cart.find((i) => i.product.id === `${p.id}-${sz.toLowerCase()}`);
                    return sum + (found ? found.qty : 0);
                  }, 0)
                : 0;
              const totalSelected = qtyInCart + hasSizesInCart;

              return (
                <div
                  key={p.id}
                  onClick={() => {
                    if (p.sizes) {
                      const defaultSize = 'Medium';
                      const szPrice = p.sizes[defaultSize] || p.price;
                      addToCart({
                        ...p,
                        id: `${p.id}-${defaultSize.toLowerCase()}`,
                        name: `${p.name} (${defaultSize})`,
                        price: szPrice,
                      });
                    } else {
                      addToCart(p);
                    }
                  }}
                  className={`software-card rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between group active:scale-95 transition-all select-none touch-manipulation ${
                    totalSelected > 0 ? 'border-emerald-500/60 ring-2 ring-emerald-500/30 bg-[#0E1524]' : ''
                  }`}
                >
                  <div className="h-32 w-full overflow-hidden relative bg-[#090D16]">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                    />
                    {/* Touch Screen Quantity Badge */}
                    {totalSelected > 0 && (
                      <div className="absolute top-2 left-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-[11px] px-2.5 py-0.5 rounded-full shadow-lg border border-white/20 flex items-center gap-1 font-mono animate-pulse">
                        <span>✓</span> {totalSelected} in Order
                      </div>
                    )}
                    {/* Floating Price Pill */}
                    <div className="absolute top-2 right-2 bg-black/85 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/15 text-[11px] font-extrabold text-white font-mono shadow-md">
                      PKR {p.price}
                    </div>
                  </div>

                  <div className="p-3.5 flex flex-col justify-between flex-1">
                    <div>
                      <h4 className="text-white font-bold text-xs truncate mb-1 group-hover:text-brand-primary transition-colors">
                        {p.name}
                      </h4>
                      <p className="text-[10px] text-brand-muted line-clamp-1 mb-2">{p.description}</p>
                    </div>

                    {p.sizes ? (
                      <div className="flex gap-1.5 mt-auto pt-1">
                        {(Object.entries(p.sizes) as [string, number][]).map(([size, szPrice]) => {
                          const sizeId = `${p.id}-${size.toLowerCase()}`;
                          const szInCart = cart.find((i) => i.product.id === sizeId)?.qty || 0;

                          return (
                            <button
                              key={size}
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart({
                                  ...p,
                                  id: sizeId,
                                  name: `${p.name} (${size})`,
                                  price: szPrice,
                                });
                              }}
                              className={`flex-1 py-1.5 px-1 rounded-lg border text-[10px] font-extrabold transition-all cursor-pointer text-center active:scale-90 ${
                                szInCart > 0
                                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-md ring-1 ring-emerald-300'
                                  : 'bg-[#131A29] hover:bg-brand-primary text-white border-white/10'
                              }`}
                              title={`${size}: PKR ${szPrice}`}
                            >
                              <span className="block font-bold">{size[0]} {szInCart > 0 ? `(${szInCart})` : ''}</span>
                              <span className="text-[8px] opacity-80 font-mono">{szPrice}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : totalSelected > 0 ? (
                      <div className="flex items-center gap-2 w-full mt-auto">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateCartQty(p.id, -1);
                          }}
                          className="w-8 h-8 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold text-sm cursor-pointer active:scale-90"
                        >
                          <Minus size={13} />
                        </button>
                        <div className="flex-1 bg-[#101624] py-1.5 rounded-lg text-center font-mono font-bold text-xs text-white border border-white/10">
                          {totalSelected} Added
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(p);
                          }}
                          className="w-8 h-8 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-sm cursor-pointer active:scale-90"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(p);
                        }}
                        className="software-btn-primary text-white w-full py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                      >
                        <Plus size={13} /> Add to Order
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cart & Hardware Terminal Column */}
      <div className="w-[390px] software-surface rounded-2xl flex flex-col h-full overflow-hidden border border-white/[0.08] shadow-2xl shrink-0">
        {/* Terminal Header */}
        <div className="p-3 border-b border-white/[0.08] flex items-center justify-between bg-[#080B12]">
          <div className="flex items-center gap-2.5">
            <img
              src="/burger11-logo.jpg"
              alt="Burger 11 Logo"
              className="w-8 h-8 rounded-xl object-cover border border-brand-primary/40 shadow-md ring-1 ring-white/10 shrink-0"
            />
            <div>
              <h3 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <span>POS Terminal</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]"></span>
              </h3>
              <span className="text-[10px] text-brand-muted font-mono">{cart.length} active line items</span>
            </div>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-[11px] text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1 cursor-pointer font-medium"
            >
              <Trash2 size={12} /> Clear
            </button>
          )}
        </div>

        {/* Customer Info (Software Input Strip) */}
        <div className="p-3 border-b border-white/[0.06] bg-[#0A0E17] space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <User size={13} className="text-brand-muted" />
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer Name"
              className="bg-[#101624] border border-white/10 rounded-lg px-2.5 py-1 flex-1 text-white text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
          <div className="flex items-center gap-2">
            <Phone size={13} className="text-brand-muted" />
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone (0300-1234567)"
              className="bg-[#101624] border border-white/10 rounded-lg px-2.5 py-1 flex-1 text-white text-xs font-mono focus:outline-none focus:border-brand-primary"
            />
          </div>
          {orderType === 'Delivery' && (
            <div className="flex items-center gap-2">
              <MapPin size={13} className="text-brand-muted" />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Delivery Address in Lahore (e.g. Bedian Rd, DHA Phase 5)"
                className="bg-[#101624] border border-white/10 rounded-lg px-2.5 py-1 flex-1 text-white text-xs focus:outline-none focus:border-brand-primary"
              />
            </div>
          )}
        </div>

        {/* Cart Items Scroll Ledger */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-brand-muted">
              <ShoppingBag size={40} className="opacity-20 mb-2" />
              <p className="text-xs font-bold text-white">Ticket is Empty</p>
              <p className="text-[10px] text-brand-muted mt-0.5">Touch catalog items on the left to add them to this ticket.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-[#0B0F19] border border-white/[0.06] rounded-xl p-3 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white text-xs truncate">{item.product.name}</div>
                  <div className="text-[10px] text-brand-muted mt-0.5 font-mono">
                    PKR {item.product.price} × {item.qty} = <span className="text-white font-bold">PKR {item.product.price * item.qty}</span>
                  </div>
                </div>

                {/* Stepper Buttons */}
                <div className="flex items-center gap-1.5 bg-[#141C2B] border border-white/10 rounded-lg p-0.5">
                  <button
                    onClick={() => updateCartQty(item.product.id, -1)}
                    className="w-5 h-5 flex items-center justify-center rounded text-brand-muted hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <Minus size={11} />
                  </button>
                  <span className="text-xs font-bold text-white w-4 text-center font-mono">{item.qty}</span>
                  <button
                    onClick={() => updateCartQty(item.product.id, 1)}
                    className="w-5 h-5 flex items-center justify-center rounded text-brand-muted hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <Plus size={11} />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-brand-muted hover:text-rose-400 p-1 transition-colors cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Calculation Ledger & Payment Pad */}
        <div className="p-3.5 border-t border-white/[0.08] bg-[#080B12] space-y-3">
          {/* Line Item Totals */}
          <div className="space-y-1 text-xs text-brand-muted font-mono">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="text-white font-bold">PKR {subtotal}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>SRB Sales Tax (16%):</span>
              <span className="text-white font-bold">PKR {tax}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-white pt-1.5 border-t border-white/10">
              <span className="text-xs font-sans uppercase">Total Amount:</span>
              <span className="text-brand-primary text-base font-black">PKR {total}</span>
            </div>
          </div>

          {/* Payment Method Selector (Flutter Segmented Style) */}
          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => setPaymentMethod('Cash')}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                paymentMethod === 'Cash'
                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400 shadow-sm'
                  : 'bg-[#101624] border-white/10 text-brand-muted hover:text-white'
              }`}
            >
              <Banknote size={12} /> Cash
            </button>
            <button
              onClick={() => setPaymentMethod('Card')}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                paymentMethod === 'Card'
                  ? 'bg-blue-600/20 border-blue-500 text-blue-400 shadow-sm'
                  : 'bg-[#101624] border-white/10 text-brand-muted hover:text-white'
              }`}
            >
              <CreditCard size={12} /> Card
            </button>
            <button
              onClick={() => setPaymentMethod('JazzCash')}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                paymentMethod === 'JazzCash'
                  ? 'bg-red-600/20 border-red-500 text-red-400 shadow-sm'
                  : 'bg-[#101624] border-white/10 text-brand-muted hover:text-white'
              }`}
            >
              <Smartphone size={12} /> JazzCash
            </button>
            <button
              onClick={() => setPaymentMethod('Easypaisa')}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                paymentMethod === 'Easypaisa'
                  ? 'bg-teal-600/20 border-teal-500 text-teal-400 shadow-sm'
                  : 'bg-[#101624] border-white/10 text-brand-muted hover:text-white'
              }`}
            >
              <Smartphone size={12} /> Easypaisa
            </button>
            <button
              onClick={() => setPaymentMethod('Raast')}
              className={`col-span-2 py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                paymentMethod === 'Raast'
                  ? 'bg-purple-600/20 border-purple-500 text-purple-400 shadow-sm'
                  : 'bg-[#101624] border-white/10 text-brand-muted hover:text-white'
              }`}
            >
              <CreditCard size={12} /> Raast Instant
            </button>
          </div>

          {/* Quick Cash Tendered Chips & Change Calculator */}
          {paymentMethod === 'Cash' && total > 0 && (
            <div className="bg-[#0B0F19] p-2.5 rounded-xl border border-white/10 space-y-2">
              <div className="flex gap-1.5 justify-between">
                {[500, 1000, 2000, 5000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleQuickCash(amt)}
                    className="flex-1 bg-[#141C2B] hover:bg-[#1C263A] border border-white/10 text-[10px] font-bold font-mono py-1 rounded text-white transition-colors cursor-pointer"
                  >
                    {amt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleQuickCash(total)}
                  className="flex-1 bg-brand-primary/20 border border-brand-primary/40 text-[10px] font-bold font-mono py-1 rounded text-brand-primary transition-colors cursor-pointer"
                >
                  Exact
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 border-t border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-muted text-[11px]">Tendered:</span>
                  <input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(e.target.value)}
                    placeholder="0"
                    className="w-20 bg-[#141C2B] border border-white/10 rounded px-2 py-0.5 text-right font-mono font-bold text-white focus:outline-none focus:border-brand-primary text-xs"
                  />
                </div>
                {tenderedNum >= total && (
                  <div className="font-mono text-xs font-bold text-emerald-400">
                    Change: PKR {changeDue}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Checkout & Bill Print Button */}
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0 || isSubmitting}
            className={`w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-all ${
              cart.length > 0 && !isSubmitting
                ? 'software-btn-primary text-white shadow-xl shadow-red-500/25'
                : 'bg-[#141A28] text-gray-500 cursor-not-allowed border border-white/5'
            }`}
          >
            <Printer size={15} />
            {isSubmitting ? 'DISPATCHING TO KITCHEN...' : 'CHARGE & PRINT RECEIPT'}
          </button>
        </div>
      </div>
    </div>
  );
}
