const selfOrAdminMiddleware = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const isAdmin = req.user.role === "admin";
  const isSelf = req.user.id === req.params.id;

  if (!isAdmin && !isSelf) {
    return res.status(403).json({ message: "Forbidden" });
  }

  next();
};

module.exports = selfOrAdminMiddleware;
