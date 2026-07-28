const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/category.controller");

router.route("/")
    .get(categoryController.getCategories);

router.route("/:id")
    .get(categoryController.getSubCategories);

module.exports = router;