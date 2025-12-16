const jwt = require("jsonwebtoken");

// Generic auth middleware (replaces old student-specific middleware)
const authMiddleware = (req, res, next) => {
    const token = req.header("Authorization");
    if (!token) return res.status(401).json({ message: "Access Denied. No token provided" });

    try {
        const decoded = jwt.verify(token, "securitykey");
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(400).json({ message: "Invalid token" });
    }
};

module.exports = authMiddleware;


