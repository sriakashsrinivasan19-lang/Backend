import React, { useState, useEffect } from "react";

const SortProducts = () => {

    const [priceProducts, setPriceProducts] = useState([]);
    const [sortOrder, setSortOrder] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    

        const loadProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=20"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setPriceProducts(data.products);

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
        
        loadProducts();

    }, []);

    const sortedProducts = [...priceProducts].sort((a, b) => {

        if (sortOrder === "low") {
            return a.price - b.price;
        }

        if (sortOrder === "high") {
            return b.price - a.price;
        }

        return 0;

    });

    return (
        <div>

            <h2>Sort Products</h2>

            <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
            >

                <option value="">Default</option>

                <option value="low">Low to High</option>

                <option value="high">High to Low</option>

            </select>

            {isLoading ? (

                <h3>Loading Products...</h3>

            ) : errorMessage ? (

                <h3>{errorMessage}</h3>

            ) : (

                sortedProducts.map((item) => (

                    <div key={item.id}>

                        <h3>{item.title}</h3>

                        <p>Price: ${item.price}</p>

                    </div>

                ))

            )}

        </div>
    );

};

export default SortProducts;