import { Link, useLocation } from "react-router-dom";
import "./styles/DeliveryStatus.css";

const FAKE_EXISTING_PRODUCTS = [
  {
    name: "Imac",
    image: "/images/imac-1.jpg",
    daysLeft: 2,
    totalDays: 7,
    status: "Arriving soon",
  },
  {
    name: "Ipad",
    image: "/images/ipad-1.jpg",
    daysLeft: 1,
    totalDays: 7,
    status: "Out for delivery",
  },
];

function getDeliveryInfo(daysLeft, totalDays) {
  const percent = ((totalDays - daysLeft) / totalDays) * 100;
  let status = "In transit";
  if (daysLeft <= 1) status = "Out for delivery";
  else if (daysLeft === 0) status = "Delivered";
  else if (daysLeft <= 2) status = "Arriving soon";
  return { percent, status };
}

function DeliveryStatus() {
  const location = useLocation();
  const cart = location.state?.cart || [];

  return (
    <>
      <header className="acc-ck-header">
        <Link to={"/"} className="acc-ck-header-title">
          APPLE.
        </Link>
      </header>
      <div className="delivery-status-page">
        <h1>Delivery Progress</h1>
        <div className="delivery-list">
          {cart.map((item, idx) => {
            const product = item.product || {};
            const daysLeft = Math.max(0, 7 - idx * 2); // Simulate progress
            const { percent, status } = getDeliveryInfo(daysLeft, 7);
            return (
              <div className="delivery-card" key={product.id || idx}>
                <img
                  src={product.firstImage || "https://via.placeholder.com/60"}
                  alt={product.name}
                />
                <div className="delivery-info">
                  <div className="delivery-title">{product.name}</div>
                  <div className="delivery-status">
                    {status} ({daysLeft} days left)
                  </div>
                  <div className="delivery-progress-bar">
                    <div
                      className="delivery-progress"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
          {FAKE_EXISTING_PRODUCTS.map((prod, idx) => {
            const { percent } = getDeliveryInfo(prod.daysLeft, prod.totalDays);
            return (
              <div className="delivery-card" key={`fake-${idx}`}>
                <img src={prod.image} alt={prod.name} />
                <div className="delivery-info">
                  <div className="delivery-title">{prod.name}</div>
                  <div className="delivery-status">
                    {prod.status} ({prod.daysLeft} days left)
                  </div>
                  <div className="delivery-progress-bar">
                    <div
                      className="delivery-progress"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="delivery-note">
          <span>
            * All deliveries use a 7-day system. Progress is simulated for demo
            purposes.
          </span>
        </div>
      </div>
    </>
  );
}

export default DeliveryStatus;
