import { Link } from "react-router";
import "./CheckoutStyle.css";

function CheckoutHeader() {
  return (
    <header className="checkout-header">
      <Link to="/" className="checkout-header-logo">
        APPLE.
      </Link>
    </header>
  );
}

export default CheckoutHeader;
