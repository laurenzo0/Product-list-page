import React, { useState } from "react";
import styles from "./ProductList.module.css";
import data from "../../../data";
import Product from "../product/index.jsx";

const ProductList = () => {
    const [products, setProducts] = useState(data);
    return(
        <div className= {styles.productListContainer}>
            <h2 className= {styles.heading}>Desserts</h2>
            <div className={styles.productsContainer}>
                {products.map((product, index) => (
                    <Product key={index} product={product} />
                ))}
            </div>
        </div>
    )
}

export default ProductList; 