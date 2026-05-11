// // import { useEffect, useMemo, useState } from "react";
// // import Navbar from "../components/Navbar";
// // import api from "../services/api";

// // function Products() {
// //   const [products, setProducts] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   useEffect(() => {
// //     getProducts();
// //   }, []);

// //   const getProducts = async () => {
// //     setLoading(true);
// //     try {
// //       const response = await api.get("/products");
// //       setProducts(response.data || []);
// //     } catch (error) {
// //       console.log(error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const addToCart = async (productId) => {
// //     try {
// //       await api.post("/cart", {
// //         productId,
// //         quantity: 1,
// //       });

// //       alert("Added To Cart");
// //     } catch (error) {
// //       alert("Error Adding To Cart");
// //     }
// //   };

// //   // 🔥 تحسين الفلترة (بدل ما تتعمل كل render)
// //   const filteredProducts = useMemo(() => {
// //     return products.filter((product) =>
// //       product?.name?.toLowerCase().includes(search.toLowerCase()),
// //     );
// //   }, [products, search]);

// //   return (
// //     <div className="min-h-screen bg-slate-900 text-white">
// //       <Navbar />

// //       <div className="p-10">
// //         <h1 className="text-5xl font-bold text-cyan-400 mb-10">Products</h1>

// //         {/* Search */}
// //         <input
// //           type="text"
// //           placeholder="Search products..."
// //           value={search}
// //           onChange={(e) => setSearch(e.target.value)}
// //           className="w-full md:w-1/2 p-3 mb-8 rounded-xl bg-slate-800 border border-cyan-500 text-white outline-none focus:ring-2 focus:ring-cyan-400"
// //         />

// //         {/* Loading */}
// //         {loading && <p className="text-cyan-400 mb-5">Loading products...</p>}

// //         {/* Empty state */}
// //         {!loading && filteredProducts.length === 0 && (
// //           <p className="text-gray-400">No products found</p>
// //         )}

// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //           {filteredProducts.map((product) => (
// //             <div
// //               key={product.id}
// //               className="bg-slate-800 rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300"
// //             >
// //               <img
// //                 src={`https://localhost:7236/Images/${product.imageUrl}`}
// //                 alt={product.name}
// //                 className="w-full h-64 object-cover"
// //               />

// //               <div className="p-6">
// //                 <h2 className="text-2xl font-bold mb-3">{product.name}</h2>

// //                 <p className="text-slate-300 mb-4">{product.description}</p>

// //                 <p className="text-cyan-400 text-2xl font-bold mb-4">
// //                   EGP {product.price}
// //                 </p>

// //                 {product.stock > 0 && (
// //                   <p className="mb-4">Stock: {product.stock}</p>
// //                 )}

// //                 {product.stock > 0 ? (
// //                   <button
// //                     onClick={() => addToCart(product.id)}
// //                     className="w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl font-bold"
// //                   >
// //                     Add To Cart
// //                   </button>
// //                 ) : (
// //                   <button
// //                     disabled
// //                     className="w-full bg-red-500 py-3 rounded-xl font-bold cursor-not-allowed"
// //                   >
// //                     Stock is empty
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Products;

// import Navbar from "../components/Navbar";
// import { useEffect, useState } from "react";
// import api from "../services/api";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);

//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("");

//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");

//   useEffect(() => {
//     getProducts();
//   }, []);

//   useEffect(() => {
//     filterProducts();
//   }, [search, sort, minPrice, maxPrice, products]);

//   const getProducts = async () => {
//     try {
//       const response = await api.get("/products");

//       setProducts(response.data);
//       setFilteredProducts(response.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const filterProducts = () => {
//     let data = [...products];

//     // Search
//     if (search) {
//       data = data.filter((p) =>
//         p.name.toLowerCase().includes(search.toLowerCase()),
//       );
//     }

//     // Min Price
//     if (minPrice) {
//       data = data.filter((p) => p.price >= Number(minPrice));
//     }

//     // Max Price
//     if (maxPrice) {
//       data = data.filter((p) => p.price <= Number(maxPrice));
//     }

//     // Sort
//     if (sort === "low-high") {
//       data.sort((a, b) => a.price - b.price);
//     }

//     if (sort === "high-low") {
//       data.sort((a, b) => b.price - a.price);
//     }

//     setFilteredProducts(data);
//   };

