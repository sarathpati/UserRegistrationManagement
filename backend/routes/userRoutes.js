
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    registerUser,
    getUsers,
    getUserById, updateUser, deleteUser,updateUserStatus
} = require("../controllers/userController");

// POST - Register user
router.post(
    "/register",
    upload.single("profilePicture"),
    registerUser
);
// GET - Get all users
router.get("/", getUsers);

// GET - Get user by ID
router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

router.patch("/:id/status", updateUserStatus);


module.exports = router;