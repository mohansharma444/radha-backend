import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();
  const removeItem = (index) => {
    
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>Cart is empty 😢</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="flex justify-between mb-3">
            <span>{item.name}</span>
            <span>₹{item.price}</span>
<button
  onClick={() => navigate("/checkout")}
  className="bg-green-500 text-white px-4 py-2 rounded"
>
  Checkout 💳
</button>
            <button onClick={() => removeItem(index)}>❌</button>
          </div>
        ))
      )}

      <h2 className="mt-4 font-bold">Total: ₹{total}</h2>
    </div>
  );
}

export default Cart;