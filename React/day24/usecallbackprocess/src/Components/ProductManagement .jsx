
import React, { useState, useMemo } from "react";

const ProductManagement = () => {

  const [products] = useState([
    { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
    { id: 3, name: "Shirt", category: "Clothing", price: 1000 },
    { id: 4, name: "Shoes", category: "Fashion", price: 2500 },
    { id: 5, name: "Watch", category: "Fashion", price: 3000 },
    { id: 6, name: "Headphones", category: "Electronics", price: 1500 },
    { id: 7, name: "Jeans", category: "Clothing", price: 1800 },
    { id: 8, name: "Bag", category: "Fashion", price: 1200 },
    { id: 9, name: "Keyboard", category: "Electronics", price: 2000 },
    { id: 10, name: "T-Shirt", category: "Clothing", price: 800 }
  ]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("none");
  const [dark, setDark] = useState(false);

  // useMemo for search, filter and sorting
  const filteredProducts = useMemo(() => {

    console.log("Product calculations running");

    let result = [...products];

    // Search by product name
    if (search !== "") {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (category !== "All") {
      result = result.filter((product) =>
        product.category === category
      );
    }

    // Sort by price
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    console.log("Filtered products:", result);

    return result;

  }, [products, search, category, sort]);

  // Calculate total price
  const totalPrice = useMemo(() => {

    console.log("Total price calculation running");

    return filteredProducts.reduce(
      (total, product) => total + product.price, 0
    );

  }, [filteredProducts]);

  return (
    <div className={`${dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen p-6`}>

      <h1 className="text-2xl font-bold mb-5">
        Product Management
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-5"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="flex flex-wrap gap-3 mb-5">

        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded text-black"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded text-black"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Fashion">Fashion</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="p-2 border rounded text-black"
        >
          <option value="none">Default Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

      </div>

      <div className="mb-5 space-y-2">
        <h2 className="font-semibold">
          Total Products: {filteredProducts.length}
        </h2>

        <h2 className="font-semibold">
          Total Price: ₹{totalPrice.toLocaleString("en-IN")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white text-black p-4 rounded shadow"
          >
            <h3 className="font-bold">{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ₹{product.price}</p>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}

      </div>

    </div>
  );
};

export default ProductManagement;
