import { useParams, useNavigate } from "react-router";
import Header from "../components/Header/Header";
import ProductDescription from "../components/Product/ProductDescription";
import ProductImage from "../components/Product/ProductImage";
import "./styles/ProductPage.css";

function ProductPage({ products, loadCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const handleBack = () => {
    // Prefer history back; fall back to home if no history
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (!product) {
    return (
      <>
        {/* <Header /> */}
        <main className="main">
          <h2>Product not found</h2>
        </main>
      </>
    );
  }

  return (
    <>
      {/* <Header /> */}
      <main className="product-page-main">
        <button
          type="button"
          className="product-back-button"
          onClick={handleBack}
          aria-label="Go back"
        >
          ←
        </button>
        <ProductImage product={product} />
        <ProductDescription
          product={product}
          // setCart={setCart}
          loadCart={loadCart}
        />
      </main>
    </>
  );
}

export default ProductPage;
