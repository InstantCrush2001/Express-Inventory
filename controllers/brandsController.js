const db = require("../db/queries");

async function getAllBrands(req, res) {
  let brands = await db.getBrands();
  res.render("brandList", { brands: brands });
}

// async function getNewBrand(req, res) {
//   let brands = await db.getBrands();
//   let types = await db.getTypes();
//   res.render("newItem", { brands: brands, types: types });
// }

// async function postNewBrand(req, res) {
//   const { itemName, itemBrand, itemType } = req.body;
//   await db.insertItem(itemName, itemBrand, itemType);
//   res.redirect("/");
// }

async function getBrandDetail(req, res) {
  const itemId = req.params.id;
  const selectedItem = await db.getBrand(itemId);
  res.render("detailBrand", { item: selectedItem });
}

// async function updateBrandGet(req, res) {
//   const { id } = req.params;
//   const item = await db.getItem(id);
//   const brands = await db.getBrands();
//   const types = await db.getTypes();
//   res.render("updateItem", { item, brands, types });
// }

// async function updateBrandPost(req, res) {
//   const { id } = req.params;
//   const { itemName, itemBrand, itemType } = req.body;
//   await db.updateItem(id, itemName, itemBrand, itemType);
//   res.redirect(`/item/${id}`);
// }

// async function deleteBrandPost(req, res) {
//   const itemId = req.params.id;
//   await db.deleteItem(itemId);
//   res.redirect("/");
// }

module.exports = { getAllBrands, getBrandDetail };
