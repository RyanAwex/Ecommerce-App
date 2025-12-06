import { Link } from "react-router";
import "./ProductBox.css";

function ProductBox({ products }) {
  const featured = products.filter((product) => product.type === "featured");

  return (
    <section className="featured-products" id="products">
      <div className="container">
        <div className="products-grid">
          {featured.map((product) => {
            return (
              <Link key={product.id} to={`/product/${product.id}`}>
                <div key={product.id} className="product-card ">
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
  );
}

export default ProductBox;
