import jwt from "jsonwebtoken";

// Use an environment variable OR fallback to a default value
const SECRET_KEY = process.env.JWT_SECRET || "MY_SECRET_KEY";

export const generateToken = (user) => {
  const payload = {
    id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
  };
  return jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    return null;
  }
};
