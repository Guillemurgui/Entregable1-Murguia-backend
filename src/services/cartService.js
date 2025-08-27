import CartManager from "../managers/cartManager.js";

const cartManager = new CartManager("./src/data/carts.json");

export const createCart = () => cartManager.createCart();
export const getCartById = (id) => cartManager.getCartById(parseInt(id));
export const addProductToCart = (cid, pid) => cartManager.addProductToCart(parseInt(cid), parseInt(pid));
