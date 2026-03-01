import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center p-10">
        <p className="text-xl">Your cart is empty.</p>
        <Link to="/" className="text-blue-600 underline">Continue Shopping</Link>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="space-y-4">
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="mt-6 text-right">
        <p className="text-xl font-semibold">Total: ${total}</p>
        <Link to="/checkout" className="inline-block mt-2 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;