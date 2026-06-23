import dotenv from "dotenv";

import app from "./app.js";

import connectDB from "./config/db.js";

// Load .env
dotenv.config();

// Connect MongoDB
await connectDB();

const PORT =
process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {

    console.log(
        `Server Running On Port ${PORT}`
    );

});