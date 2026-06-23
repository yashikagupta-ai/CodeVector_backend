import Product
from "../models/productModel.js";

const getProducts =
async(query)=>{

    const limit =
    Number(query.limit) || 20;

    const category =
    query.category;

    const cursor =
    query.cursor;

    const filter = {};

    // Category Filter
    if(category){

        filter.category =
        category;
    }

    // Cursor Pagination
    if(cursor){

        filter._id = {
            $lt: cursor
        };
    }

    const products =
    await Product.find(filter)

    .sort({
        createdAt:-1,
        _id:-1
    })

    .limit(limit + 1);

    let nextCursor = null;

    if(
        products.length > limit
    ){

        nextCursor =
        products[limit - 1]._id;

        products.pop();
    }

    return {

        products,

        nextCursor
    };
};

export {
    getProducts
};

// import Product
// from "../models/productModel.js";

// const getProducts =
// async(query)=>{

//     const limit =
//     Number(query.limit) || 20;

//     const products =
//     await Product.find()
//     .sort({
//         createdAt:-1
//     })
//     .limit(limit);

//     return products;
// };

// export {
//     getProducts
// };