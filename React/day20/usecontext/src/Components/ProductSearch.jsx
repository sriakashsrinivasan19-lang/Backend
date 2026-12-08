

import { useState, useEffect, useRef } from "react";

const ProductSearch = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  const searchRef = useRef(null);

  // Fetch API
  useEffect(() => {

    const getProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=10");
        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }
    };

    getProducts();

  }, []);

  // Focus search
  useEffect(() => {
    searchRef.current.focus();
  }, []);

  // Get categories
  const categories = [
    ...new Set(products.map((product) => product.category))
  ];

  // Search and filter
  let filteredProducts = products.filter((product) => {

    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "" || product.category === category;

    return searchMatch && categoryMatch;
  });

  // Sort price
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Reset
  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
    searchRef.current.focus();
  };

  return (
    <div className="p-5 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-4">
        Product Search
      </h1>

      <input
        ref={searchRef}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product"
        className="border p-2 w-full mb-3"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 w-full mb-3"
      >
        <option value="">All Categories</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border p-2 w-full mb-3"
      >
        <option value="">Default</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <button
        onClick={resetFilters}
        className="bg-red-500 text-white p-2 mb-5"
      >
        Reset
      </button>

      {loading ? (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white p-5 animate-pulse">
              <div className="bg-gray-300 h-32 mb-3"></div>
              <div className="bg-gray-300 h-4 mb-2"></div>
              <div className="bg-gray-300 h-4 w-1/2"></div>
            </div>
          ))}
        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white p-4 shadow">

              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-40 w-full object-contain"
              />

              <h2 className="font-bold">{product.title}</h2>
              <p>{product.category}</p>
              <p className="text-green-600">${product.price}</p>

            </div>
          ))}

        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <p>No products found</p>
      )}

    </div>
  );
};

export default ProductSearch;
