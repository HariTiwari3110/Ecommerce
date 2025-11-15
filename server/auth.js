import express from "express";
import jwt from "jsonwebtoken";
import { connection } from "./connection.js";

export const SECRET_KEY = "acmeintern";

export const authrouter = express.Router();

// --------------------- SIGNUP ---------------------
authrouter.post("/signup", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ error: true, message: "Empty input fields" });
  }

  const dbQuery =
    "INSERT INTO users(username, password, role) VALUES (?, ?, ?)";
  const dbValues = [username, password, role];

  connection.query(dbQuery, dbValues, (err, result) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Something went wrong" });
    }

    res.status(201).json({
      error: false,
      message: "Signup Successful!",
      data: result,
    });
  });
});

// --------------------- LOGIN ---------------------
authrouter.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: true, message: "Missing Input fields" });
  }

  const dbQuery =
    "SELECT userid, username, role FROM users WHERE username = ? AND password = ?";
  const dbValues = [username, password];

  connection.query(dbQuery, dbValues, (err, result) => {
    if (err) {
      console.log("Query error =", err);
      return res.status(500).json({ error: true, message: "Something went wrong" });
    }

    if (result.length === 0) {
      return res.status(403).json({ error: true, message: "Invalid Credentials" });
    }

    const payload = {
      userid: result[0].userid,
      username: result[0].username,
      role: result[0].role,
    };

    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });

    res.status(200).json({
      error: false,
      message: "Login Success",
      data: result[0],
      token: token,
    });
  });
});

// --------------------- VERIFY TOKEN ---------------------
authrouter.get("/verifytoken", (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ error: true, message: "Token missing" });
  }

  // Accept both:
  // 1) "Bearer xyz"
  // 2) "xyz"
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  jwt.verify(token, SECRET_KEY, (err, decodedResult) => {
    if (err) {
      return res.status(403).json({ error: true, message: "Invalid Token" });
    }

    res.status(200).json({
      error: false,
      message: "Valid Token",
      data: decodedResult,
    });
  });
});

// --------------------- AUTH GUARD ---------------------
export const authGuard = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ error: true, message: "Token Missing" });
  }

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  jwt.verify(token, SECRET_KEY, (err, decodedResult) => {
    if (err) {
      return res.status(403).json({ error: true, message: "Invalid Token" });
    }

    req.userInfo = decodedResult; // attach decoded data to req
    next();
  });
};
