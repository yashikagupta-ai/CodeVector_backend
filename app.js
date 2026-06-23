import express from "express";
import cors from "cors";

import productRoutes from "./routes/productRoutes.js";

const app = express();

// Allows frontend to access backend
app.use(cors());

// Allows JSON data in requests
app.use(express.json());

// Product APIs
app.use("/products", productRoutes);

// Test Route
app.get("/", (req, res) => {

    res.send(
        "Product Backend Running"
    );

});

export default app;