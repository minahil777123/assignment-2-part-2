// Product Inventory Object
const inventory = {
  Laptop: 15,
  Mouse: 42,
  Keyboard: 28,
  Monitor: 9,
  Headphones: 33,
};

// 1. List all product names
console.log("Product Names:");
console.log(Object.keys(inventory));


// 2. Calculate total stock
const totalStock = Object.values(inventory).reduce(
  (sum, stock) => sum + stock,
  0
);

console.log("Total Stock:", totalStock);


// 3. Print each product with stock
console.log("Inventory:");

Object.entries(inventory).forEach(([product, stock]) => {
  console.log(`${product}: ${stock} units in stock`);
});


// 4. Add a new product
inventory.Speaker = 20;

console.log("Updated Inventory:");

Object.entries(inventory).forEach(([product, stock]) => {
  console.log(`${product}: ${stock} units in stock`);
});