import mongoose from "mongoose";
import dotenv from "dotenv";

import { faker } from "@faker-js/faker";

import Product from "../models/productModel.js";

dotenv.config();

await mongoose.connect(
    process.env.MONGO_URI
);

console.log("MongoDB Connected");

const categories = [
    "Electronics",
    "Books",
    "Clothing",
    "Sports",
    "Beauty",
    "Home",
    "Toys"
];

const TOTAL_PRODUCTS = 200000;

const BATCH_SIZE = 5000;

const products = [];

for(let i = 0; i < TOTAL_PRODUCTS; i++){

    products.push({

        name:
        faker.commerce.productName(),

        category:
        categories[
            Math.floor(
                Math.random() *
                categories.length
            )
        ],

        price:
        Number(
            faker.commerce.price({
                min:10,
                max:5000
            })
        ),

        createdAt:
        faker.date.past(),

        updatedAt:
        new Date()
    });

    if(
        products.length ===
        BATCH_SIZE
    ){

        await Product.insertMany(
            products
        );

        console.log(
            `${i + 1} products inserted`
        );

        products.length = 0;
    }
}

if(products.length > 0){

    await Product.insertMany(
        products
    );

}

console.log(
    "200000 Products Added"
);

await mongoose.disconnect();