import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, clearCart, removeItem } from "../features/cart/cartSlice";
import { ShoppingCart, Trash2, Plus, X } from "lucide-react";

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          <ShoppingCart className="text-indigo-600" /> Shopping Cart
        </h2>
        <button
          onClick={() => dispatch(clearCart())}
          className="flex items-center gap-1 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
        >
          <Trash2 size={18} /> Clear Cart
        </button>
      </div>

      {/* Summary */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-600">
          Total Items:{" "}
          <span className="font-semibold text-gray-800">
            {cart.totalQuantity}
          </span>
        </p>
        <p className="text-gray-600">
          Total Price:{" "}
          <span className="font-semibold text-indigo-600">
            ${cart.totalPrice.toFixed(2)}
          </span>
        </p>
      </div>

      {/* Test Add Button */}
      <button
        onClick={() =>
          dispatch(
            addItem({ id: 1, title: "Product 1", price: 50, quantity: 1 })
          )
        }
        className="flex items-center gap-2 mb-6 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
      >
        <Plus size={18} /> Add Product
      </button>

      {/* Cart Items */}
      {cart.items.length > 0 ? (
        <ul className="space-y-4">
          {cart.items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-100"
            >
              <div>
                <h3 className="text-lg font-medium text-gray-800">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">
                  ${item.price} × {item.quantity} ={" "}
                  <span className="font-semibold text-indigo-600">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </p>
              </div>
              <button
                onClick={() => dispatch(removeItem(item.id))}
                className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
              >
                <X size={16} /> Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 text-center mt-6">Your cart is empty 🛒</p>
      )}
    </div>
  );
}

export default Cart;
