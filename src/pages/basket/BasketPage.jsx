import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  removeFromCart,
  clearCart,
  updateQuantity,
} from "../../store/cartSlice";
import styles from "./basket.module.css";

const BasketPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.items) || [];
  
  const totalPrice = cartItems.reduce((total, item) => {
    return total + (item.discont_price || item.price || 0) * (item.quantity || 0);
  }, 0);

  const totalItems = cartItems.reduce((total, item) => total + (item?.quantity || 0), 0);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleIncrement = (itemId) => {
    const item = cartItems.find((item) => item.id === itemId);
    if (item) {
      dispatch(updateQuantity({ id: itemId, quantity: (item.quantity || 0) + 1 }));
    }
  };

  const handleDecrement = (itemId) => {
    const item = cartItems.find((item) => item.id === itemId);
    if (item && (item.quantity || 0) > 1) {
      dispatch(updateQuantity({ id: itemId, quantity: (item.quantity || 0) - 1 }));
    }
  };

  const handleOrder = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Shopping cart</h1>
        <Link to="/" className={styles.backLink}>
          Back to the store
        </Link>
      </div>

      <div className={styles.basketContent}>
        <div className={styles.cartItemsContainer}>
          {cartItems.length === 0 ? (
            <p className={styles.emptyMessage}>Your cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img
                  src={`http://localhost:3333/${item.image}`}
                  alt={item.title}
                  className={styles.itemImage}
                />
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <h3 className={styles.itemTitle}>{item.title}</h3>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className={styles.removeButton}
                    >
                      X
                    </button>
                  </div>
                  <div className={styles.itemControls}>
                    <div className={styles.quantityControls}>
                      <button 
                        className={styles.quantityButton} 
                        onClick={() => handleDecrement(item.id)}
                      >
                        -
                      </button>
                      <div className={styles.quantityValue}>
                        <span>{item.quantity}</span>
                      </div>
                      <button 
                        className={styles.quantityButton} 
                        onClick={() => handleIncrement(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <span className={styles.itemPrice}>
                      ${item.discont_price || item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.orderSummary}>
          <h2 className={styles.summaryTitle}>Order Details</h2>
          <div className={styles.itemsCount}>
            <p>{totalItems} items</p>
          </div>
          <div className={styles.totalSection}>
            <p className={styles.totalLabel}>Total</p>
            <h1 className={styles.totalAmount}>${totalPrice.toFixed(2)}</h1>
          </div>

          <div className={styles.orderFormContainer}>
            <div className={styles.orderForm}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleOrder();
                }}
              >
                <input type="text" placeholder="Name" required className={styles.formInput} />
                <input type="tel" placeholder="Phone number" required className={styles.formInput} />
                <input type="email" placeholder="Email" required className={styles.formInput} />
                <button 
                  type="submit" 
                  disabled={cartItems.length === 0}
                  className={`${styles.submitButton} ${cartItems.length === 0 ? styles.disabledButton : ''}`}
                >
                  Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalTitle}>Congratulations!</h2>
            <p className={styles.modalText}>
              Your order has been successfully placed on the website. <br /> 
              <br />
              A manager will contact you shortly to confirm your order.
            </p>
            <button onClick={closeModal} className={styles.modalButton}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default BasketPage;