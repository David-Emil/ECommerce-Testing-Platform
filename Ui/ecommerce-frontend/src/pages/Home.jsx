import Navbar from "../components/Navbar";

function Home() {
  return (
    <div>
      <Navbar />

      <div className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          Modern E-Commerce Store
        </h1>

        <p className="text-slate-300 text-xl max-w-2xl mb-8">
          Professional software testing project using .NET API and React
          frontend.
        </p>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-2xl text-xl font-bold transition-all duration-300 shadow-lg shadow-cyan-500/30">
          Explore Products
        </button>
      </div>
    </div>
  );
}

export default Home;
