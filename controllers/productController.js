import * as productService
from "../services/productService.js";

const getProducts =
async(req,res)=>{

    const products =
    await productService
    .getProducts(req.query);

    res.json(products);

};

export {
    getProducts
};