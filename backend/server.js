//const express = require('express'); less modern syntax
import express from "express"; // modern syntax
import dotenv from "dotenv";
import path from "path";
import { connectDB } from './config/db.js';

import productRoutes from './routes/product.route.js';

dotenv.config();

const app = express();

app.use(express.json()); // middleware to parse JSON data in the request body, function that runs before you send a response to the client, 
// so that you can access the data in the request body using req.body
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve(); // gets the current directory name, so that we can use it to serve static files

app.use("/api/products", productRoutes); // use the product routes for the /api/products endpoint

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "/frontend/dist"))); // serve the static files from the dist folder

    app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
    });
}

app.listen(PORT, () => {
    connectDB();
    console.log("Server started at http://localhost:" + PORT);
})



