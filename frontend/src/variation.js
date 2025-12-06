import { create } from "zustand";
const products = [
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
];

export const useVariation = create((set) => ({
  variation: products.reduce((acc, product) => {
    acc[product.id] = product.variations[0].id;
    return Object.values(acc)[0];
  }, {}),
  setVariation: (v) => set({ variation: v }),
}));
