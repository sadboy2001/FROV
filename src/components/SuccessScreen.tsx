interface SuccessScreenProps {
  onClose: () => void;
}

export default function SuccessScreen({ onClose }: SuccessScreenProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6">
      <div className="animate-bounce-in text-center">
        <div className="text-7xl mb-6">✅</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Заказ отправлен!</h2>
        <p className="text-gray-500 mb-2 max-w-xs mx-auto">
          Ваш заказ успешно отправлен. Мы свяжемся с вами в ближайшее время для подтверждения.
        </p>
        <p className="text-gray-400 text-sm mb-8">
          Информация о заказе отправлена в чат-бот
        </p>
        <button
          onClick={onClose}
          className="px-8 py-3 rounded-xl bg-green-500 text-white font-bold active:scale-95 transition-transform hover:bg-green-600 shadow-lg shadow-green-200"
        >
          🛒 Новый заказ
        </button>
      </div>
    </div>
  );
}
