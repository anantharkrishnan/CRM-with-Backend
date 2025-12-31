const jwt = require("jsonwebtoken");

const createToken = (id, role) => {
  try {
    const token = jwt.sign(
      { id, role },                     
      process.env.JWT_SECRET_KEY,       
      { expiresIn: "14d" }             
    );
    return token;
  } catch (error) {
    console.error("Token creation failed:", error);
    throw new Error("Token creation failed");
  }
};

module.exports = createToken;
