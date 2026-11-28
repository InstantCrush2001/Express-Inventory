const { types } = require("pg");
const db = require("../db/queries");

async function getItems(req, res) {
  let items = await db.getAllItems();
  res.render("index", { items: items });
}

async function getNewItem(req, res) {
  let brands = await db.getBrands();
  let types = await db.getTypes();
  res.render("newItem", { brands: brands, types: types });
}

async function postNewItem(req, res) {
  const { itemName, itemBrand, itemType } = req.body;
  await db.insertItem(itemName, itemBrand, itemType);
  res.redirect("/");
}

async function getItemDetail(req, res) {}

module.exports = {
  getItems,
  getNewItem,
  postNewItem,
};
