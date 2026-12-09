import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    image:{
        type: String,
        required: true
    },
}, {
    timestamps: true // createdAt, updatedAt
}); 

const Product = mongoose.model('Product', productSchema); // Tells Mongoose to create a model called 'Product' based on the productSchema. 
// This model will be used to interact with the 'products' collection in the MongoDB database.

export default Product;