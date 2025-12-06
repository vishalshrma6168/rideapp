export const adminAuth = (req, res, next) => {
  const key = req.headers["x-admin-key"];

  if (key !== "SECRET_ADMIN_KEY") {
    return res.status(401).json({ message: "Admin Access Denied" });
  }

  next();
};
