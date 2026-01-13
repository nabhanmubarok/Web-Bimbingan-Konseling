'use server'

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { getConnection } from "./database";

export async function storeUser(formData) {
  let connection;
  try {
    connection = await getConnection();
    
    const email = formData.get('email');
    const username = formData.get('username');
    const password = formData.get('password');
    
    console.log('Registering user:', { username, email });
    
    if (!email || !username || !password) {
      throw new Error('All fields are required');
    }
    
    const hashedPassword = bcrypt.hashSync(password, 10);

    await connection.execute(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );

    console.log('User registered successfully');
    
  } catch (error) {
    console.error('Error in storeUser:', error.message);
    throw error;
  }
}

export async function getUserByEmail(email) {
  try {
    const connection = await getConnection();
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  } catch (error) {
    console.error("Error getting user:", error.message);
    return null;
  }
}



export async function updateUserName(email, newName) {
  try {
    const connection = await getConnection();
    
    const [result] = await connection.execute(
      "UPDATE users SET username = ? WHERE email = ?",
      [newName, email]
    );

    return result.affectedRows > 0;
  } catch (error) {
    console.error("Error updating user name:", error);
    return false;
  }
}

export async function deleteBimbingan(id) {
  try {
    const connection = await getConnection();
    
    await connection.execute(
      "DELETE FROM bimbingan WHERE id = ?",
      [id]
    );
    return true;
  } catch (error) {
    console.error("Error deleting bimbingan:", error);
    return false;
  }
}

export async function Deleteakun(id) {
  try {
    const connection = await getConnection();
    
    await connection.execute(
      "DELETE FROM users WHERE id = ?",
      [id]
    );
    return true;
  } catch (error) {
    console.error("Error deleting user:", error);
    return false;
  }
}

export async function getBimbinganByUserId(userId) {
    try {
        const connection = await getConnection();

        const [rows] = await connection.execute(
            "SELECT * FROM bimbingan WHERE siswa_id = ? ORDER BY created_at DESC",
            [userId]
        );
        return rows;
    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}