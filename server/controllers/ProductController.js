import {v2 as cloudinary} from "cloudinary"

import Product from '../models/product.js'
//Add Product : /api/product/add

export const addProduct = async (req, res) => {
    try {
        // 1. Decode individual fields from req.body
        const { name, description, category, price, offerPrice } = req.body;

        // 2. Decode and Upload Images to Cloudinary
        
        const images = req.files; // Array of files from multer
        const imagesUrl = await Promise.all(
            images.map(async (item) => {
                const result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                return result.secure_url;
            })
        );

        // 3. Assemble and Save to Database
        const productData = {
            name,
            description: description.split('\n'), // Optional: split description by lines
            category,
            price: Number(price),
            offerPrice: Number(offerPrice),
            image: imagesUrl,
            date: Date.now()
        };

        const product = new Product(productData);
        await product.save();

        res.json({ success: true, message: "Product Added Successfully" });

    } catch (error) {
        console.error("Backend Crash:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

//Add Product : /api/product/list
export const productList = async (req , res) => {

    try {
        const products = await Product.find({});
        res.json ({success:'true' , products})
    } catch (error) {
        console.log(error.message)
        res.json({success:'false' , message:error.message})
    }
    
}

//Add Product : /api/product/id
export const productId = async (req , res) => {
    try {
        const {id} = req.body;
    const product = await Product.findById({});
    res.json ({success:"true" , product})
    } catch (error) {
         console.log(error.message)
        res.json({success:'false' , message:error.message})
    }
}


//Add Product : /api/product/stock

export const changeStock = async (req , res) => {
    try {
        const {id , inStock} = req.body
        await Product.findByIdAndUpdate(id ,{inStock})
        res.json({success:'true' , message:"Stock Updated"})
    } catch (error) {
        console.log(error.message)
        res.json({success:'false' , message:error.message})
    }
}