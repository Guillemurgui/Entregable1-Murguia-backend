const { getUsers } = require("../services/userService");

async function getAllUsers(req, res) {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
}

module.exports = { getAllUsers };
