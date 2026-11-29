const { Router } = require("express");
const brandsController = require("../controllers/brandsController");

const brandRouter = Router();

// READ
brandRouter.get("/", brandsController.getAllBrands);
brandRouter.get("/brands/:id", brandsController.getBrandDetail);

// // CREATE
// brandRouter.get("/new", getNewItem);
// brandRouter.post("/new", postNewItem);

// // UPDATE
// brandRouter.get("/item/:id/update", updateItemGet);
// brandRouter.post("/item/:id/update", updateItemPost);

// // DELETE
// brandRouter.post("/item/:id/delete", deleteItemPost);

module.exports = brandRouter;
