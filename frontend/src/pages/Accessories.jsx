import { Link } from "react-router";
import Header from "../components/Header/Header";
import "../components/Home/ProductBox.css";
import "./styles/AllProducts.css";

function Accessories({ products }) {
  const accessories = products.filter(
    (product) => product.type === "accessory"
  );

  return (
    <>
      {/* <Header /> */}
      <main className="main-accessories">
        <section className="featured-products" id="products">
          <div className="container">
            <div className="products-grid">
              {accessories.map((product) => {
                return (
                  <Link key={product.id} to={`/product/${product.id}`}>
                    <div key={product.id} className="product-card">
                      <div>
                        <img src={product.firstImage} alt={product.name} />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                      </div>
                      <p>
                        <span className="shop-link">Shop Now &rarr;</span>
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Accessories;
