import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onRemove: (productId: string) => void;
}

export default function ProductCard({ product, quantity, onAdd, onRemove }: ProductCardProps) {
  const inCart = quantity > 0;

  return (
    <div className={`relative rounded-2xl border-2 transition-all duration-200 ${
      inCart
        ? 'border-green-400 bg-green-50 shadow-md shadow-green-100'
        : 'border-gray-100 bg-white shadow-sm hover:shadow-md'
    }`}>
      <div className="p-3">
        {/* Emoji & Name */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl">{product.emoji}</span>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-800 text-sm leading-tight truncate">{product.name}</h3>
            <p className="text-green-600 font-bold text-sm">{product.price} ₽/{product.unit}</p>
          </div>
        </div>

        {/* Actions */}
        {inCart ? (
          <div className="flex items-center justify-between bg-white rounded-xl px-2 py-1 border border-green-200">
            <button
              onClick={() => onRemove(product.id)}
              className="w-8 h-8 rounded-lg bg-red-50 text-red-500 font-bold text-lg flex items-center justify-center active:scale-90 transition-transform"
            >
              −
            </button>
            <span className="font-bold text-gray-800 text-sm">
              {quantity} {product.unit}
            </span>
            <button
              onClick={() => onAdd(product)}
              className="w-8 h-8 rounded-lg bg-green-50 text-green-600 font-bold text-lg flex items-center justify-center active:scale-90 transition-transform"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAdd(product)}
            className="w-full py-2 rounded-xl bg-green-500 text-white font-semibold text-sm active:scale-95 transition-transform hover:bg-green-600"
          >
            Добавить
          </button>
        )}
      </div>

      {/* Badge */}
      {inCart && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
          ✓
        </div>
      )}
    </div>
  );
}
