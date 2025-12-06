import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

function Test() {
  const [test, setTest] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const res = await axios.get(
        `https://backend-ecommerce-brown-gamma.vercel.app/api/products`
      );
      setTest(res.data);
    };
    getProducts();
  }, []);

  console.log(test);

  return (
    <>
      <h1>hello</h1>
    </>
  );
}

export default Test;
