import { Link } from "react-router";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li>
                {/* <a href="#">Apple Watch</a> */}
                <Link to={"/product/ade4a83c-ddb4-471d-916e-17aa5a341b4c"}>
                  Apple Watch
                </Link>
              </li>
              <li>
                <Link to={"/product/b5c561b5-7922-409b-930f-97d01f828be1"}>
                  IPhone
                </Link>
              </li>
              <li>
                <Link to={"/product/c351a327-a1c7-45b5-ad2b-e89b88c03f07"}>
                  IPad
                </Link>
              </li>
              <li>
                <Link to={"/accessories"}>Accessories</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li>
                <a href="#">Manage Your ID</a>
              </li>
              <li>
                <a href="#">Account</a>
              </li>
              <li>
                <a href="#">Order History</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>APPLE Store</h4>
            <ul>
              <li>
                <a href="#">Find a Store</a>
              </li>
              <li>
                <a href="#">Financing</a>
              </li>
              <li>
                <a href="#">Trade In</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>About APPLE</h4>
            <ul>
              <li>
                <a href="#">Newsroom</a>
              </li>
              <li>
                <a href="#">Leadership</a>
              </li>
              <li>
                <a href="#">Investors</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-copyright">
          <p>&copy; 2025 APPLE Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
