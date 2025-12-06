import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import Accessories from "./pages/Accessories";
import Store from "./pages/Store";
import Checkout from "./pages/Checkout";
import Test from "./pages/test";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    };
    getProducts();

    const getCart = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/cart-items?expand=product"
      );
      setCart(res.data);
    };
    getCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage products={products} />} />
      <Route
        path="/product/:id"
        element={
          <ProductPage products={products} cart={cart} setCart={setCart} />
        }
      />
      <Route
        path="/accessories"
        element={<Accessories products={products} />}
      />
      <Route path="/store" element={<Store products={products} />} />
      <Route path="/checkout" element={<Checkout cart={cart} />} />
      <Route path="/test" element={<Test />} />
    </Routes>
  );
}

export default App;
