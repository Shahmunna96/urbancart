import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState, useRef } from 'react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const buttonRef = useRef();

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    buttonRef.current?.classList.add('bg-green-500');
    setTimeout(() => {
      setAdded(false);
      buttonRef.current?.classList.remove('bg-green-500');
    }, 1000);
  };

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="h-48 mx-auto object-contain" />
        <h2 className="font-semibold mt-2 truncate">{product.title}</h2>
        <p className="text-gray-600">${product.price}</p>
      </Link>
      <button
        ref={buttonRef}
        onClick={handleAddToCart}
        className="mt-2 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        {added ? 'Added!' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;