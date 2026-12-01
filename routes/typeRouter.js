const { Router } = require("express");
const typesController = require("../controllers/typesController");

const typeRouter = Router();

// READ
typeRouter.get("/", typesController.getAllTypes);
typeRouter.get("/item/:id", typesController.getTypeDetail);

// // CREATE
typeRouter.get("/new", typesController.getNewType);
typeRouter.post("/new", typesController.postNewType);

// // UPDATE
// brandRouter.get("/item/:id/update", updateItemGet);
// brandRouter.post("/item/:id/update", updateItemPost);

// // DELETE
// brandRouter.post("/item/:id/delete", deleteItemPost);

module.exports = typeRouter;
