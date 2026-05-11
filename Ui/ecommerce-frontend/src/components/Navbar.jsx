import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("role");

    navigate("/login");

    window.location.reload();
  };

  const linkClass = (path) => {
    return location.pathname === path
      ? "text-cyan-400 font-bold"
      : "text-white";
  };

  return (
    <nav className="bg-slate-950 border-b border-slate-800 px-10 py-5 flex justify-between items-center">
      {/* LOGO */}
      <Link to="/" className="text-3xl font-bold text-cyan-400">
        E-Commerce
      </Link>

      {/* LINKS */}
      <div className="flex items-center gap-8 text-lg">
        <Link to="/" className={linkClass("/")}>
          Home
        </Link>

        {token && (
          <>
            <Link to="/products" className={linkClass("/products")}>
              Products
            </Link>
            <Link to="/cart" className={linkClass("/cart")}>
              Cart
            </Link>

            <Link to="/orders" className={linkClass("/orders")}>
              Orders
            </Link>
          </>
        )}

        {role === "Admin" && (
          <Link to="/admin" className={linkClass("/admin")}>
            Dashboard
          </Link>
        )}

        {!token ? (
          <>
            <Link
              to="/login"
              className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl font-bold"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded-xl font-bold"
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl font-bold"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
