import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send(" Bienvenido a la API Backend 1!");
});

// Leer productos desde JSON
const getProducts = () => {
  const data = fs.readFileSync("src/data/products.json", "utf-8");
  return JSON.parse(data);
};

// Endpoint: obtener todos los productos
app.get("/api/products", (req, res) => {
  const products = getProducts();
  res.json(products);
});

// Endpoint: obtener producto por id
app.get("/api/products/:id", (req, res) => {
  const products = getProducts();
  const product = products.find((p) => p.id === parseInt(req.params.id));

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Producto no encontrado" });
  }
});

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
