import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectToDatabase } from "@/lib/database";
import { redirect } from "next/navigation";
import BimbinganActions from "@/app/component/BimbinganActions";
import Link from "next/link";
import DeleteBimbingan from "@/app/component/DeleteBimbingan";

export default async function GuruDashboard() {
    const session = await getServerSession(authOptions);
    
    if (!session) {
        redirect('/login');
    }
    
    if (session?.user?.role !== 'guru') {
        redirect('/dashboard');
    }

    const connection = await connectToDatabase();
    
    const [bimbingan] = await connection.execute(
        "SELECT * FROM bimbingan WHERE guru_id = ? ORDER BY created_at DESC",
        [session.user.id]
    );
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#473472] to-blue-500 py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold text-white mb-10">
                    Selamat Datang {session.user.name}
                </h1>
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Permintaan Bimbingan</h2>
                    
                    {bimbingan.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">Belum ada permintaan bimbingan</p>
                    ) : (
                        <div className="space-y-4">
                            {bimbingan.map((item) => (
                                <div key={item.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex justify-between items-center mb-8">
                                            <DeleteBimbingan id={item.id} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">
                                                {item.siswaNama}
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
                                            {item.status}
                                        </span>
                                    </div>

                                    <div className="mb-4">
                                        <p className="text-gray-600 mb-2">Keluhan:</p>
                                        <p className="text-gray-800">{item.keluhan}</p>
                                    </div>
                                    
                                    <BimbinganActions 
                                        bimbinganId={item.id} 
                                        currentStatus={item.status} 
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 items-center">
                        <Link 
                            href="/profile" 
                            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Profil Saya</h3>
                                    <p className="opacity-90">Lihat dan edit profil Anda</p>
                                </div>
                                <div className="text-2xl">👤</div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="fixed bottom-4 right-4">
            </div>
        </div>
    );
}