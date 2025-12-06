import express from "express";
import { products } from "./products.js";
const router = express.Router();

export const cart = [
  {
    productId: "ade4a83c-ddb4-471d-916e-17aa5a341b4c",
    quantity: 2,
    variationId: "ade4a83c-1",
  },
  {
    productId: "b5c561b5-7922-409b-930f-97d01f828be1",
    quantity: 1,
    variationId: "b5c561b5-1",
  },
];

// Get the cartItems
router.get("/", (req, res) => {
  try {
    if (req.query.expand === "product") {
      const expandedCart = cart.map((item) => {
        const product = products.find((p) => p.id === item.productId);
        return {
          ...item,
          product: product || null,
        };
      });
      res.send(expandedCart);
    } else {
      res.send(cart);
    }
    res.status(200);
  } catch (error) {
    console.log({ msg: `An error occurred: ` + error });
    res.status(500).json({ msg: "Server error:" + error });
  }
});

router.post("/", (req, res) => {
  try {
    const { productId, quantity = 1, variationId } = req.body;
    if (!productId) {
      return res.status(400).send({ message: "productId is required" });
    }

    const cartItem = cart.find(
      (item) =>
        item.productId === productId &&
        String(item.variationId) === String(variationId)
    );

    if (cartItem) {
      cartItem.quantity += quantity;
    } else {
      cart.push({ productId, quantity, variationId });
    }

    res.status(201).json({ message: "Product added to cart", cart });
  } catch (error) {
    console.log({ msg: `An error occurred: ` + error });
    res.status(500).json({ msg: "Server error:" + error });
  }
});

// Empty entire cart
router.delete("/", (req, res) => {
  try {
    cart.length = 0;
    res.status(200).json({ message: "Cart emptied successfully", cart });
  } catch (error) {
    console.log({ msg: `An error occurred: ` + error });
    res.status(500).json({ msg: "Server error:" + error });
  }
});

router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { variationId } = req.query;
    const index = cart.findIndex((cartItem) => {
      if (cartItem.productId !== id) {
        return false;
      }
      if (variationId != null) {
        return String(cartItem.variationId) === String(variationId);
      }
      return true;
    });

    if (index === -1) {
      return res.status(404).json(`Product with the id ${id} is not available`);
    }

    cart.splice(index, 1);
    res.status(202).json({ message: "product has been deleted successfully" });
  } catch (error) {
    console.log({ msg: `An error occurred: ` + error });
    res.status(500).json({ msg: "Server error:" + error });
  }
});

// Get PaymentSummary
router.get("/payment", (req, res) => {
  try {
    const subtotal = cart.reduce((acc, cartItem) => {
      const product = products.find((p) => p.id === cartItem.productId);
      const variationObj = product.variations.find(
        (variation) => variation.id === cartItem.variationId
      );
      if (!product || !variationObj) return acc;
      return (
        acc + (product.priceCents + variationObj.price) * cartItem.quantity
      );
    }, 0);

    let shippingPriceCents;
    if (subtotal === 0) {
      shippingPriceCents = 0;
    } else {
      shippingPriceCents = 4999;
    }
    const totalBeforeTaxCents = subtotal + shippingPriceCents;
    const taxCents = totalBeforeTaxCents * 0.1;
    const totalCents = totalBeforeTaxCents + taxCents;

    const payment = [];

    res.status(200).json({
      msg: "PaymentSummary prices",
      subtotal,
      shippingPriceCents,
      totalBeforeTaxCents,
      taxCents,
      totalCents,
    });
  } catch (error) {
    console.log({ msg: `An error occurred: ` + error });
    res.status(500).json({ msg: "Error: " + error });
  }
});

export default router;
