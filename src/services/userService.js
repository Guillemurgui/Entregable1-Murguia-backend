const User = require("../models/user");

async function getUsers() {
  return await User.findAll();
}

module.exports = { getUsers };
