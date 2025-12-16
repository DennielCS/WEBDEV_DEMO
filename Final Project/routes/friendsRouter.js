const router = require("express").Router();
const friendsController = require("../controllers/friendsController");
const authMiddleware = require("../middleware/authMiddleware");

router.route("/friends/register")
    .post(friendsController.registerFriend);

router.route("/friends/login")
    .post(friendsController.loginFriend);

router.route("/friends/edit-profile")
    .put(authMiddleware, friendsController.editProfile);

router.route("/friends/view-profile")
    .get(authMiddleware, friendsController.viewProfile);

module.exports = router;


