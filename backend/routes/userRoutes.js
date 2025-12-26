const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const userController = require("../controllers/userController");

console.log("userController:", userController);

router.get("/profile", auth, userController.getProfile);
router.get("/", auth, userController.getAllUsers);

module.exports = router;
