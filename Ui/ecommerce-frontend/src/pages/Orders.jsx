import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const response = await api.get("/orders");
      setOrders(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredOrders = orders.filter((order) =>
    order.id.toString().includes(search),
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />

      <div className="p-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <h1 className="text-5xl font-bold text-cyan-400">My Orders</h1>

          <input
            type="text"
            placeholder="Search by Order ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-800 px-6 py-4 rounded-2xl outline-none"
          />
        </div>

        <div className="space-y-8">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-slate-800 p-8 rounded-3xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-cyan-400">
                    Order #{order.id}
                  </h2>

                  <p className="text-slate-400 mt-2">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="bg-yellow-500 text-black px-4 py-2 rounded-xl font-bold">
                    {order.status}
                  </span>

                  <span className="text-3xl font-bold">
                    {order.totalPrice} EGP
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {order.orderItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-700 p-5 rounded-2xl flex justify-between items-center"
                  >
                    <div>
                      <h3 className="text-2xl font-bold">
                        {item.product.name}
                      </h3>

                      <p className="text-slate-400 mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="text-cyan-400 text-2xl font-bold">
                      {item.price} EGP
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredOrders.length === 0 && (
            <div className="bg-slate-800 p-16 rounded-3xl text-center">
              <h2 className="text-4xl font-bold mb-4">No orders found 📦</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;
