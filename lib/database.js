import mysql from "mysql2/promise";

let connection;

export async function getConnection() {
  if (!connection) {
    try {
      connection = await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "",
        database: "bk"
      });
      console.log("✅ Connected to MySQL database");
    } catch (error) {
      console.error("❌ Database connection failed:", error.message);
      throw error;
    }
  }
  return connection;
}

// ✅ Tambahkan ini untuk kompatibilitas dengan kode yang sudah ada
export async function connectToDatabase() {
  return await getConnection();
}

export default getConnection;