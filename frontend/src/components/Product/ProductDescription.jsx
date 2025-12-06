import axios from "axios";
import { useState, useRef, useEffect } from "react";
// import "./ProductDescription.css";

function ProductDescription({ product, loadCart }) {
  const [selectedVariation, setSelectedVariation] = useState(
    product.variations ? product.variations[0] : null
  );
  const [showPopup, setShowPopup] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleVariationClick = (variation) => {
    setSelectedVariation(variation);
  };

  const calculateTotalPrice = () => {
    const basePrice = product.priceCents;
    const variationPrice = selectedVariation ? selectedVariation.price : 0;
    return (basePrice + variationPrice) / 100;
  };

  const AddProduct = async (productId) => {
    await axios.post(
      `https://backend-ecommerce-brown-gamma.vercel.app/api/cart-items`,
      {
        productId,
        quantity: 1,
        variationId: selectedVariation.id,
      }
    );
    await loadCart();

    setShowPopup(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <section className="product-details">
      <div className="details-wrapper">
        <h1 className="product-title">{product.name}</h1>
        <p className="product-tagline">{product.description}</p>
        <p className="product-description">{product.longDescription}</p>
        <div className="product-variations">
          {product.variations &&
            product.variations.map((variation) => (
              <button
                key={variation.id}
                className={`variation-button ${
                  selectedVariation?.id === variation.id ? "active" : ""
                }`}
                onClick={() => handleVariationClick(variation)}
              >
                {variation.name}
              </button>
            ))}
        </div>
        <div className="product-price">
          <span>
            ${calculateTotalPrice()} or $
            {((calculateTotalPrice() * 100 + 5000) / 1200).toFixed(2)}
            /mo. for 12 mo.*
          </span>
        </div>
        <button
          className="btn add-button"
          onClick={() => AddProduct(product.id)}
        >
          Add to Cart
        </button>
        <button className="btn buy-button">Buy Now</button>
      </div>
      {showPopup && (
        <div className="add-to-cart-popup">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>Added to cart</span>
        </div>
      )}
    </section>
  );
}

export default ProductDescription;
