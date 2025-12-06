import { Routes, Route, useLocation } from "react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import Accessories from "./pages/Accessories";
import Store from "./pages/Store";
import Checkout from "./pages/Checkout";
import { useState, useEffect, useLayoutEffect } from "react";
import axios from "axios";
import Header from "./components/Header/Header";
import Support from "./pages/Support";
import DeliveryStatus from "./pages/DeliveryStatus";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const location = useLocation();

  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  const loadProducts = async () => {
    const res = await axios.get(
      `https://backend-ecommerce-brown-gamma.vercel.app/api/products`
    );
    setProducts(Array.isArray(res.data) ? res.data : []);
  };
  const loadCart = async () => {
    const res = await axios.get(
      `https://backend-ecommerce-brown-gamma.vercel.app/api/cart-items?expand=product`
    );
    setCart(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      {!["/checkout", "/support", "/delivery-status"].includes(
        location.pathname
      ) && <Header cart={cart} />}
      <Routes>
        <Route index element={<HomePage products={products} />} />
        <Route
          path="/product/:id"
          element={
            <ProductPage
              products={products}
              loadCart={loadCart}
              // setCart={setCart}
            />
          }
        />
        <Route
          path="/accessories"
          element={<Accessories products={products} />}
        />
        <Route path="/store" element={<Store products={products} />} />
        <Route
          path="/checkout"
          element={<Checkout cart={cart} loadCart={loadCart} />}
        />
        <Route path="/support" element={<Support />} />
        <Route path="/delivery-status" element={<DeliveryStatus />} />
      </Routes>
    </>
  );
}

export default App;
