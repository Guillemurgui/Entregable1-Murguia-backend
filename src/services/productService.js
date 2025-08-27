import ProductManager from "../managers/productManager.js";

const productManager = new ProductManager("./src/data/products.json");

export const getAllProducts = () => productManager.getProducts();
export const getProductById = (id) => productManager.getProductById(parseInt(id));
export const addProduct = (product) => productManager.addProduct(product);
export const updateProduct = (id, fields) => productManager.updateProduct(parseInt(id), fields);
export const deleteProduct = (id) => productManager.deleteProduct(parseInt(id));
