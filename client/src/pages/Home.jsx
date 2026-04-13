import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

function Home({ cart, setCart, wishlist, setWishlist, search, setSearch }) {
  const [products, setProducts] = useState([]);

  // 🔥 DB से data fetch
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("Products:", data);
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // 🛒 Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // 🔍 Search filter
  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gradient-to-br from-purple-600 via-blue-500 to-pink-500 min-h-screen text-white">

      {/* 🔝 NAVBAR */}
      <Navbar cartCount={cart.length} setSearch={setSearch} />

      {/* 🎯 HERO SECTION */}
      <div className="flex flex-col md:flex-row items-center justify-between px-10 mt-10">

        {/* LEFT IMAGE */}
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
            alt="hero"
            className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

        {/* RIGHT CARD */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-80">
            <h2 className="text-2xl font-bold mb-3">Special Offer 🎉</h2>
            <p className="mb-4">Get 30% OFF on all products 🔥</p>

            <button className="bg-pink-500 px-4 py-2 rounded-lg hover:bg-pink-600 transition">
              Shop Now 🛒
            </button>
          </div>
        </div>

      </div>

      {/* 🔥 PRODUCTS */}
      <h1 className="text-3xl font-bold text-center mt-10">
        Trending Products 🔥
      </h1>

      <div className="flex flex-wrap justify-center gap-6 mt-8 pb-10">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={index}
            product={product}
            addToCart={addToCart}
            index={index}
            wishlist={wishlist}
            setWishlist={setWishlist}
          />
        ))}
      </div>

    </div>
  );
}

export default Home;