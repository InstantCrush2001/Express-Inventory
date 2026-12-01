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

async function updateTypeGet(req, res) {
  const { id } = req.params;
  const item = await db.getType(id);
  res.render("updateBrand", { item: item, data: "types" });
}

async function updateTypePost(req, res) {
  const { id } = req.params;
  const { itemName } = req.body;
  await db.updateType(id, itemName);
  res.redirect(`/types/item/${id}`);
}

async function deleteTypePost(req, res) {
  const itemId = req.params.id;
  await db.deleteTypeItem(itemId);
  res.redirect("/types");
}

module.exports = {
  getAllTypes,
  getTypeDetail,
  getNewType,
  postNewType,
  deleteTypePost,
  updateTypeGet,
  updateTypePost,
};
