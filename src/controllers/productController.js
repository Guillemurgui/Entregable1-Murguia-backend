import * as productService from "../services/productService.js";

export const getAllProducts = async (req, res) => {
  const products = await productService.getAllProducts();
  res.json(products);
};

export const getProductById = async (req, res) => {
  const product = await productService.getProductById(req.params.pid);
  product ? res.json(product) : res.status(404).json({ error: "Producto no encontrado" });
};

export const addProduct = async (req, res) => {
  const newProduct = await productService.addProduct(req.body);
  res.status(201).json(newProduct);
};

export const updateProduct = async (req, res) => {
  const updated = await productService.updateProduct(req.params.pid, req.body);
  updated ? res.json(updated) : res.status(404).json({ error: "No se pudo actualizar" });
};

export const deleteProduct = async (req, res) => {
  await productService.deleteProduct(req.params.pid);
  res.json({ message: "Producto eliminado" });
};

