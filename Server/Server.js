const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Razorpay = require("razorpay");
const Order = require("./models/Order");

require("dotenv").config();

const app = express();

// ✅ MIDDLEWARE
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// =====================================
// 🔥 SIMPLE OTP SYSTEM (NO SMS)
// =====================================

let otpStore = {};

// 📱 SEND OTP
app.post("/send-otp", (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.json({ success: false, message: "Phone required ❌" });
  }

  const otp = 1234; // 🔥 FIXED OTP (demo ke liye)
  // const otp = Math.floor(1000 + Math.random() * 9000);

  otpStore[phone] = otp;

  console.log("OTP is:", otp); // 👈 Terminal me dikhega

  res.json({
    success: true,
    message: "OTP Sent ✅ (check console)",
  });
});

// ✅ VERIFY OTP
app.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (otpStore[phone] == otp) {
    return res.json({
      success: true,
      message: "Login success ✅",
    });
  } else {
    return res.json({
      success: false,
      message: "Wrong OTP ❌",
    });
  }
});


// ✅ MongoDB Connect
mongoose.connect("mongodb+srv://Mohan:mohan123@cluster0.mafpoqx.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

// =====================================
// ✅ PRODUCT APIs
// =====================================

// ADD PRODUCT
app.post("/add-product", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.send("Product Saved ✅");
  } catch (err) {
    res.send(err);
  }
});

// GET PRODUCTS
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).send(err);
  }
});

// UPDATE PRODUCT
app.put("/update-product/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.send(err);
  }
});

// DELETE PRODUCT
app.delete("/delete-product/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Product Deleted ❌");
  } catch (err) {
    res.send(err);
  }
});

// SAMPLE PRODUCTS
app.get("/add-products", async (req, res) => {
  await Product.insertMany([
    {
      name: "Nike Shoes 👟",
      price: 2000,
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400",
    },
    {
      name: "Headphones 🎧",
      price: 1500,
      image:
        "https://images.unsplash.com/photo-1518444028785-8b7c1f3b6b3b?w=400",
    },
    {
      name: "Smart Watch ⌚",
      price: 3000,
      image:
        "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400",
    },
  ]);

  res.send("Products Added ✅");
});

// =====================================
// ✅ AUTH (REGISTER / LOGIN)
// =====================================

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { phone, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      phone,
      password: hashed,
    });

    await user.save();

    res.send("User Registered ✅");
  } catch (err) {
    res.send(err);
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { phone, password } = req.body;

    const user = await User.findOne({ phone });

    if (!user) return res.send("User not found ❌");

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.send("Wrong password ❌");

    const token = jwt.sign(
      { id: user._id },
      "secret123",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login Success ✅",
      token,
    });
  } catch (err) {
    res.send(err);
  }
});

// =====================================
// 💳 RAZORPAY
// =====================================

const razorpay = new Razorpay({
  key_id: "YOUR_KEY_ID",
  key_secret: "YOUR_SECRET",
});

// CREATE ORDER
app.post("/create-order", async (req, res) => {
  const options = {
    amount: 50000,
    currency: "INR",
    receipt: "order_rcptid_11",
  };

  const order = await razorpay.orders.create(options);
  res.json(order);
});

// SAVE ORDER
app.post("/save-order", async (req, res) => {
  try {
    const { products, amount, paymentId } = req.body;

    const newOrder = new Order({
      products,
      amount,
      paymentId,
    });

    await newOrder.save();

    res.json({ success: true, message: "Order Saved ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================================
// ✅ TEST ROUTE
// =====================================

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// =====================================
// 🚀 SERVER START
// =====================================

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});