import React from "react";
import styles from "./cartItem.module.css";


const CartItem = ({ cartItem}) => {
    return (
        <div className={styles.cartItemContainer}>
         <div>
            <p className={styles.itemName}>{cartItem.name}</p>
            <div className={styles.priceContainer}>
                <p className={styles.quantity}>{cartItem.quantity}</p>
                <p className={styles.price}>@ ${cartItem.price.toFixed(2)}</p>
                <p className={styles.totalPrice}>${(cartItem.price * cartItem.quantity).toFixed(2)}
                </p>
            </div>
         </div>

         
        </div>
    )
}


export default CartItem;