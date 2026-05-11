import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../services/api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    getCart();
  }, []);

  const getCart = async () => {
    try {
      const response = await api.get("/cart");
      setCartItems(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this item?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/cart/${id}`);
      getCart();
    } catch (error) {
      console.log(error);
    }
  };

  const updateQuantity = async (id, quantity) => {
    try {
      await api.put(`/cart/${id}`, quantity, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      getCart();
    } catch (error) {
      alert(error.response?.data || "Error updating quantity");
    }
  };

  const checkout = async () => {
    try {
      await api.post("/orders/checkout");

      alert("Order placed successfully");

      getCart();
    } catch (error) {
      alert(error.response?.data || "Checkout failed");
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );

  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />

      <div className="p-10">
        <h1 className="text-5xl font-bold text-cyan-400 mb-10">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-slate-800 rounded-3xl p-16 text-center">
            <h2 className="text-4xl font-bold mb-4">Your cart is empty 🛒</h2>

            <p className="text-slate-400 text-lg">
              Add some products to start shopping
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-800 p-6 rounded-3xl flex flex-col md:flex-row gap-6 items-center"
                >
                  <img
                    src={`https://localhost:7045/Images/${item.product.imageUrl}`}
                    alt=""
                    className="w-40 h-40 object-cover rounded-2xl"
                  />

                  <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-2">
                      {item.product.name}
                    </h2>

                    <p className="text-slate-400 mb-4">
                      {item.product.description}
                    </p>

                    <p className="text-cyan-400 text-2xl font-bold mb-4">
                      {item.product.price} EGP
                    </p>

                    {item.product.stock <= 0 && (
                      <span className="bg-red-500 px-4 py-2 rounded-xl text-sm font-bold">
                        OUT OF STOCK
                      </span>
                    )}

                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="bg-slate-700 w-10 h-10 rounded-xl text-xl"
                      >
                        -
                      </button>

                      <span className="text-2xl font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="bg-slate-700 w-10 h-10 rounded-xl text-xl"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-2xl font-bold"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl h-fit sticky top-10">
              <h2 className="text-3xl font-bold mb-8">Order Summary</h2>

              <div className="space-y-4 text-lg">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{subtotal} EGP</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping} EGP</span>
                </div>

                <hr className="border-slate-700" />

                <div className="flex justify-between text-2xl font-bold text-cyan-400">
                  <span>Total</span>
                  <span>{total} EGP</span>
                </div>
              </div>

              <button
                onClick={checkout}
                className="w-full mt-8 bg-cyan-500 hover:bg-cyan-600 py-4 rounded-2xl font-bold text-xl"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default Cart;
