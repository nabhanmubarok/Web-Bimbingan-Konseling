import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { connectToDatabase } from "@/lib/database";

export async function POST(request) {
    console.log('=== POST /api/bimbingan called ===');
    
    try {
        console.log('Checking session...');
        const session = await getServerSession(authOptions);
        console.log('Session:', session);
        
        if (!session) {
            console.log('No session found');
            return new Response(JSON.stringify({ error: 'Unauthorized' }), {
                status: 401,
                headers: { 'Content-Type': 'application/json' },
            });
        }
        
        console.log('Parsing request body...');
        const body = await request.json();
        console.log('Request body:', body);
        
        console.log('Validating fields...');
        const requiredFields = ['guru_id', 'guru_nama', 'tanggal', 'jam', 'topik', 'keluhan'];
        const missingFields = requiredFields.filter(field => !body[field]);
        
        if (missingFields.length > 0) {
            console.log('Missing fields:', missingFields);
            return new Response(JSON.stringify({ 
                error: `Field berikut harus diisi: ${missingFields.join(', ')}` 
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
            });
        }
        

        console.log('Connecting to database...');
        const connection = await connectToDatabase();
        console.log('Database connected');
        
        const data = {
            guru_id: parseInt(body.guru_id),
            guru_nama: body.guru_nama,
            siswa_id: session.user.id,
            siswa_nama: session.user.name,
            tanggal: body.tanggal,
            jam: body.jam,
            topik: body.topik,
            keluhan: body.keluhan,
            status: 'pending'
        };
        
        console.log('Data to insert:', data);
        
        console.log('Executing INSERT query...');
        const query = `
            INSERT INTO bimbingan 
            (guru_id, guru_nama, siswa_id, siswa_nama, tanggal, jam, topik, keluhan, status) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        console.log('Query:', query);
        console.log('Values:', Object.values(data));
        
        const [result] = await connection.execute(query, Object.values(data));
        console.log('Insert result:', result);
        

        return new Response(JSON.stringify({ 
            success: true, 
            message: 'Bimbingan berhasil diajukan',
            bimbinganId: result.insertId
        }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
        });
        
    } catch (error) {
        console.error('=== ERROR DETAILS ===');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        
        if (error.code) console.error('Error code:', error.code);
        if (error.sqlMessage) console.error('SQL Message:', error.sqlMessage);
        if (error.sql) console.error('SQL:', error.sql);
        
        return new Response(JSON.stringify({ 
            error: 'Internal Server Error',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}