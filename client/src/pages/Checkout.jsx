import { useNavigate } from "react-router-dom";

function Checkout({ cart, setCart }) {
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // 🔥 PAYMENT FUNCTION
  const handlePayment = async () => {
    try {
      const res = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: total,
        }),
      });

      const data = await res.json();

      const options = {
        key: "YOUR_KEY_ID", // ⚠️ अपनी key डालना
        amount: data.amount,
        currency: "INR",
        name: "RADHA STORE",
        description: "Order Payment",
        order_id: data.id,

        handler: async function (response) {
          // 👉 save order
          await fetch("http://localhost:5000/save-order", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              products: cart,
              amount: total,
              paymentId: response.razorpay_payment_id,
            }),
          });

          // 👉 cart empty
          setCart([]);

          alert("Payment Successful 🎉");

          // 👉 redirect
          navigate("/success");
        },

        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log(err);
      alert("Payment Failed ❌");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Checkout 💳</h1>

      <h2>Total: ₹{total}</h2>

      {/* 🔥 BUTTON CHANGE */}
      <button
        className="bg-green-500 text-white px-4 py-2 mt-4 rounded"
        onClick={handlePayment}
      >
        Pay Now 💳
      </button>
    </div>
  );
}

export default Checkout;