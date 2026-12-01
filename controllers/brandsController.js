const db = require("../db/queries");

async function getAllBrands(req, res) {
  let brands = await db.getBrands();
  res.render("brandList", { brands: brands });
}

async function getNewBrand(req, res) {
  res.render("newBrand", { data: "brand" });
}

async function postNewBrand(req, res) {
  const { itemName } = req.body;
  await db.insertBrand(itemName);
  res.redirect("/brands");
}

async function getBrandDetail(req, res) {
  const itemId = req.params.id;
  const selectedItem = await db.getBrand(itemId);
  res.render("detailBrand", { item: selectedItem, data: "brands" });
}

async function updateBrandGet(req, res) {
  const { id } = req.params;
  const item = await db.getBrand(id);
  res.render("updateBrand", { item: item, data: "brands" });
}

async function updateBrandPost(req, res) {
  const { id } = req.params;
  const { itemName } = req.body;
  await db.updateBrand(id, itemName);
  res.redirect(`/brands/item/${id}`);
}

async function deleteBrandPost(req, res) {
  const itemId = req.params.id;
  await db.deleteBrandItem(itemId);
  res.redirect("/brands");
}

module.exports = {
  getAllBrands,
  getBrandDetail,
  deleteBrandPost,
  postNewBrand,
  getNewBrand,
  updateBrandGet,
  updateBrandPost,
};
