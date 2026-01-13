import { getConnection } from "@/lib/database";

export async function POST(request) {
  console.log('🔄 API /api/updatename called');
  
  try {
    const body = await request.json();
    console.log('📥 Request body:', body);
    
    const { email, newName } = body;

    // Validasi input
    if (!email || !newName) {
      console.log('❌ Missing email or newName');
      return Response.json(
        { message: "Email dan nama baru harus diisi" },
        { status: 400 }
      );
    }

    console.log('🔗 Getting database connection...');
    const connection = await getConnection();
    console.log('✅ Database connected');

    // Test koneksi database dulu
    const [testResult] = await connection.execute('SELECT 1');
    console.log('✅ Database test query:', testResult);

    // Cek user是否存在
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE email = ?', 
      [email]
    );
    console.log('👤 User found:', users);

    if (users.length === 0) {
      console.log('❌ User not found with email:', email);
      return Response.json(
        { message: "User tidak ditemukan" },
        { status: 404 }
      );
    }

    console.log('🔄 Updating user name...');
    // Update nama di database
    const [result] = await connection.execute(
      "UPDATE users SET username = ? WHERE email = ?", 
      [newName, email]
    );

    console.log('📊 Update result:', result);
    console.log('📊 Affected rows:', result.affectedRows);

    // Cek apakah update berhasil
    if (result.affectedRows === 0) {
      console.log('❌ No rows affected');
      return Response.json(
        { message: "Gagal update nama" },
        { status: 500 }
      );
    }

    // Verifikasi perubahan
    const [updatedUsers] = await connection.execute(
      'SELECT username FROM users WHERE email = ?', 
      [email]
    );
    console.log('✅ Verified new name:', updatedUsers[0].username);

    console.log('✅ Name updated successfully');
    return Response.json(
      { 
        success: true,
        message: "Nama berhasil diperbarui",
        newName: newName
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error("❌ Error in updateName API:", error);
    return Response.json(
      { 
        success: false,
        message: "Gagal memperbarui nama: " + error.message 
      },
      { status: 500 }
    );
  }
}