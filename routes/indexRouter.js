const { Router } = require("express");
const {
  getItems,
  getNewItem,
  postNewItem,
  getItemDetail,
  deleteItemPost,
  updateItemGet,
  updateItemPost,
} = require("../controllers/itemsController");

const indexRouter = Router();

// READ
indexRouter.get("/", getItems);
indexRouter.get("/item/:id", getItemDetail);

// CREATE
indexRouter.get("/new", getNewItem);
indexRouter.post("/new", postNewItem);

// UPDATE
indexRouter.get("/item/:id/update", updateItemGet);
indexRouter.post("/item/:id/update", updateItemPost);

// DELETE
indexRouter.post("/item/:id/delete", deleteItemPost);

module.exports = indexRouter;
