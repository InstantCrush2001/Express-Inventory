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
typeRouter.get("/item/:id/update", typesController.updateTypeGet);
typeRouter.post("/item/:id/update", typesController.updateTypePost);

// // DELETE
typeRouter.post("/item/:id/delete", typesController.deleteTypePost);

module.exports = typeRouter;
