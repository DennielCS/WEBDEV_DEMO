const router = require("express").Router();
const friendsController = require("../controllers/friendsController");
const authMiddleware = require("../middleware/authMiddleware");

// 1. /friends/register (POST)
router.route("/friends/register")
    .post(friendsController.registerFriend);

// 2. /friends/login (POST)
router.route("/friends/login")
    .post(friendsController.loginFriend);

// 3. /friends/edit-profile (PUT) - protected by middleware
router.route("/friends/edit-profile")
    .put(authMiddleware, friendsController.editProfile);

// 4. /friends/view-profile (GET) - protected by middleware
router.route("/friends/view-profile")
    .get(authMiddleware, friendsController.viewProfile);

module.exports = router;


