
import React, { useState, useEffect } from "react";

const PriceProducts = () => {

    const [priceList, setPriceList] = useState([]);
    const [showAboveHundred, setShowAboveHundred] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    

        const getPriceProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=20"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setPriceList(data.products);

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
        getPriceProducts();

    }, []);

    const displayedProducts = showAboveHundred
        ? priceList.filter((item) => item.price > 100)
        : priceList;

    const totalPrice = displayedProducts.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <div>

            <h2>Price Products</h2>

            <button onClick={() => setShowAboveHundred(true)}>
                Above $100
            </button>

            <button onClick={() => setShowAboveHundred(false)}>
                Show All
            </button>

            {isLoading ? (

                <h3>Loading Products...</h3>

            ) : errorMessage ? (

                <h3>{errorMessage}</h3>

            ) : (

                <>

                    <h3>Total Price: ${totalPrice.toFixed(2)}</h3>

                    {displayedProducts.length === 0 ? (

                        <h3>No Products Found</h3>

                    ) : (

                        displayedProducts.map((item) => (

                            <div key={item.id}>

                                <h3>{item.title}</h3>

                                <p>Price: ${item.price}</p>

                            </div>

                        ))

                    )}

                </>

            )}

        </div>
    );

};

export default PriceProducts;