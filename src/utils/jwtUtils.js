import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// Use an environment variable OR fallback to a default value
const SECRET_KEY = process.env.JWT_SECRET;

export const generateToken = (user) => {
  const payload = {
    id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
  };
  return jwt.sign(payload, SECRET_KEY, { expiresIn: "24h" });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    return null;
  }
};

const transporter = nodemailer.createTransport({
  service: "gmail", // or your preferred provider
  auth: {
    user: process.env.EMAIL, // replace with your email
    pass: process.env.EMAIL_PASSWORD, // use app-specific password
  },
});

export const sendOTPEmail = async (to, otp) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to,
    subject: "Your OTP for Ondesi Registration",
    text: `Your OTP code is: ${otp}`,
  };

  await transporter.sendMail(mailOptions);
};

export const sendForgotPasswordEmail = async (to, otp) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to,
    subject: "Reset Your Password - Ondesi",
    text: `Hello,\n\nHere is your OTP to reset your password: ${otp}. It will expire in 1 minutes.\n\nIf you didn’t request this, please ignore the message.`,
  };

  await transporter.sendMail(mailOptions);
};
