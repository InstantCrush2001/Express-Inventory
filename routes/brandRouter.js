const { Router } = require("express");
const brandsController = require("../controllers/brandsController");

const brandRouter = Router();

// READ
brandRouter.get("/", brandsController.getAllBrands);
brandRouter.get("/item/:id", brandsController.getBrandDetail);

// // CREATE
brandRouter.get("/new", brandsController.getNewBrand);
brandRouter.post("/new", brandsController.postNewBrand);

// // UPDATE
brandRouter.get("/item/:id/update", brandsController.updateBrandGet);
brandRouter.post("/item/:id/update", brandsController.updateBrandPost);

// // DELETE
brandRouter.post("/item/:id/delete", brandsController.deleteBrandPost);

module.exports = brandRouter;
