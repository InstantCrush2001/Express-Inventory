const { Router } = require("express");
const {
  getItems,
  getNewItem,
  postNewItem,
} = require("../controllers/Controller");

const indexRouter = Router();

indexRouter.get("/", getItems);

indexRouter.get("/new", getNewItem);

indexRouter.post("/new", postNewItem);

// indexRouter.get("/message/:id", getMessageDetail);

module.exports = indexRouter;
