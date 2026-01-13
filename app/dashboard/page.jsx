import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Dashboard() {
    const session = await getServerSession(authOptions)
    const user = session?.user
 if (user?.role === 'guru') {
        redirect('/guru/dashboard');
    }
    if (user?.role === 'admin') {
        redirect('/atmin'); 
    }

    const guruPembimbing = [
        {
            id: 1,
            nama: "Heni Siswati, S.Psi",
        },
        {
            id: 2,
            nama: "Ika Rafika, S.Pd",
        },
        {
            id: 3,
            nama: 'Kasandra Pirkani, N. S.Pd',
        },
        {
            id: 4,
            nama: 'Nadya Atrikant Ariasu, S.Pd',
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#473472] to-blue-500">
            <div className="container mx-auto px-4 py-8">
                <header className="flex justify-between items-center py-6 border-b border-white/20 mb-8">
                    <div className="logo">
                        <h1 className="text-3xl font-bold text-white">
                            Bimbingan<span className="text-[#53629E]">Konseling</span>
                        </h1>
                    </div>
                    <div className="user-info flex items-center gap-4">
                        <div className="user-avatar w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-gray-800">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="user-details text-white">
                            <h2 className="text-lg font-semibold">{user?.name || 'Siswa'}</h2>
                            <p className="text-sm opacity-80">Role: {user?.role}</p>
                        </div>
                    </div>
                </header>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Welcome Section */}
                    <div className="text-center mb-10 py-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                        <h1 className="text-4xl font-bold text-blue-600 mb-4">
                            Selamat Datang {user?.name}!
                        </h1>
                        <p className="text-xl text-gray-600">
                            Pili gutu untuk memulai jadwal bimbingan dengan guru pembimbing Anda.
                        </p>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-blue-500 pl-4">
                            Guru BK
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {guruPembimbing.map((guru) => (
                                <Link 
                                    key={guru.id}
                                    href={`/jadwal-bimbingan?guru_id=${guru.id}&guru_nama=${encodeURIComponent(guru.nama)}`}
                                    className="block"
                                >
                                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                                {guru.nama.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 text-lg">
                                                    {guru.nama}
                                                </h3>
                                                <p className="text-sm text-gray-600">Guru Pembimbing</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 text-blue-600 text-sm font-medium">
                                            Klik untuk buat jadwal bimbingan →
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-green-500 pl-4">
                            Akses Cepat
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                            
                            <Link 
                                href="/riwayat" 
                                className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Riwayat</h3>
                                        <p className="opacity-90">Riwayat Bimbingan</p>
                                    </div>
                                    <div className="text-2xl">📄</div>
                                </div>
                            </Link>
                        </div>
                    </div>

    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12 pt-8 border-t border-gray-200">
                
                    </div>
                </div>
            </div>
        </div>
    );
}