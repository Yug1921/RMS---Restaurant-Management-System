const jwt = require("jsonwebtoken");
const secretKey = "jwtsecret"; // Replace with your secret key

// Generate JWT token
const generateToken = (payload) => {
  return jwt.sign(payload, secretKey, { expiresIn: "1h" }); // Expires in 1 hour
};

// Decode JWT token
const decodeToken = (token) => {
  return jwt.decode(token, secretKey);
};

module.exports = {
  generateToken,
  decodeToken,
};
