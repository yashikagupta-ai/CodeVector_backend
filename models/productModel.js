import mongoose from "mongoose";

const productSchema =
new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    }

},
{
    timestamps: true
});

/*
Important index.

Allows:
- newest first sorting
- fast cursor pagination
*/

productSchema.index({
    createdAt: -1,
    _id: -1
});

export default mongoose.model(
    "Product",
    productSchema
);