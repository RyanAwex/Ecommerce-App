import ProductBox from "../components/Home/ProductBox";
import Footer from "../components/Home/Footer";
import Header from "../components/Header/Header";
import Release from "../components/Home/Release";
import Why from "../components/Home/Why";
import "./styles/HomeStyle.css";
import Navigations from "../components/Header/Navigations";

function HomePage({ products }) {
  return (
    <>
      {/* <Header /> */}
      {/* <Navigations /> */}
      <main>
        <Release />
        <ProductBox products={products} />
        <Why />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
