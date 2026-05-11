import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: null,
  });

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const response = await api.get("/products");

      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({
        ...formData,
        image: e.target.files[0],
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      stock: "",
      image: null,
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("name", formData.name);

      data.append("description", formData.description);

      data.append("price", formData.price);

      data.append("stock", formData.stock);

      if (formData.image) {
        data.append("image", formData.image);
      }

      if (editingId) {
        await api.put(`/products/${editingId}`, data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        alert("Product Updated");
      } else {
        await api.post("/products", data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        alert("Product Added");
      }

      resetForm();

      getProducts();
    } catch (error) {
      console.log(error);

      alert(error.response?.data || "Operation Failed");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete Product?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);

      alert("Deleted");

      getProducts();
    } catch (error) {
      console.log(error);

      alert("Delete Failed");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: null,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />

      <div className="p-10">
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-cyan-400">Admin Dashboard</h1>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-slate-800 p-8 rounded-3xl mb-10"
        >
          <h2 className="text-3xl font-bold mb-6">
            {editingId ? "Edit Product" : "Add Product"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="p-4 rounded-xl bg-slate-700 outline-none"
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              required
              className="p-4 rounded-xl bg-slate-700 outline-none"
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleChange}
              required
              className="p-4 rounded-xl bg-slate-700 outline-none"
            />

            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="p-4 rounded-xl bg-slate-700 outline-none"
            />
          </div>

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full mt-4 p-4 rounded-xl bg-slate-700 outline-none"
          />

          <div className="flex gap-4 mt-6">
            <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-2xl font-bold">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-red-500 px-8 py-4 rounded-2xl font-bold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* PRODUCTS */}
        <div className="bg-slate-800 p-8 rounded-3xl">
          <h2 className="text-3xl font-bold mb-6">Products List</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700 text-left">
                  <th className="pb-4">Image</th>

                  <th className="pb-4">Name</th>

                  <th className="pb-4">Price</th>

                  <th className="pb-4">Stock</th>

                  <th className="pb-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-slate-700">
                    <td className="py-4">
                      <img
                        src={`https://localhost:7045/Images/${product.imageUrl}`}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-xl"
                      />
                    </td>

                    <td>{product.name}</td>

                    <td>${product.price}</td>

                    <td>{product.stock}</td>

                    <td className="flex gap-4 py-4">
                      <button
                        onClick={() => handleEdit(product)}
                        className="bg-yellow-500 px-4 py-2 rounded-xl"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="bg-red-500 px-4 py-2 rounded-xl"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products.length === 0 && (
              <p className="text-center mt-8 text-slate-400">
                No Products Found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
