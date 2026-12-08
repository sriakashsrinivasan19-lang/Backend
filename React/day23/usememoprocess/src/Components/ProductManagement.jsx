
import React, { useState, useEffect, useMemo } from "react";

const ProductManagement = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("none");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch products from API
 

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=15"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };
 useEffect(() => {
    fetchProducts();

  }, []);

  // Get categories
  const categories = useMemo(() => {
    return ["All", ...new Set(products.map((product) => product.category))];
  }, [products]);

  // Search, filter and sorting
  const filteredProducts = useMemo(() => {

    let result = [...products];

    // Search by title
    if (search !== "") {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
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

    return result;

  }, [products, search, category, sort]);

  // Total product count
  const totalProducts = useMemo(() => {
    return filteredProducts.length;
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
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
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

      <h2 className="font-semibold mb-4">
        Total Products: {totalProducts}
      </h2>

      {loading ? (
        <p>Loading products...</p>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white text-black p-4 rounded shadow"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-contain"
              />

              <h3 className="font-bold mt-2">
                {product.title}
              </h3>

              <p>Category: {product.category}</p>

              <p className="font-semibold">
                Price: ${product.price}
              </p>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <p>No products found.</p>
          )}

        </div>

      )}

    </div>
  );
};

export default ProductManagement;
