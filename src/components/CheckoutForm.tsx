import { useState } from 'react';
import { OrderForm, CartItem } from '../types';

interface CheckoutFormProps {
  items: CartItem[];
  totalPrice: number;
  onSubmit: (form: OrderForm) => void;
  onBack: () => void;
}

export default function CheckoutForm({ items, totalPrice, onSubmit, onBack }: CheckoutFormProps) {
  const [form, setForm] = useState<OrderForm>({
    name: '',
    phone: '',
    address: '',
    comment: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrderForm, string>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof OrderForm, string>> = {};
    if (!form.name.trim()) newErrors.name = 'Введите имя';
    if (!form.phone.trim()) newErrors.phone = 'Введите телефон';
    if (!form.address.trim()) newErrors.address = 'Введите адрес доставки';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  const updateField = (field: keyof OrderForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-100 shadow-sm">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
        >
          ←
        </button>
        <h2 className="text-lg font-bold text-gray-800">Оформление заказа</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Order summary */}
        <div className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-2">📋 Ваш заказ:</h3>
          <div className="space-y-1.5">
            {items.map(item => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.product.emoji} {item.product.name} × {item.quantity} {item.product.unit}
                </span>
                <span className="font-semibold text-gray-800">
                  {Math.round(item.product.price * item.quantity)} ₽
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
            <span className="font-bold text-gray-700">Итого:</span>
            <span className="font-bold text-xl text-green-600">{Math.round(totalPrice)} ₽</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-4 py-4 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              👤 Ваше имя *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={e => updateField('name', e.target.value)}
              placeholder="Иван"
              className={`w-full px-4 py-3 rounded-xl border-2 text-base bg-white outline-none transition-colors ${
                errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-green-400'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              📱 Телефон *
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={e => updateField('phone', e.target.value)}
              placeholder="+7 (999) 123-45-67"
              className={`w-full px-4 py-3 rounded-xl border-2 text-base bg-white outline-none transition-colors ${
                errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-green-400'
              }`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              📍 Адрес доставки *
            </label>
            <textarea
              value={form.address}
              onChange={e => updateField('address', e.target.value)}
              placeholder="Город, улица, дом, квартира"
              rows={2}
              className={`w-full px-4 py-3 rounded-xl border-2 text-base bg-white outline-none transition-colors resize-none ${
                errors.address ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-green-400'
              }`}
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              💬 Комментарий
            </label>
            <textarea
              value={form.comment}
              onChange={e => updateField('comment', e.target.value)}
              placeholder="Пожелания к заказу..."
              rows={2}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-base bg-white outline-none focus:border-green-400 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-green-500 text-white font-bold text-base active:scale-[0.98] transition-transform hover:bg-green-600 shadow-lg shadow-green-200"
          >
            📤 Отправить заказ
          </button>
        </form>
      </div>
    </div>
  );
}
