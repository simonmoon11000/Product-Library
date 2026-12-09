import Product from "../models/product.model.js";
import mongoose from "mongoose";

export const getProducts = async (req, res) => {
    try{
        const products = await Product.find({}); // find all products in the database
        res.status(200).json({ success:true, data: products }); // 200 status code means OK
    }catch(error){
        console.log("Error in Get products:", error.message);
        res.status(500).json({ success:false, message: "Server Error" }); // 500 status code means internal server error
    }
}


export const createProduct = async (req, res) => { 
    const product = req.body; // user will send this data in the request body, so we need to access it using req.body

    if(!product.name || !product.price || !product.image) {
        return res.status(400).json({ success:false,message: "Please provide all fields" });
    }

    const newProduct = new Product(product); // create a new product instance using the Product model, has the data from the request body

    try{
        await newProduct.save();
        res.status(201).json({ success:true, data: newProduct }); // 201 status code means created
    }catch(error){
        console.error("Error in Create product:", error.message);
        res.status(500).json({ success:false, message: "Server Error" }); // 500 status code means internal server error
    }
}


export const updateProduct = async (req, res) => {
    const { id } = req.params; // get the id from the request parameters

    const product = req.body; // user will send this data in the request body, so we need to access it using req.body

    if(!mongoose.Types.ObjectId.isValid(id)) { // check if the id is a valid mongoose object id
        return res.status(404).json({ success:false, message: "Invalid product id" });
    }

    try{
        const updatedProduct = await Product.findByIdAndUpdate(id, product, { new: true }); // find the product by id and update it with the new data, { new: true } means return the updated document
        res.status(200).json({ success:true, data: updatedProduct }); // 200 status code means OK
    }catch(error){
        res.status(500).json({ success:false, message: "Server Error" }); 
    }
}


export const deleteProduct = async (req, res) =>  {
    const { id } = req.params; // get the id from the request parameters
    
    if(!mongoose.Types.ObjectId.isValid(id)) { // check if the id is a valid mongoose object id
        return res.status(404).json({ success:false, message: "Invalid product id" });
    }

    try{
        await Product.findByIdAndDelete(id); // find the product by id and delete it
        res.status(200).json({ success:true, message: "Product deleted successfully" });
    }
    catch(error){
        console.log("Error in Delete product:", error.message);
        res.status(500).json({ success:false, message: "Server Error" });
    }
}