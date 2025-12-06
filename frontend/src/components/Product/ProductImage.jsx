import React, { useState } from "react";

const ProductImage = ({ product }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Prepare images array from product prop
  let productImages = [];

  if (product && product.images && Array.isArray(product.images)) {
    productImages = product.images.map((imgSrc, index) => ({
      src: imgSrc,
      alt: `${product.name} Image ${index + 1}`,
    }));
  } else if (product) {
    productImages = [
      {
        src: product.firstImage,
        alt: `${product.name} Image 1`,
      },
      {
        src: product.secondImage,
        alt: `${product.name} Image 2`,
      },
      {
        src: product.thirdImage,
        alt: `${product.name} Image 3`,
      },
    ].filter((img) => img.src); // filter out undefined images
  }

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? productImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === productImages.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  if (productImages.length === 0) {
    return <div>No images available.</div>;
  }

  return (
    <section className="product-gallery-container">
      <div className="main-image-wrapper">
        <button onClick={goToPrevious} className="slider-button prev-button">
          ❮
        </button>
        <img
          src={productImages[currentIndex].src}
          alt={productImages[currentIndex].alt}
          className="main-image"
        />
        <button onClick={goToNext} className="slider-button next-button">
          ❯
        </button>
      </div>

      <div className="thumbnail-navigation">
        {productImages.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            onClick={() => goToSlide(index)}
            className={`thumbnail ${currentIndex === index ? "active" : ""}`}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductImage;
