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

async function getItemDetail(req, res) {
  const itemId = req.params.id;
  const selectedItem = await db.getItem(itemId);
  res.render("detailItem", { item: selectedItem });
}

async function updateItemGet(req, res) {
  const { id } = req.params;
  const item = await db.getItem(id);
  const brands = await db.getBrands();
  const types = await db.getTypes();
  res.render("updateItem", { item, brands, types });
}

async function updateItemPost(req, res) {
  const { id } = req.params;
  const { itemName, itemBrand, itemType } = req.body;
  await db.updateItem(id, itemName, itemBrand, itemType);
  res.redirect(`/item/${id}`);
}

async function deleteItemPost(req, res) {
  const itemId = req.params.id;
  await db.deleteItem(itemId);
  res.redirect("/");
}

module.exports = {
  getItems,
  getNewItem,
  postNewItem,
  getItemDetail,
  deleteItemPost,
  updateItemGet,
  updateItemPost,
};
