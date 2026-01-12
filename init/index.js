const mongoose = require("mongoose");
const Product = require("../models/product");
const { productData } = require("./data");

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/BrightCoffee");
}
console.log("Connected to MongoDB");

const initDB = async () => {
  await Product.deleteMany({}); // Clear existing products
  await Product.insertMany(productData); // Insert initial data
  console.log("Database initialized with sample data");
};

initDB();
