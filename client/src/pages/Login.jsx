import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  // 📱 Send OTP
  const sendOtp = async () => {
    const res = await fetch("http://localhost:5000/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone }),
    });

    const data = await res.json();
    alert(data.message);

    setStep(2); // next step
  };

  // ✅ Verify OTP
  const verifyOtp = async () => {
    const res = await fetch("http://localhost:5000/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone, otp }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Login Success ✅");
      navigate("/home");
    } else {
      alert("Wrong OTP ❌");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-500 to-pink-500">
      
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl w-80 shadow-2xl text-white">

        <h2 className="text-2xl font-bold mb-6 text-center">
          RADHA 🔐
        </h2>

        {step === 1 ? (
          <>
            <input
              type="text"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 mb-4 rounded-lg bg-white/20 outline-none"
            />

            <button
              onClick={sendOtp}
              className="w-full bg-green-500 hover:bg-green-600 p-3 rounded-lg"
            >
              Send OTP 📱
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full p-3 mb-4 rounded-lg bg-white/20 outline-none"
            />

            <button
              onClick={verifyOtp}
              className="w-full bg-green-500 hover:bg-green-600 p-3 rounded-lg"
            >
              Verify OTP ✅
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;