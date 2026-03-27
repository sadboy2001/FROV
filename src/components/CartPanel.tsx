import { CartItem } from '../types';

interface CartPanelProps {
  items: CartItem[];
  totalPrice: number;
  onAdd: (product: CartItem['product']) => void;
  onRemove: (productId: string) => void;
  onDelete: (productId: string) => void;
  onCheckout: () => void;
  onClose: () => void;
}

export default function CartPanel({ items, totalPrice, onAdd, onRemove, onDelete, onCheckout, onClose }: CartPanelProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative mt-auto bg-white rounded-t-3xl max-h-[85vh] flex flex-col animate-slide-up shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">🛒 Корзина</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <span className="text-4xl block mb-3">🛒</span>
              <p className="text-lg">Корзина пуста</p>
              <p className="text-sm">Добавьте товары из каталога</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <span className="text-2xl">{item.product.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{item.product.name}</p>
                  <p className="text-xs text-gray-500">{item.product.price} ₽/{item.product.unit}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onRemove(item.product.id)}
                    className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-red-400 font-bold text-sm flex items-center justify-center active:scale-90"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-bold text-sm text-gray-700">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onAdd(item.product)}
                    className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-green-500 font-bold text-sm flex items-center justify-center active:scale-90"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => onDelete(item.product.id)}
                  className="w-7 h-7 rounded-lg text-red-400 flex items-center justify-center hover:bg-red-50 transition-colors"
                >
                  🗑️
                </button>
                <p className="font-bold text-green-600 text-sm w-16 text-right">
                  {Math.round(item.product.price * item.quantity)} ₽
                </p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-gray-100 bg-white rounded-b-3xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-500 font-medium">Итого:</span>
              <span className="text-2xl font-bold text-gray-800">{Math.round(totalPrice)} ₽</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3.5 rounded-xl bg-green-500 text-white font-bold text-base active:scale-[0.98] transition-transform hover:bg-green-600 shadow-lg shadow-green-200"
            >
              Оформить заказ →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
