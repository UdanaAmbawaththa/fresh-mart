import { useState } from "react";

const items = [
  { id: 1, name: "Rice (1kg)", price: 120.00 },
  { id: 2, name: "Flour (1kg)", price: 110.00 },
  { id: 3, name: "Sugar (1kg)", price: 130.00 },
  { id: 4, name: "Dal (500g)", price: 150.00 }
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (item: { id: number; name: string; price: number }) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const changeQty = (id: number, delta: number) => {
    setCart(prev =>
      prev.map(i =>
        i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i
      ).filter(i => i.qty > 0)
    );
  };

  const handleCheckout = () => {
    alert("Thank you for your order! We will prepare it for pickup.");
    setCart([]);
    setOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-sm font-bold">F</div>
              <span className="text-xl font-semibold">FreshMart</span>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-600/10 text-green-400 rounded-lg hover:bg-green-600/20 transition-colors"
            >
              🛒 Cart ({cart.reduce((sum, i) => sum + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Intro */}
      <section className="pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter mb-4">
              Fresh Groceries, Delivered Daily
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Quality produce at affordable prices in LKR
            </p>
          </div>
        </div>
      </section>

      {/* Items Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(item => (
              <div
                key={item.id}
                className="bg-gray-800 rounded-lg p-5 text-center border border-gray-700 hover:border-green-600 transition-colors"
              >
                <h3 className="text-xl font-medium mb-2">{item.name}</h3>
                <p className="text-2xl font-bold text-green-500">{item.price.toFixed(2)} LKR</p>
                <button
                  onClick={() => addToCart(item)}
                  className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Add to Order
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Pickup Cart Panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setOpen(false)}
        >
          <div
            className="fixed right-0 inset-y-0 w-80 bg-gray-900 max-h-full overflow-y-auto border-l border-gray-700"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-700">
              <h3 className="text-xl font-semibold">Order Pickup List</h3>
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-lg"
              >
                &times;
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <p>Your order list is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between">
                      <span className="text-sm">{item.name}</span>
                      <span className="text-xs text-gray-400">{item.qty} x {item.price.toFixed(2)} LKR</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>{subtotal.toFixed(2)} LKR</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors mt-4"
                  >
                    Proceed to Pickup {subtotal.toFixed(2)} LKR
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-700 py-8 bg-gray-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              Contact: 011-1234567 &nbsp;|&nbsp; info@freshmart.lk &nbsp;|&nbsp; Colombo, Sri Lanka
            </p>
            <div className="flex gap-3 text-sm text-gray-400">
              <a href="tel:0111234567" className="hover:text-white transition-colors">Call</a>
              <a href="mailto:info@freshmart.lk" className="hover:text-white transition-colors">Email</a>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">Created by Udana Ambawaththa</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
