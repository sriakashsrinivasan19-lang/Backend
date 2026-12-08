
import React, { useState, useEffect } from "react";

const CategoryProducts = () => {

    const [categoryProducts, setCategoryProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

   

        const fetchCategoryProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=30"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setCategoryProducts(data.products);

            }
            catch (error) {

                console.log(error);
                setErrorMessage(error.message);

            }
            finally {

                setIsLoading(false);

            }

        };
     useEffect(() => {
        
        fetchCategoryProducts();

    }, []);

    const allCategories = categoryProducts.map(
        (item) => item.category
    );

    const uniqueCategories = [...new Set(allCategories)];

    const filteredCategoryProducts = categoryProducts.filter(
        (item) =>
            selectedCategory === "" ||
            item.category === selectedCategory
    );

    return (
        <div>

            <h2>Category Products</h2>

            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
            >

                <option value="">All Categories</option>

                {uniqueCategories.map((category, index) => (

                    <option key={index} value={category}>
                        {category}
                    </option>

                ))}

            </select>

            {isLoading ? (

                <h3>Loading Products...</h3>

            ) : errorMessage ? (

                <h3>{errorMessage}</h3>

            ) : filteredCategoryProducts.length === 0 ? (

                <h3>No Products Found</h3>

            ) : (

                filteredCategoryProducts.map((item) => (

                    <div key={item.id}>

                        <h3>{item.title}</h3>

                        <p>Category: {item.category}</p>

                        <p>Price: ${item.price}</p>

                    </div>

                ))

            )}

        </div>
    );

};

export default CategoryProducts;