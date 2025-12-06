import { create } from "zustand";

export const useCart = create((set) => ({
  cart: [
    {
      productId: "ade4a83c-ddb4-471d-916e-17aa5a341b4c",
      quantity: 2,
      variationId: "ade4a83c-ddb4-471d-916e-17aa5a341b4c",
    },
    {
      productId: "b5c561b5-7922-409b-930f-97d01f828be1",
      quantity: 1,
      variationId: "b5c561b5-7922-409b-930f-97d01f828be1",
    },
  ],
  setCart: (c) => set({ cart: c }),
}));
