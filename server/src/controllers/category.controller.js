const asyncWrapper = require("../middlewares/asyncWrapper.middleware.js");
const Category = require("../models/category.model.js");
const reqState = require("../constants/reqState.constants.js");
const MESSAGES = require("../constants/messages.constants.js");
const getLimits = require("../utils/sortLimit.utils.js");
const validateUpdateApiUtils = require("../utils/validateUpdateApi.utils.js");

const getCategories = asyncWrapper ( 
    async (req, res) => {
        // get limit and skip values from query params 
        const { limit, skip } = getLimits(req);

        const categories = await Category.find({ parentCategory: null }, {}).limit(limit).skip(skip);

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

const createCategory = asyncWrapper (
    async (req, res) => {
        const newCategory = await new Category(req.body);

        await newCategory.save();

        res.status(201).json({status: reqState.SUCCESS, msg: MESSAGES.CATEGORY.CREATED, data: newCategory});
    }    
);

const editCategory = asyncWrapper (
    async (req, res) => {
        const categoryId = req.params.id;
        const updates = req.body;

        const currentCategory = await Category.findById(categoryId);

        const h = validateUpdateApiUtils(currentCategory, updates);

        if (!h) {
            return res.status(400).json({ status: reqState.ALREADY_EXISTS });
        }

        await Category.updateOne({ _id: categoryId }, { $set: { ...req.body } });

        const categoryAfterUpdate = await Category.findById(categoryId);
        
        res.status(201).json({ status: reqState.SUCCESS, msg: MESSAGES.CATEGORY.UPDATED, data: categoryAfterUpdate });
    }    
);

const deleteCategory = asyncWrapper (
    async (req, res) => {
        const categoryId = req.params.id;

        await Category.deleteOne({ _id: categoryId });

        res.status(201).json({ status: reqState.SUCCESS, msg: MESSAGES.CATEGORY.DELETED });
    }    
);

module.exports = {
    getCategories,
    getSubCategories,
    createCategory,
    editCategory,
    deleteCategory
};