import { useParams, useNavigate } from "react-router-dom";

function ProductDetail({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = [
    {
      name: "Nike Shoes 👟",
      price: 2000,
      image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600",
      desc: "Comfortable running shoes with modern style.",
    },
    {
      name: "Headphones 🎧",
      price: 1500,
      image: "https://images.unsplash.com/photo-1518444028785-8b7c1f3b6b3b?w=600",
      desc: "High quality sound with noise cancellation.",
    },
    {
      name: "Smart Watch ⌚",
      price: 3000,
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=600",
      desc: "Track your fitness and stay connected.",
    },
  ];

  const product = products[id];

  const addToCart = () => {
    setCart([...cart, product]);
    alert("Added to cart ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white">
      
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[350px]">
        
        <img
          src={product.image}
          alt={product.name}
          className="rounded-xl mb-4"
        />

        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="mt-2">{product.desc}</p>
        <h2 className="mt-3 text-xl">₹{product.price}</h2>

        <button
          onClick={addToCart}
          className="mt-4 w-full bg-pink-500 py-2 rounded-lg"
        >
          Add to Cart 🛒
        </button>

        <button
          onClick={() => navigate(-1)}
          className="mt-2 w-full bg-gray-300 text-black py-2 rounded-lg"
        >
          Back
        </button>

      </div>
    </div>
  );
}

export default ProductDetail;