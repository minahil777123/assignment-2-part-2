// Filter Object
const filters = {
  category: "electronics",
  maxPrice: "500",
  brand: "Samsung",
};

// Build Query String
const params = new URLSearchParams(filters);

// Full URL
const url =` https://shop.com/products?${params.toString()}`;

console.log("Full URL:");
console.log(url);

// Parse Query String
const parsedParams = new URLSearchParams(params);

console.log("\nFilters:");

for (const [key, value] of parsedParams.entries()) {
  console.log(`${key}: ${value}`);
}

// Check if maxPrice exists
if (parsedParams.has("maxPrice")) {
  console.log(
   ` Price filter is active: PKR ${parsedParams.get("maxPrice")}`
  );
}