const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");

router.route('/:id')
    .get(userController.getProfile)
    .put(userController.updateProfile);

router.route("/register")
    .post(userController.register);

router.route('/login')
    .post(userController.login);

module.exports = router;