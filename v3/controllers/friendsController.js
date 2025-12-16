const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const FriendModel = require("../models/friends");

// POST /friends/register
// - inserts a row in the friends table
// - hashes the password
// - 201 on success
// - reusing an existing username should produce an error
exports.registerFriend = async (req, res) => {
    try {
        const { username, password, firstName, lastName } = req.body;

        // Basic validation to satisfy non-null constraints
        if (!username || !password || !firstName || !lastName) {
            return res.status(400).json({ message: "username, password, firstName and lastName are required" });
        }

        // Check for existing username
        const existing = await FriendModel.findByPk(username);
        if (existing) {
            return res.status(400).json({ message: "username already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newFriend = await FriendModel.create({
            username,
            password: hashedPassword,
            firstName,
            lastName
        });

        // On success, respond with 201
        return res.status(201).json({
            username: newFriend.username,
            firstName: newFriend.firstName,
            lastName: newFriend.lastName
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// POST /friends/login
// - accepts { username, password }
// - 404 if entry does not exist
// - 401 if password mismatch
// - 200 and { token } if success
exports.loginFriend = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "username and password are required" });
        }

        const friend = await FriendModel.findByPk(username);
        if (!friend) {
            return res.status(404).json({ message: "friend not found" });
        }

        const isMatch = await bcrypt.compare(password, friend.password);
        if (!isMatch) {
            return res.status(401).json({ message: "invalid password" });
        }

        // Sign JWT with username so that edit/view can identify the friend
        const token = jwt.sign({ username: friend.username }, "securitykey", { expiresIn: "15m" });

        return res.status(200).json({ token });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// PUT /friends/edit-profile
// - requires Authorization header (JWT)
// - accepts any properties defined in the friends schema
// - 200 on success
exports.editProfile = async (req, res) => {
    try {
        const usernameFromToken = req.user && req.user.username;
        if (!usernameFromToken) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        // Only allow fields from the friends schema
        const allowedFields = ["password", "firstName", "lastName"];
        const updates = {};
        for (const key of allowedFields) {
            if (req.body[key] !== undefined) {
                updates[key] = req.body[key];
            }
        }

        // If password is included, hash it before updating
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
        }

        await FriendModel.update(updates, {
            where: { username: usernameFromToken }
        });

        return res.status(200).json({ message: "Profile updated successfully" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// GET /friends/view-profile
// - requires Authorization header (JWT)
// - returns all properties defined in the friends schema
exports.viewProfile = async (req, res) => {
    try {
        const usernameFromToken = req.user && req.user.username;
        if (!usernameFromToken) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const friend = await FriendModel.findByPk(usernameFromToken);
        if (!friend) {
            return res.status(404).json({ message: "friend not found" });
        }

        return res.status(200).json({
            username: friend.username,
            password: friend.password,
            firstName: friend.firstName,
            lastName: friend.lastName
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};


