import mysql from "mysql2/promise";

async function getConnection() {
  return await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "employee",
  });

  async function executeQuyery(query) {
    const con = getConnection();
    const [row] = con.executeQuyery(query);
    con.close();
    return row;
  }
  module.exports = { executeQuyery };
}
