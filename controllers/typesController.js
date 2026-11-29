const db = require("../db/queries");

async function getAllTypes(req, res) {
  let types = await db.getTypes();
  res.render("typeList", { types: types });
}

module.exports = { getAllTypes };
