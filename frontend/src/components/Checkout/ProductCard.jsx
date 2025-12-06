import axios from "axios";

function ProductCard({ cart, loadCart }) {
  if (!Array.isArray(cart) || cart.length === 0) {
    return null;
  }

  return cart.map((cartItem) => {
    const deleteCartItem = async () => {
      await axios.delete(
        `-https://backend-ecommerce-brown-gamma.vercel.app/api/cart-items/${cartItem.productId}`,
        {
          params: { variationId: cartItem.variationId },
        }
      );
      await loadCart();
    };

    const variationObj = cartItem.product?.variations?.find(
      (variation) => variation.id === cartItem.variationId
    );

    const variationPrice = variationObj?.price ?? 0;
    const variationLabel = variationObj?.name;
    const priceCents = (cartItem.product?.priceCents ?? 0) + variationPrice;
    const itemKey = `${cartItem.productId}-${cartItem.variationId ?? "base"}`;

    return (
      <div key={itemKey} className="acc-ck-card">
        <div className="acc-ck-card-header">
          <img
            src={cartItem.product?.firstImage}
            alt={cartItem.product?.name}
            className="acc-ck-image"
          />
          <div className="acc-ck-info">
            <h3>{cartItem.product?.name}</h3>
            <p>{cartItem.product?.description}</p>
          </div>
        </div>
        <div className="acc-ck-footer">
          <div className="acc-ck-controls">
            <button
              type="button"
              className="acc-ck-delete-btn"
              onClick={deleteCartItem}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
                <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
            <span className="acc-ck-quantity">
              Qty: {cartItem.quantity}
              {variationLabel ? ` · ${variationLabel}` : ""}
            </span>
          </div>
          <span className="acc-ck-price">
            ${((priceCents * cartItem.quantity) / 100).toFixed(2)}
          </span>
        </div>
      </div>
    );
  });
}

export default ProductCard;
