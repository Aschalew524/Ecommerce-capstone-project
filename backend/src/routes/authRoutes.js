const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/uploadAvatar");
const multer = require("multer");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me", protect, getMe);


// avatar upload
router.post("/avatar", protect, upload.single("avatar"), async (req, res) => {
    try {

        const url = `${req.protocol}://${req.get("host")}/uploads/avatars/${req.file.filename}`;
        req.user.avatar = url;
        await req.user.save();
        res.json({ avatar: url });


    } catch (err) {
        // log error
        console.error("Avatar upload failed:", err);

        res.status(500).json({ message: "Failed to upload avatar" });

    }
});




module.exports = router;
