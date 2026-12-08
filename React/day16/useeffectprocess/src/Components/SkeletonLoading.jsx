 import React, { useState, useEffect } from "react";

const SkeletonLoading = () => {
  
    const [productList, setProductList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

        const fetchProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=10"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setProductList(data.products);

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
    
        fetchProducts();

    }, []);

    return (
        <div>

            <h2>Fetch Products</h2>

            {isLoading ? (

                <h3>Loading Products...</h3>

            ) : errorMessage ? (

                <h3>{errorMessage}</h3>

            ) : productList.length === 0 ? (

                <h3>No Products Found</h3>

            ) : (

                productList.map((product) => (

                    <div key={product.id}>

                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            width="100"
                        />

                        <h3>{product.title}</h3>

                        <p>Price: ${product.price}</p>

                    </div>

                ))

            )}

        </div>
    );
}

export default SkeletonLoading

   