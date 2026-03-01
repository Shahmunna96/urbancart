import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  // Safely calculate item count: default to 0 if cart is not an array
  const itemCount = Array.isArray(cart) 
    ? cart.reduce((acc, item) => acc + item.quantity, 0) 
    : 0;

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">UrbanCart</Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/cart" className="relative hover:text-gray-300">
            <FaShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1">
                {itemCount}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              <span>Hello, {user.name}</span>
              <button onClick={logout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
            </div>
          ) : (
            <button
              onClick={() => login('test@example.com', 'password')}
              className="bg-blue-600 px-3 py-1 rounded"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;