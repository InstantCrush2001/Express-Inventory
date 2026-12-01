const db = require("../db/queries");

async function getAllTypes(req, res) {
  let types = await db.getTypes();
  res.render("typeList", { types: types });
}

async function getTypeDetail(req, res) {
  const itemId = req.params.id;
  const selectedItem = await db.getType(itemId);
  res.render("detailBrand", { item: selectedItem, data: "types" });
}

async function getNewType(req, res) {
  res.render("newBrand", { data: "type" });
}

async function postNewType(req, res) {
  const { itemName } = req.body;
  await db.insertType(itemName);
  res.redirect("/types");
}

module.exports = { getAllTypes, getTypeDetail, getNewType, postNewType };
