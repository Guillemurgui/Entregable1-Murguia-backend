const app = require("./src/app");
const { sequelize } = require("./src/db");

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos exitosa");
    app.listen(PORT, () => console.log(` Servidor corriendo en http://localhost:${PORT}`));
  } catch (error) {
    console.error(" Error al conectar con la DB:", error);
  }
}

startServer();
