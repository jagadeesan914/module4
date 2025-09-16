const jwt = require("jsonwebtoken");

exports.auth = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token, authorization denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid token" });
  }
};

exports.isLibrarian = (req, res, next) => {
  if (req.user.role !== "librarian") {
    return res.status(403).json({ message: "Access denied: Librarians only" });
  }
  next();
};
