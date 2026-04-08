// Middleware to verify JWT token
const verifyTokenMiddleware = (req, res, next) => {
  const headerToken = req.headers.authorization;

  const token = headerToken.replace("Bearer ", " ");
  if (!token) {
    return res.status(401).json({ error: "Unauthorized: No token provided" });
  }

  jwt.verify(token, "jwtsecret", (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: "Unauthorized: Invalid token" });
    }
    req.userId = decoded.userId; // Attach decoded user ID to request object
    next();
  });
};

module.exports = verifyTokenMiddleware;
