
const mysql = require("mysql2");
const db = mysql.createConnection(
  {
    host:"localhost",
    user: "root",
    password:"pkm@1234",
    database:"bookstore"
  }
)
module.exports = db;