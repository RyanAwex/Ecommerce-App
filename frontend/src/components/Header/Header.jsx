import FullHeader from "./FullHeader";
import Navigations from "./Navigations";
import "./Header.css";
import { useState } from "react";

function Header({ cart }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <FullHeader onMenuClick={toggleNav} cart={cart} />
      <Navigations onMenuClick={toggleNav} isOpen={isOpen} />
    </>
  );
}

export default Header;
