import { Printer, X, Check } from 'lucide-react';
import type { Order } from '../types/restaurant';
import { useRestaurant } from '../context/RestaurantContext';

interface ReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export default function ReceiptModal({ order, onClose }: ReceiptModalProps) {
  const { ownerProfile } = useRestaurant();
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.16);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#141824] border border-brand-border rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border bg-[#1A1F2C]">
          <div className="flex items-center gap-2">
            <Printer size={18} className="text-brand-primary" />
            <h3 className="font-bold text-white text-base">Receipt Preview (80mm Thermal)</h3>
          </div>
          <button
            onClick={onClose}
            className="text-brand-muted hover:text-white transition-colors p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Thermal Receipt Paper */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          <div
            id="printable-receipt"
            className="bg-white text-black p-6 rounded-lg font-mono text-xs shadow-inner leading-relaxed"
          >
            {/* Store Info */}
            <div className="text-center border-b border-dashed border-gray-400 pb-3 mb-3">
              <img
                src="/burger11-logo.jpg"
                alt="Burger 11 Logo"
                className="w-16 h-16 rounded-full mx-auto mb-1.5 object-cover border border-gray-400 shadow-sm"
              />
              <h1 className="text-base font-black tracking-wider">BURGER 11</h1>
              <p className="text-[11px] text-gray-700 font-bold">Pizza & Fast Food</p>
              <p className="text-[10px] text-gray-600">{ownerProfile.branchAddress}</p>
              <p className="text-[10px] text-gray-600">Phone: {ownerProfile.phone} | WhatsApp: {ownerProfile.phone}</p>
              <p className="text-[10px] text-gray-600">Proprietor: {ownerProfile.name} ({ownerProfile.urduName}) | PRA NTN: 8934521-7</p>
            </div>

            {/* Order Meta */}
            <div className="border-b border-dashed border-gray-400 pb-2 mb-2 text-[11px]">
              <div className="flex justify-between">
                <span>ORDER #: <strong>{order.id}</strong></span>
                <span>TYPE: <strong>{order.type.toUpperCase()}</strong></span>
              </div>
              <div className="flex justify-between text-gray-600 mt-0.5">
                <span>Date: {new Date().toLocaleDateString()}</span>
                <span>Time: {order.time}</span>
              </div>
              <div className="flex justify-between text-gray-600 mt-0.5">
                <span>Customer: {order.customerName}</span>
                <span>Ph: {order.phone}</span>
              </div>
              {order.type === 'Delivery' && (
                <div className="text-gray-600 text-[10px] mt-0.5">
                  Addr: {order.address}
                </div>
              )}
            </div>

            {/* Items Table */}
            <div className="border-b border-dashed border-gray-400 pb-2 mb-2">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-300 font-bold">
                    <th className="pb-1">Item</th>
                    <th className="pb-1 text-center">Qty</th>
                    <th className="pb-1 text-right">Price</th>
                    <th className="pb-1 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {order.items.map((item, idx) => (
                    <tr key={idx} className="py-1">
                      <td className="py-1 pr-1 font-medium">{item.name}</td>
                      <td className="py-1 text-center">{item.qty}</td>
                      <td className="py-1 text-right">PKR {item.price}</td>
                      <td className="py-1 text-right font-bold">PKR {item.price * item.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="space-y-1 text-[11px] mb-3 border-b border-dashed border-gray-400 pb-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>PKR {subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Sindh Sales Tax (16%):</span>
                <span>PKR {tax}</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-1 border-t border-gray-300">
                <span>TOTAL AMOUNT:</span>
                <span>PKR {order.total}</span>
              </div>
            </div>

            {/* Payment Details */}
            <div className="text-[10px] space-y-0.5 text-gray-700 border-b border-dashed border-gray-400 pb-2 mb-3">
              <div className="flex justify-between">
                <span>Payment Mode:</span>
                <span className="font-bold">{order.paymentMethod.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Status:</span>
                <span className="font-bold text-green-700">{order.paymentStatus.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span>Order Status:</span>
                <span className="font-bold">{order.status.toUpperCase()}</span>
              </div>
            </div>

            {/* Footer barcode & text */}
            <div className="text-center text-[10px] text-gray-600">
              <p className="font-semibold text-gray-800">Fresh • Fast • Flavorful</p>
              <p className="text-[9px] mt-1 font-mono tracking-widest">||| | ||||| ||| |||| || |||</p>
              <p className="text-[8px] text-gray-500 mt-1">Software: FastFood OS • ELEVEN BURGER</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-4 bg-[#1A1F2C] border-t border-brand-border flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm text-brand-muted hover:text-white transition-colors"
          >
            Close
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="bg-brand-primary text-white px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
            >
              <Printer size={16} /> Print Receipt (ESC/POS)
            </button>
            <button
              onClick={onClose}
              className="bg-[#2A3143] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 hover:bg-[#343d54] transition-colors"
            >
              <Check size={16} /> Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
