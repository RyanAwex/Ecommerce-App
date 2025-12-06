import { Link } from "react-router";
import "../components/Checkout/CheckoutStyle.css";
import PaymentSummary from "../components/Checkout/PaymentSummary";
import ProductCard from "../components/Checkout/ProductCard.jsx";

function Checkout({ cart, loadCart }) {
  return (
    <>
      <main className="acc-ck-container">
        <header className="acc-ck-header">
          <Link to={"/"} className="acc-ck-header-title">
            APPLE.
          </Link>
        </header>
        <div className="acc-ck-main-container">
          <div className="acc-ck-products-section">
            <div className="acc-ck-products-grid">
              <ProductCard cart={cart} loadCart={loadCart} />
            </div>
          </div>
          <PaymentSummary cart={cart} loadCart={loadCart} />
        </div>
      </main>
    </>
  );
}

export default Checkout;
