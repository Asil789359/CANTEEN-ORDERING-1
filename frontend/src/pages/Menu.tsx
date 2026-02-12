import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

const Menu: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await fetch('http://localhost:8000/menu');
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  const addToCart = (itemId: string) => {
    setCart(prev => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId] -= 1;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getTotalItems = () => Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Mahendra College Canteen Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map(item => (
          <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
            <p className="text-gray-600 mb-4">₹{item.price}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  disabled={!cart[item.id]}
                >
                  -
                </button>
                <span className="mx-2">{cart[item.id] || 0}</span>
                <button
                  onClick={() => addToCart(item.id)}
                  className="bg-green-500 text-white px-2 py-1 rounded"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-500">
                {item.available ? 'Available' : 'Out of stock'}
              </span>
            </div>
          </div>
        ))}
      </div>
      {getTotalItems() > 0 && (
        <div className="fixed bottom-4 right-4">
          <button
            onClick={() => navigate('/cart')}
            className="bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg"
          >
            View Cart ({getTotalItems()})
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
