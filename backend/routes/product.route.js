import express from "express";

import { getProducts, deleteProduct, createProduct, updateProduct } from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", getProducts); // get all products
router.post("/", createProduct); // create a new product
//The patch method is used to update a resource partially, while the put method is used to update a resource completely.
router.put("/:id", updateProduct); // update a product by id
router.delete("/:id", deleteProduct); // delete a product by id

export default router;