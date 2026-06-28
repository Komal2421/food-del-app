import jwt from "jsonwebtoken";

// Verifies the JWT and attaches { id, role } to req.user
export const authMiddleware = (req, res, next) => {
  const token = req.headers.token || req.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    return res.json({ success: false, message: "Not authorized, please log in" });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Invalid or expired token" });
  }
};

// Must run after authMiddleware — restricts a route to admins
export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.json({ success: false, message: "Admin access required" });
  }
  next();
};
