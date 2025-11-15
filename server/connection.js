import mysql from "mysql";

export const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  port: 3307,
  database: "acme25_aug",
});

connection.connect(err => {
  if (err) {
    console.log("DB ERROR=", err);
    return;
  }
  console.log("DB Connection Success");
});
