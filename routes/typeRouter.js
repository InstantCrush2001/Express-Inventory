const { Router } = require("express");
const typesController = require("../controllers/typesController");

const typeRouter = Router();

// READ
typeRouter.get("/", typesController.getAllTypes);
// typeRouter.get("/brands/:id", brandsController.getBrandDetail);

// // CREATE
// brandRouter.get("/new", getNewItem);
// brandRouter.post("/new", postNewItem);

// // UPDATE
// brandRouter.get("/item/:id/update", updateItemGet);
// brandRouter.post("/item/:id/update", updateItemPost);

// // DELETE
// brandRouter.post("/item/:id/delete", deleteItemPost);

module.exports = typeRouter;
