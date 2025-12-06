import axios from "axios";
import formatMoney from "../../utils/formatMoney";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Add this import

function PaymentSummary({ cart }) {
  const [prices, setPrices] = useState({});
  const navigate = useNavigate(); // Add this line

  useEffect(() => {
    const paymentPrices = async () => {
      const res = await axios.get(
        `https://backend-ecommerce-brown-gamma.vercel.app/api/cart-items/payment`
      );
      setPrices(res.data);
    };
    paymentPrices();
  }, [cart]); // Run this effect when the cart changes

  return (
    <aside className="acc-ck-summary">
      <h2>Payment Summary</h2>
      <div className="acc-ck-summary-row">
        <span className="acc-ck-summary-label">Subtotal:</span>
        <span className="acc-ck-summary-value">
          {formatMoney(prices.subtotal)}
        </span>
      </div>
      <div className="acc-ck-summary-row">
        <span className="acc-ck-summary-label">Shipping:</span>
        <span className="acc-ck-summary-value">
          {formatMoney(prices.shippingPriceCents)}
        </span>
      </div>
      <div className="acc-ck-summary-row">
        <span className="acc-ck-summary-label">Total before Tax:</span>
        <span className="acc-ck-summary-value">
          {formatMoney(prices.totalBeforeTaxCents)}
        </span>
      </div>
      <div className="acc-ck-summary-row">
        <span className="acc-ck-summary-label">Tax(10%):</span>
        <span className="acc-ck-summary-value">
          {formatMoney(prices.taxCents)}
        </span>
      </div>
      <div className="acc-ck-summary-row acc-ck-summary-row--total">
        <span className="acc-ck-summary-label">Total:</span>
        <span className="acc-ck-summary-value">
          {formatMoney(prices.totalCents)}
        </span>
      </div>
      <button
        className="acc-ck-button"
        onClick={() => navigate("/delivery-status", { state: { cart } })}
      >
        Buy Now
      </button>
    </aside>
  );
}

export default PaymentSummary;