//   const addToCart = async (productId) => {
//     try {
//       await api.post("/cart", {
//         productId,
//         quantity: 1,
//       });

//       alert("Added To Cart");
//     } catch (error) {
//       console.log(error);

//       alert("Login First");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-900 text-white">
//       <Navbar />

//       <div className="p-10">
//         <h1 className="text-5xl font-bold text-cyan-400 mb-10">Products</h1>

//         {/* Filters */}
//         <div className="bg-slate-800 p-6 rounded-3xl mb-10 grid grid-cols-1 md:grid-cols-4 gap-4">
//           <input
//             type="text"
//             placeholder="Search..."
//             className="p-4 rounded-xl bg-slate-700 outline-none"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <input
//             type="number"
//             placeholder="Min Price"
//             className="p-4 rounded-xl bg-slate-700 outline-none"
//             value={minPrice}
//             onChange={(e) => setMinPrice(e.target.value)}
//           />

//           <input
//             type="number"
//             placeholder="Max Price"
//             className="p-4 rounded-xl bg-slate-700 outline-none"
//             value={maxPrice}
//             onChange={(e) => setMaxPrice(e.target.value)}
//           />

//           <select
//             className="p-4 rounded-xl bg-slate-700 outline-none"
//             value={sort}
//             onChange={(e) => setSort(e.target.value)}
//           >
//             <option value="">Sort</option>

//             <option value="low-high">Price Low → High</option>

//             <option value="high-low">Price High → Low</option>
//           </select>
//         </div>

//         {/* Products */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {filteredProducts.map((product) => (
//             <div
//               key={product.id}
//               className="bg-slate-800 rounded-3xl overflow-hidden shadow-2xl"
//             >
//               <img
//                 src={`https://localhost:7236/Images/${product.imageUrl}`}
//                 alt={product.name}
//                 className="w-full h-64 object-cover"
//               />

//               <div className="p-6">
//                 <h2 className="text-3xl font-bold mb-2">{product.name}</h2>

//                 <p className="text-slate-300 mb-4">{product.description}</p>

//                 <p className="text-cyan-400 text-2xl font-bold mb-4">
//                   {product.price} EGP
//                 </p>

//                 <button
//                   onClick={() => addToCart(product.id)}
//                   className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-2xl font-bold transition-all duration-300"
//                 >
//                   Add To Cart
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* No Products */}
//         {filteredProducts.length === 0 && (
//           <div className="text-center mt-20">
//             <h2 className="text-4xl font-bold text-red-400">
//               No Products Found
//             </h2>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Products;

import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    getProducts();
  }, [page, search]);

  const getProducts = async () => {
    try {
      const response = await api.get(
        `/products?search=${search}&page=${page}&pageSize=8`,
      );

      setProducts(response.data.products);

      setTotalPages(
        Math.ceil(response.data.totalProducts / response.data.pageSize),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async (productId) => {
    try {
      await api.post("/cart", {
        productId,
        quantity: 1,
      });

      alert("Added To Cart");
    } catch (error) {
      console.log(error);

      alert(error.response?.data || "Error Adding To Cart");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />

      <div className="p-10">
        <h1 className="text-5xl font-bold text-cyan-400 mb-10">Products</h1>

        {/* SEARCH */}
        <div className="mb-10">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 p-4 rounded-2xl bg-slate-800 outline-none"
          />
        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-slate-800 rounded-3xl overflow-hidden shadow-lg"
            >
              <img
                src={`https://localhost:7045/Images/${product.imageUrl}`}
                alt={product.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{product.name}</h2>

                <p className="text-slate-300 mb-4">{product.description}</p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-cyan-400 text-2xl font-bold">
                    ${product.price}
                  </span>

                  <span>Stock: {product.stock}</span>
                </div>

                <button
                  onClick={() => addToCart(product.id)}
                  disabled={product.stock <= 0}
                  className={`w-full py-3 rounded-2xl font-bold ${
                    product.stock <= 0
                      ? "bg-red-500"
                      : "bg-cyan-500 hover:bg-cyan-600"
                  }`}
                >
                  {product.stock <= 0 ? "Out Of Stock" : "Add To Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center gap-4 mt-10">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="bg-slate-700 px-6 py-3 rounded-xl"
          >
            Prev
          </button>

          <span className="text-2xl">
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="bg-slate-700 px-6 py-3 rounded-xl"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Products;
