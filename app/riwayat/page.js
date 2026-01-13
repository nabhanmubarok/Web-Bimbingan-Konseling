// app/riwayat/page.js
import { getServerSession } from "next-auth";
import { connectToDatabase } from "@/lib/database";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function RiwayatBimbingan() {
    const session = await getServerSession(authOptions);
    
    if (session?.user?.role !== 'siswa') {
        redirect('/dashboard');
    }

    const connection = await connectToDatabase();
    
    // PERBAIKAN: Gunakan siswa_id sesuai struktur tabel
    const [bimbingan] = await connection.execute(
        "SELECT * FROM bimbingan WHERE siswa_id = ? ORDER BY created_at DESC",
        [session.user.id]
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#473472] to-blue-500 py-8">
            <div className="container mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-8">
                        Riwayat Bimbingan - {session.user.name}
                    </h1>
                    
                    {bimbingan.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">Belum ada riwayat bimbingan</p>
                    ) : (
                        <div className="space-y-4">
                            {bimbingan.map((item) => (
                                <div key={item.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-semibold text-lg">
                                                {item.guruNama}
                                            </h3>
                                            <p className="text-gray-600">
                                                {new Date(item.tanggal).toLocaleDateString('id-ID')} • {item.jam} • {item.topik}
                                            </p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            item.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            item.status === 'diterima' ? 'bg-green-100 text-green-800' :
                                            item.status === 'ditolak' ? 'bg-red-100 text-red-800' :
                                            'bg-blue-100 text-blue-800'
                                        }`}>
                                            {item.status === 'diterima' ? 'Diterima' : 
                                             item.status === 'ditolak' ? 'Ditolak' : 
                                             'Menunggu'}
                                        </span>
                                    </div>
                                    
                                    <div className="mb-4">
                                        <p className="text-gray-600 mb-2">Keluhan:</p>
                                        <p className="text-gray-800">{item.keluhan}</p>
                                    </div>
                                    
                                    {item.catatanGuru && (
                                        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                                            <p className="text-gray-600 mb-2 font-semibold">Catatan Guru:</p>
                                            <p className="text-gray-800">{item.catatanGuru}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}