import express from "express";
import cors from "cors";
import {authrouter} from "./auth.js";
import { productRouter } from "./product.js";

export var app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authrouter);
app.use("/product",productRouter)
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
