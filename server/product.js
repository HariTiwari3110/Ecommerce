import express from "express";
import { connection } from "./connection.js";
import { authGuard } from "./auth.js";

export const productRouter = express.Router();

productRouter.post("/add", authGuard, (req, res) => {
  const { name, price, detail } = req.body;

  console.log("Decoded token:", req.userInfo);

  // FIX → use correct field from token
  const owner = req.userInfo.userid;   // correct key

  if (!owner) {
    return res.status(400).json({
      error: true,
      message: "Owner ID missing in token",
    });
  }

  const dbQuery =
    "INSERT INTO product(name, price, detail, owner) VALUES (?, ?, ?, ?)";

  const dbValues = [name, price, detail, owner];

  connection.query(dbQuery, dbValues, (err) => {
    if (err) {
      console.log("DB Error:", err);
      return res.status(500).json({
        error: true,
        message: "Database error while inserting product",
      });
    }

    res.status(201).json({
      error: false,
      message: "Product Uploaded Successfully!",
    });
  });
});
productRouter.get("/get", authGuard, (req, res) => {

    const dbQuery = "SELECT * FROM product";

    connection.query(dbQuery, (err, dbResult) => {
        if (err) {
            res.status(500).json({ error: true, message: "Something went wrong" });
            return;
        }
        res.status(200).json({ error: false, message: "Products fetched successfully", data: dbResult });
    });
});
productRouter.post("/addcart",authGuard,(req,res)=>{
  const {pid}=req.body;
  const user=req.userInfo

  const dbQuery="insert into cart(userid,pid) values(?,?)";
  const dbvalues=[user.userid,pid];

  connection.query(dbQuery,dbvalues,(err,dbResult)=>{
  if(err){
    res.status(500).json({error:true,message:"Something went Wrong"})
    return
  }
  res.status(201).json({error:false,message:"Product Added to Cart Successfully!"})
  })
});
productRouter.get("/getcart",authGuard,(req,res)=>{

const user=req.userInfo;
const dbQuery="select * from cart join product on cart.pid=product.pid where userid=?";
const dbvalues=[user.userid]

connection.query(dbQuery,dbvalues,(err,dbResult)=>{

  if(err){
    res.status(500).json({error:true,message:"Something went Wrong"})
  return
  }
res.status(200).json({error: false,message:"Cart fetched succefully",data:dbResult})
  })
})
