import { useState } from "react";

function ProductCard({ product, addToCart, wishlist, setWishlist }) {
  const [liked, setLiked] = useState(false);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    setLiked(!liked);

    if (!liked) {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-4 w-64 text-white relative hover:scale-105 transition duration-300">
      
      {/* ❤️ Wishlist */}
      <span
        onClick={toggleWishlist}
        className="absolute top-2 right-2 cursor-pointer text-xl"
      >
        {liked ? "❤️" : "🤍"}
      </span>

      {/* IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        className="rounded-xl h-40 w-full object-cover"
      />

      {/* NAME */}
      <h2 className="text-lg font-semibold mt-2">
        {product.name}
      </h2>

      {/* PRICE */}
      <p className="text-green-300 font-bold">
        ₹{product.price}
      </p>

      {/* BUTTON */}
      <button
        onClick={() => addToCart(product)}
        className="mt-3 w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition"
      >
        Add to Cart 🛒
      </button>
    </div>
  );
}

export default ProductCard;