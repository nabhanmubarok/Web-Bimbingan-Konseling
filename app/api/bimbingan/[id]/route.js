import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { connectToDatabase } from "@/lib/database";

export async function PATCH(request, { params }) {
    try {
        const session = await getServerSession(authOptions);
        
        if (!session || session.user.role !== 'guru') {
            return new Response(JSON.stringify({ error: 'Unauthorized' }), {
                status: 401,
            });
        }

        const { id } = params;
        const body = await request.json();
        const { status } = body;

        if (!['diterima', 'ditolak'].includes(status)) {
            return new Response(JSON.stringify({ error: 'Status tidak valid' }), {
                status: 400,
            });
        }

        const connection = await connectToDatabase();

const [result] = await connection.execute(
    "UPDATE bimbingan SET status = ? WHERE id = ? AND guru_id = ?",
    [status, id, session.user.id]
);

        if (result.affectedRows === 0) {
            return new Response(JSON.stringify({ error: 'Bimbingan tidak ditemukan' }), {
                status: 404,
            });
        }

        return new Response(JSON.stringify({ 
            success: true, 
            message: `Status berhasil diubah menjadi ${status}` 
        }), {
            status: 200,
        });
    } catch (error) {
        console.error('Error updating bimbingan:', error);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
            status: 500,
        });
    }
}