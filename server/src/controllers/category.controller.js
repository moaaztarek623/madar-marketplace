const asyncWrapper = require("../middlewares/asyncWrapper.middleware.js");
const Category = require("../models/category.model.js");
const reqState = require("../constants/reqState.constants.js");
const MESSAGES = require("../constants/messages.constants.js");

const getCategories = asyncWrapper ( 
    async (req, res) => {
        const categories = await Category.find({ parentCategory: null });

        res.status(200).json({status: reqState.SUCCESS, data: categories});
    }
);
const getSubCategories = asyncWrapper ( 
    async (req, res) => {
        const parentId = req.params.id;

        const subCategory = await Category.find({ parentCategory: parentId });
        const parentCategoryName = await Category.findById(parentId);

        res.status(200).json({status: reqState.SUCCESS, parentName: parentCategoryName.name, data: subCategory});
    }
);

module.exports = {
    getCategories,
    getSubCategories
};