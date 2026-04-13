import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ cartCount, setSearch }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 flex items-center justify-between text-white">
      
      {/* LEFT */}
      <h1 className="text-2xl font-bold">
        welcome to RADHA 🛒
      </h1>

      {/* CENTER SEARCH */}
      <div className="w-1/3 bg-white/20 px-3 py-2 rounded-lg flex items-center">
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none w-full text-white"
        />
        🔍
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        
        {/* CART */}
        <div className="relative">
          <span
            onClick={() => navigate("/cart")}
            className="bg-white text-black p-2 rounded-full cursor-pointer"
          >
            🛒
          </span>

          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
            {cartCount}
          </span>
        </div>

        {/* PROFILE */}
        <div className="relative">
          <span
            onClick={() => setOpen(!open)}
            className="bg-white text-black p-2 rounded-full cursor-pointer"
          >
            👤
          </span>

          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded-lg shadow-lg">
              <p className="p-2 hover:bg-gray-100 cursor-pointer">👤 Username</p>
              <p className="p-2 hover:bg-gray-100 cursor-pointer">❓ Help</p>
              <p
                onClick={() => navigate("/")}
                className="p-2 hover:bg-red-100 text-red-500 cursor-pointer"
              >
                🚪 Logout
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Navbar;