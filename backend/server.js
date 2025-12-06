import express from "express";
import productsRoute from "./routes/products.js";
import cartRoute from "./routes/cart.js";
import cors from "cors";
// import { fileURLToPath } from "url";
// import { dirname } from "path";
const PORT = process.env.PORT || 5000;
const app = express();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

app.use(
  cors({
    origin: ["http://localhost:5173", `https://${process.env.FRONTEND_URL}`],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/products", productsRoute);
app.use("/api/cart-items", cartRoute);

app.listen(PORT, () => {
  console.log(`Server is listening on port: ` + PORT);
});
