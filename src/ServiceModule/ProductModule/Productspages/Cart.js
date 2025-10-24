import React from "react";
import "./Products.css";

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
      <h2 className="text-2xl font-bold text-red-700 mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500 text-center py-6">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} × {item.qty}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t pt-3 flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span>₹{total}</span>
          </div>
          <button className="mt-5 w-full bg-yellow-400 text-black py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}
