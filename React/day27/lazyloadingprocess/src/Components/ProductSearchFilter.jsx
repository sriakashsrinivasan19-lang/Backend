


import { useState, useEffect, useMemo } from "react";

const ProductSearchFilter = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchProducts = async () => {

      try {
        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        const data = await response.json();

        setProducts(data);

      } catch (error) {
        console.log("Error fetching products:", error);

      } finally {
        setLoading(false);
      }

    };

    fetchProducts();

  }, []);

  const filteredProducts = useMemo(() => {

    return products.filter((product) => {

      const searchMatch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" || product.category === category;

      return searchMatch && categoryMatch;

    });

  }, [products, search, category]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-5">
        Product Search and Filter
      </h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 rounded w-full mb-5"
      >
        <option value="All">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewellery</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
      </select>

      {loading ? (
        <p>Loading products...</p>
      ) : filteredProducts.length === 0 ? (
        <p>No products found</p>
      ) : (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="bg-white p-4 rounded shadow"
            >

              <img
                src={product.image}
                alt={product.title}
                className="h-32 mx-auto object-contain"
              />

              <h2 className="font-bold mt-3">
                {product.title}
              </h2>

              <p>{product.category}</p>

              <p className="text-blue-600 font-bold">
                ${product.price}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default ProductSearchFilter
