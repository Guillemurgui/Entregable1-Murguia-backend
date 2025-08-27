// Estructura de un producto
export default class Product {
  constructor({ title, description, code, price, stock, category, thumbnails }) {
    this.id = null; // autogenerado
    this.title = title;
    this.description = description;
    this.code = code;
    this.price = price;
    this.status = true;
    this.stock = stock;
    this.category = category;
    this.thumbnails = thumbnails || [];
  }
}
