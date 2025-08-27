import * as cartService from "../services/cartService.js";

export const createCart = async (req, res) => {
  const cart = await cartService.createCart();
  res.status(201).json(cart);
};

export const getCartById = async (req, res) => {
  const cart = await cartService.getCartById(req.params.cid);
  cart ? res.json(cart) : res.status(404).json({ error: "Carrito no encontrado" });
};

export const addProductToCart = async (req, res) => {
  const { cid, pid } = req.params;
  const updatedCart = await cartService.addProductToCart(cid, pid);
  updatedCart ? res.json(updatedCart) : res.status(404).json({ error: "Error al agregar producto" });
};
