import { useState, useMemo } from 'react';
import { products } from './data/products';
import { useCart } from './hooks/useCart';
import ProductCard from './components/ProductCard';
import CategoryTabs from './components/CategoryTabs';
import CartPanel from './components/CartPanel';
import CheckoutForm from './components/CheckoutForm';
import SuccessScreen from './components/SuccessScreen';
import { OrderForm } from './types';

// Telegram WebApp type
declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void;
        close: () => void;
        expand: () => void;
        sendData: (data: string) => void;
        MainButton: {
          text: string;
          show: () => void;
          hide: () => void;
          onClick: (cb: () => void) => void;
          offClick: (cb: () => void) => void;
        };
        themeParams: {
          bg_color?: string;
          text_color?: string;
          hint_color?: string;
          button_color?: string;
          button_text_color?: string;
        };
        initDataUnsafe?: {
          user?: {
            first_name?: string;
            last_name?: string;
            username?: string;
          };
        };
      };
    };
  }
}

type Screen = 'catalog' | 'cart' | 'checkout' | 'success';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [screen, setScreen] = useState<Screen>('catalog');
  const [searchQuery, setSearchQuery] = useState('');

  const cart = useCart();

  // Initialize Telegram WebApp
  useState(() => {
    try {
      window.Telegram?.WebApp.ready();
      window.Telegram?.WebApp.expand();
    } catch {
      // Not in Telegram context
    }
  });

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
    }
    return filtered;
  }, [activeCategory, searchQuery]);

  const handleCheckout = () => {
    setScreen('checkout');
  };

  const handleSubmitOrder = (form: OrderForm) => {
    // Build order text message
    const orderLines = cart.items.map(item =>
      `${item.product.emoji} ${item.product.name} — ${item.quantity} ${item.product.unit} (${Math.round(item.product.price * item.quantity)} ₽)`
    );

    const orderText = [
      '🛒 НОВЫЙ ЗАКАЗ',
      '',
      '📋 Товары:',
      ...orderLines,
      '',
      `💰 Итого: ${Math.round(cart.totalPrice)} ₽`,
      '',
      `👤 Имя: ${form.name}`,
      `📱 Телефон: ${form.phone}`,
      `📍 Адрес: ${form.address}`,
      form.comment ? `💬 Комментарий: ${form.comment}` : '',
    ].filter(Boolean).join('\n');

    // Send data to Telegram bot
    try {
      window.Telegram?.WebApp.sendData(orderText);
    } catch {
      // Fallback: show alert if not in Telegram
      console.log('Order data:', orderText);
      alert('Заказ сформирован!\n\n' + orderText);
    }

    setScreen('success');
  };

  const handleNewOrder = () => {
    cart.clearCart();
    setScreen('catalog');
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 shadow-sm">
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-xl font-bold text-gray-800">🍎 Фрукты & Овощи</h1>
              <p className="text-xs text-gray-400">Свежие продукты с доставкой</p>
            </div>
            {cart.totalItems > 0 && (
              <button
                onClick={() => setScreen('cart')}
                className="relative bg-green-500 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1.5 active:scale-95 transition-transform shadow-md shadow-green-200"
              >
                🛒 {Math.round(cart.totalPrice)} ₽
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-bold">
                  {cart.totalItems}
                </span>
              </button>
            )}
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Поиск продуктов..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-green-300 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>

          {/* Categories */}
          <CategoryTabs active={activeCategory} onChange={setActiveCategory} />
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-4">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <span className="text-4xl block mb-3">🔍</span>
            <p className="text-lg">Ничего не найдено</p>
            <p className="text-sm">Попробуйте другой запрос</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={cart.getQuantity(product.id)}
                onAdd={cart.addToCart}
                onRemove={cart.removeFromCart}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cart.totalItems > 0 && screen === 'catalog' && (
        <div className="fixed bottom-4 left-4 right-4 z-20">
          <button
            onClick={() => setScreen('cart')}
            className="w-full py-4 rounded-2xl bg-green-500 text-white font-bold text-base flex items-center justify-center gap-3 active:scale-[0.98] transition-transform shadow-2xl shadow-green-300/50"
          >
            <span>🛒 Корзина</span>
            <span className="bg-white/20 px-3 py-0.5 rounded-lg">
              {cart.totalItems} {cart.totalItems === 1 ? 'товар' : cart.totalItems < 5 ? 'товара' : 'товаров'}
            </span>
            <span>•</span>
            <span>{Math.round(cart.totalPrice)} ₽</span>
          </button>
        </div>
      )}

      {/* Cart Panel */}
      {screen === 'cart' && (
        <CartPanel
          items={cart.items}
          totalPrice={cart.totalPrice}
          onAdd={cart.addToCart}
          onRemove={cart.removeFromCart}
          onDelete={cart.deleteFromCart}
          onCheckout={handleCheckout}
          onClose={() => setScreen('catalog')}
        />
      )}

      {/* Checkout Form */}
      {screen === 'checkout' && (
        <CheckoutForm
          items={cart.items}
          totalPrice={cart.totalPrice}
          onSubmit={handleSubmitOrder}
          onBack={() => setScreen('cart')}
        />
      )}

      {/* Success Screen */}
      {screen === 'success' && (
        <SuccessScreen onClose={handleNewOrder} />
      )}
    </div>
  );
}
