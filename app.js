const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const product = require("./models/product");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

main()
  .then(() => {
    console.log("connected");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/BrightCoffee");
}

app.get("/", (req, res) => {
  res.send("Welcome to Bright Coffee Backend");
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
