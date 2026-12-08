
import React, { useState, useEffect } from "react";

const SearchProducts = () => {

    const [productData, setProductData] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

   

        const getProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=30"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setProductData(data.products);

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

        getProducts();

    }, []);

    const filteredProducts = productData.filter((item) =>
        item.title.toLowerCase().includes(searchText.toLowerCase())
    );

     

    return (
        <div>

            <h2>Search Products</h2>

            <input
                type="text"
                placeholder="Search Product..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
            />

            {isLoading ? (

                <h3>Loading Products...</h3>

            ) : errorMessage ? (

                <h3>{errorMessage}</h3>

            ) : filteredProducts.length === 0 ? (

                <h3>No Products Found</h3>

            ) : (

                filteredProducts.map((item) => (

                    <div key={item.id}>

                        <h3>{item.title}</h3>

                        <p>Price: ${item.price}</p>

                    </div>

                ))

            )}

        </div>
    );

};

export default SearchProducts;
