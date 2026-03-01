import { useCart } from '../context/CartContext';
import { useRef } from 'react';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();
  const inputRef = useRef();

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1) {
      updateQuantity(item.id, value);
    }
  };

  return (
    <div className="flex items-center border-b py-4">
      <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
      <div className="flex-1 ml-4">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-gray-600">${item.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="number"
          min="1"
          value={item.quantity}
          onChange={handleQuantityChange}
          className="w-16 border rounded p-1"
        />
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-600 hover:text-red-800"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;