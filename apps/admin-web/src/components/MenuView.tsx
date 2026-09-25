import { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  X
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import type { Product } from '../types/restaurant';

export default function MenuView() {
  const { products, toggleStock, addNewProduct } = useRestaurant();
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Deals / Combos');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');

  const categories = ['All', 'Deals / Combos', 'Pizza Flavours', 'Special Pizzas', 'Fast Food Items', 'Fries'];

  const filtered = products.filter((p) => {
    const matchCat = selectedCat === 'All' || p.category.toLowerCase() === selectedCat.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;
    await addNewProduct({
      name,
      category,
      price: Number(price),
      image: image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
      description,
    });
    setName('');
    setPrice('');
    setImage('');
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-full min-w-0 mx-auto">
      {/* Header */}
      <div className="software-surface p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white shadow-lg">
            <Package size={20} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              Menu & Product Catalog Engine
              <span className="bg-brand-primary text-white text-[11px] px-2.5 py-0.5 rounded-full font-mono font-bold">
                {products.length} Items
              </span>
            </h2>
            <p className="text-[11px] text-brand-muted mt-0.5">Manage pricing in PKR, toggle active stock switches, and manage recipe categories</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="software-btn-primary text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <Plus size={15} /> Add Menu Item
        </button>
      </div>

      {/* Segmented Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="software-segmented-track p-1 rounded-xl flex gap-1 overflow-x-auto w-full md:w-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCat(c)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCat === c
                  ? 'software-segmented-pill-active text-white shadow-sm'
                  : 'text-brand-muted hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={14} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search items..."
            className="w-full bg-[#080C14] border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-brand-muted focus:outline-none focus:border-brand-primary shadow-inner"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5">
        {filtered.map((product: Product) => (
          <div
            key={product.id}
            className="software-card rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer"
          >
            <div className="h-36 relative overflow-hidden bg-[#090D16]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStock(product.id);
                  }}
                  className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono border backdrop-blur-md cursor-pointer transition-colors ${
                    product.stock
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border-rose-500/40 hover:bg-rose-500/30'
                  }`}
                >
                  {product.stock ? 'IN STOCK' : 'OUT OF STOCK'}
                </button>
              </div>

              <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded-md border border-white/10 text-[9px] font-bold text-white font-mono">
                PKR {product.price}
              </div>
            </div>

            <div className="p-3.5 flex flex-col justify-between flex-1">
              <div>
                <span className="text-[9px] text-brand-primary font-bold uppercase tracking-wider font-mono">
                  {product.category}
                </span>
                <h4 className="text-white font-bold text-xs mt-0.5">{product.name}</h4>
                <p className="text-[10px] text-brand-muted mt-1 line-clamp-2">{product.description}</p>
              </div>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/[0.06]">
                <span className="text-white font-mono font-black text-xs">PKR {product.price}</span>
                <button
                  onClick={() => toggleStock(product.id)}
                  className="text-[11px] text-brand-muted hover:text-white font-medium cursor-pointer"
                >
                  Toggle Availability
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <form
            onSubmit={handleCreate}
            className="software-surface border border-white/15 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/[0.08] bg-[#0A0D15]">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Plus size={16} className="text-brand-primary" /> Register New Catalog Item
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-brand-muted hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              <div>
                <label className="text-brand-muted block mb-1 text-[11px]">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Smoky BBQ Beef Double"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-brand-muted block mb-1 text-[11px]">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-primary"
                  >
                    <option value="Deals / Combos">Deals / Combos</option>
                    <option value="Pizza Flavours">Pizza Flavours</option>
                    <option value="Special Pizzas">Special Pizzas</option>
                    <option value="Fast Food Items">Fast Food Items</option>
                    <option value="Fries">Fries</option>
                  </select>
                </div>
                <div>
                  <label className="text-brand-muted block mb-1 text-[11px]">Price (PKR)</label>
                  <input
                    type="number"
                    required
                    placeholder="450"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px]">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="text-brand-muted block mb-1 text-[11px]">Description</label>
                <textarea
                  rows={3}
                  placeholder="Juicy beef patty, fresh lettuce..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#080C14] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-brand-primary resize-none"
                />
              </div>
            </div>

            <div className="p-3.5 bg-[#080B12] border-t border-white/[0.08] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-3.5 py-2 text-brand-muted hover:text-white cursor-pointer text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="software-btn-primary text-white px-5 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Save Item
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
