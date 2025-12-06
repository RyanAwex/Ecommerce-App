import express from "express";
const router = express.Router();

export const products = [
  {
    id: "ade4a83c-ddb4-471d-916e-17aa5a341b4c",
    name: "Apple Watch",
    firstImage: "/images/watch-1.jpg",
    secondImage: "/images/watch-2.jpg",
    thirdImage: "/images/watch-3.jpg",
    description: "Smartwatch with health tracking and notifications.",
    longDescription:
      "Track your fitness, monitor your heart rate, and stay connected with calls and messages. Water-resistant and up to 18 hours battery life.",

    variations: [
      {
        id: "ade4a83c-1",
        name: "41mm",
        price: 0,
      },
      {
        id: "ade4a83c-2",
        name: "44mm",
        price: 10000,
      },
      {
        id: "ade4a83c-3",
        name: "49mm",
        price: 20000,
      },
    ],
    priceCents: 49900,
    type: "featured",
  },
  {
    id: "b5c561b5-7922-409b-930f-97d01f828be1",
    name: "IPhone",
    firstImage: "/images/iphone-1.jpg",
    secondImage: "/images/iphone-2.jpg",
    thirdImage: "/images/iphone-3.jpg",
    description: "Flagship smartphone with triple camera system.",
    longDescription:
      "Enjoy a stunning display, fast processor, and advanced camera features for photos and videos. Available in multiple storage options.",

    variations: [
      {
        id: "b5c561b5-1",
        name: "128GB",
        price: 0,
      },
      {
        id: "b5c561b5-2",
        name: "256GB",
        price: 10000,
      },
      {
        id: "b5c561b5-3",
        name: "512GB",
        price: 20000,
      },
      {
        id: "b5c561b5-4",
        name: "1TB",
        price: 30000,
      },
    ],
    priceCents: 99900,
    type: "featured",
  },
  {
    id: "c351a327-a1c7-45b5-ad2b-e89b88c03f07",
    name: "IPad",
    firstImage: "/images/ipad-1.jpg",
    secondImage: "/images/ipad-2.jpg",
    thirdImage: "/images/ipad-3.jpg",
    description: "Tablet with high-resolution display and stylus support.",
    longDescription:
      "Perfect for work and play, featuring a powerful chip, vibrant screen, and compatibility with Apple Stylus for creative tasks.",

    variations: [
      {
        id: "c351a327-1",
        name: "128GB",
        price: 0,
      },
      {
        id: "c351a327-2",
        name: "256GB",
        price: 10000,
      },
      {
        id: "c351a327-3",
        name: "512GB",
        price: 20000,
      },
      {
        id: "c351a327-4",
        name: "1TB",
        price: 30000,
      },
    ],
    priceCents: 89900,
    type: "featured",
  },
  {
    id: "0216e72b-5141-4a2c-b3ba-5c5f3202a67f",
    name: "MacBook",
    firstImage: "/images/macbook-1.jpg",
    secondImage: "/images/macbook-2.jpg",
    thirdImage: "/images/macbook-3.jpeg",
    description: "Laptop with ultra-fast processor and long battery life.",
    longDescription:
      "Designed for professionals, MacBook offers a sleek design, powerful performance, and up to 20 hours of battery life.",

    variations: [
      {
        id: "0216e72b-1",
        name: "256GB",
        price: 0,
      },
      {
        id: "0216e72b-2",
        name: "512GB",
        price: 10000,
      },
      {
        id: "0216e72b-3",
        name: "1TB",
        price: 20000,
      },
      {
        id: "0216e72b-4",
        name: "2TB",
        price: 30000,
      },
    ],
    priceCents: 149900,
    type: "featured",
  },
  {
    id: "512d3c1a-6020-43ce-965f-5c6a257fc8cb",
    name: "Studio Display",
    firstImage: "/images/display-1.jpg",
    secondImage: "/images/display-2.jpeg",
    thirdImage: "/images/display-3.jpeg",
    description: "27-inch 5K display with built-in speakers.",
    longDescription:
      "Experience vivid colors and sharp details for work and entertainment. Includes high-fidelity speakers and webcam.",

    variations: [
      {
        id: "512d3c1a-1",
        name: "Normal Screen",
        price: 0,
      },
      {
        id: "512d3c1a-2",
        name: "Anti-Reflictive Screen",
        price: 25000,
      },
    ],
    priceCents: 170000,
    type: "featured",
  },
  {
    id: "5c44c915-cc8c-42d0-a120-6e2f286d734f",
    name: "IMac",
    firstImage: "/images/imac-1.jpg",
    secondImage: "/images/imac-2.jpeg",
    thirdImage: "/images/imac-3.jpeg",
    description: "All-in-one desktop with vibrant display.",
    longDescription:
      "IMac features a powerful processor, stunning 4.5K display, and a slim, colorful design for home or office.",

    variations: [
      {
        id: "5c44c915-1",
        name: "128GB",
        price: 0,
      },
      {
        id: "5c44c915-2",
        name: "256GB",
        price: 10000,
      },
      {
        id: "5c44c915-3",
        name: "512GB",
        price: 20000,
      },
      {
        id: "5c44c915-4",
        name: "1TB",
        price: 30000,
      },
    ],
    priceCents: 129900,
    type: "featured",
  },
  {
    id: "71d6d921-ac06-4a98-8415-2d7b797be02e",
    name: "Transparent Case",
    firstImage: "/images/case-1.jpeg",
    secondImage: "/images/case-2.webp",
    thirdImage: "/images/case-3.jpg",
    description: "Clear protective case for Apple Phone.",
    longDescription:
      "Slim, durable, and scratch-resistant. Protects your Apple Phone while showing off its design.",
    variations: [
      {
        id: "71d6d921-1",
        name: "Iphone 16",
        price: 0,
      },
      {
        id: "71d6d921-2",
        name: "Iphone 16 pro",
        price: 500,
      },
      {
        id: "71d6d921-3",
        name: "Iphone 16 pro max",
        price: 1000,
      },
    ],
    priceCents: 1000,
    type: "accessory",
  },
  {
    id: "d426ac42-1a46-452b-ba2d-88f2be8bf076",
    name: "Power Adapter",
    firstImage: "/images/45w-1.jpeg",
    secondImage: "/images/45w-2.jpg",
    thirdImage: "/images/45w-3.jpeg",
    description: "Fast charging adapter for Apple devices.",
    longDescription:
      "Compact and efficient, the 45w Adapter quickly charges your AppleBook, ApplePad, and Apple Phone.",
    variations: [
      {
        id: "d426ac42-1",
        name: "40w",
        price: 0,
      },
      {
        id: "d426ac42-2",
        name: "140w",
        price: 4300,
      },
    ],
    priceCents: 5700,
    type: "accessory",
  },
  {
    id: "9678d582-0775-4173-880e-b18c5e8cf6f9",
    name: "Magsafe",
    firstImage: "/images/magsafe-1.jpg",
    secondImage: "/images/magsafe-2.avif",
    thirdImage: "/images/magsafe-3.png",
    description: "Magnetic charging cable for Iphone.",
    longDescription:
      "Charge your Iphone quickly and safely with the Magsafe cable",
    variations: [
      {
        id: "9678d582-1",
        name: "15w",
        price: 0,
      },
      {
        id: "9678d582-2",
        name: "25w",
        price: 1000,
      },
    ],
    priceCents: 2499,
    type: "accessory",
  },
  {
    id: "ff90d88b-f4ed-43eb-930b-d2673a2c9871",
    name: "ApplePad Keyboard",
    firstImage: "/images/keyboard-1.webp",
    secondImage: "/images/keyboard-2.jpg",
    thirdImage: "/images/keyboard-3.png",
    description: "Keyboard for ApplePad with trackpad.",
    longDescription:
      "Enjoy comfortable typing and precise control with the ApplePad Keyboard, featuring a built-in trackpad and backlit keys.",
    variations: [
      {
        id: "ff90d88b-1",
        name: "Standard",
        price: 0,
      },
      {
        id: "ff90d88b-2",
        name: "Magic Mouse",
        price: 10000,
      },
      {
        id: "ff90d88b-3",
        name: "Touchpad",
        price: 10000,
      },
    ],
    priceCents: 12000,
    type: "accessory",
  },
];

router.get("/", (req, res) => {
  res.send(products);
});

export default router;
