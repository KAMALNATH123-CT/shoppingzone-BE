const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const Product = mongoose.model("Product", new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  image: String,
}));

const Order = mongoose.model("Order", new mongoose.Schema({
  customerName: String,
  phone: String,
  address: String,
  city: String,
  pincode: String,
  items: Array,
  total: Number,
  status: { type: String, default: "Order Placed" },
  createdAt: { type: Date, default: Date.now },
}));

app.get("/products", async (req, res) => res.json(await Product.find()));
app.post("/products", async (req, res) => res.json(await new Product(req.body).save()));
app.put("/products/:id", async (req, res) => res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.get("/orders", async (req, res) => res.json(await Order.find().sort({ createdAt: -1 })));
app.post("/orders", async (req, res) => res.json(await new Order(req.body).save()));
app.put("/orders/:id", async (req, res) => res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })));

app.listen(process.env.PORT || 5000, () => console.log("Server running on port 5000"));








// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// const productSchema = new mongoose.Schema({
//   name: String,
//   category: String,
//   price: Number,
//   image: String,
// });

// const Product = mongoose.model("Product", productSchema);

// app.get("/products", async (req, res) => {
//   const products = await Product.find();
//   res.json(products);
// });

// app.post("/products", async (req, res) => {
//   const product = new Product(req.body);
//   await product.save();
//   res.json(product);
// });

// app.put("/products/:id", async (req, res) => {
//   const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updated);
// });

// app.delete("/products/:id", async (req, res) => {
//   await Product.findByIdAndDelete(req.params.id);
//   res.json({ message: "Deleted" });
// });
// app.listen(process.env.PORT || 5000, () => console.log("Server running on port 5000"));