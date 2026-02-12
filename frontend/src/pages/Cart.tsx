import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface MenuItem {
  id: string;
  name: string;
  price: number;
}

interface CartItem {
  menu_item_id: string;
  quantity: number;
  menu_item: MenuItem;
}

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // In a real app, fetch cart from localStorage or API
    const cart = JSON.parse(localStorage.getItem('cart') || '{}');
    const items: CartItem[] = [];
    let totalPrice = 0;

    // Mock menu items for now
    const menuItems: { [key: string]: MenuItem } = {
      '1': { id: '1', name: 'Juice', price: 10 },
      '2': { id: '2', name: 'Samosa', price: 12 },
      // Add more as needed
    };

    Object.entries(cart).forEach(([id, qty]) => {
      if (menuItems[id]) {
        items.push({
          menu_item_id: id,
          quantity: qty as number,
          menu_item: menuItems[id]
        });
        totalPrice += menuItems[id].price * (qty as number);
      }
    });

    setCartItems(items);
    setTotal(totalPrice);
  }, []);

  const proceedToCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item.menu_item_id} className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
                <div>
                  <h3 className="text-lg font-semibold">{item.menu_item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: ₹{item.menu_item.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">₹{item.menu_item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-white p-4 rounded-lg shadow">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Total: ₹{total}</h2>
              <button
                onClick={proceedToCheckout}
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
