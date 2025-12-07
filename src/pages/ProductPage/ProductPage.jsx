import styles from "./ProductPage.module.css";
import { useParams } from "react-router";
import { useDispatch } from "react-redux";
import { useGetProductByIdQuery } from "../../store/api/productApi";
import { addToCart } from "../../store/cartSlice";
import { useState } from "react";

const ProductPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { data: productData } = useGetProductByIdQuery(id);
  const product = productData && productData[0];
  
  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({ 
        product: product, 
        quantity: quantity 
      }));
      alert(`Added ${quantity} ${product.title} to cart!`);
    }
  };

  return (
    <div className={styles.productContainer}>
      <div className={styles.imageSection}>
        <img src={`http://localhost:3333/${product?.image}`} alt={product?.title} />
      </div>

      <div className={styles.infoSection}>
        <div className={styles.productTitle}>{product?.title}</div>
        
        <div className={styles.priceContainer}>
          {product?.price && product?.discont_price ? (
            <div className={styles.priceRow}>
              <div className={styles.discountedPrice}>${product?.discont_price}</div>
              <div className={styles.originalPrice}>${product?.price}</div>
            </div>
          ) : (
            <div className={styles.regularPrice}>${product?.price}</div>
          )}

          {product?.discont_price && (
            <div className={styles.discountBadge}>
              -{(((product?.price - product?.discont_price) / product?.price) * 100).toFixed(0)}%
            </div>
          )}
        </div>
        
        <div className={styles.actionContainer}>
          <div className={styles.quantitySelector}>
            <div 
              className={styles.quantityButton} 
              onClick={() => quantity > 1 ? setQuantity(quantity - 1) : null}
            >
              -
            </div>
            <div className={styles.quantityValue}>{quantity}</div>
            <div 
              className={styles.quantityButton} 
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </div>
          </div>

          <div 
            className={styles.addToCartButton} 
            onClick={handleAddToCart}
          >
            Add to cart
          </div>
        </div>
        
        <div className={styles.descriptionSection}>
          <div className={styles.descriptionTitle}>Description</div>
          <div className={styles.descriptionText}>{product?.description}</div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;