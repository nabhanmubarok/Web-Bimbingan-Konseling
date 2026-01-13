'use client'

import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br  to-blue-100" style={{backgroundColor: '#473472'}}>
            <nav className="flex justify-between items-center p-6 bg-white bg-opacity-90 backdrop-blur-sm">
                <div className="text-2xl font-bold" style={{color: '#473472'}}>
                    BERANDA
                </div>
                <div className="flex items-center gap-6">
                    
                    <Link 
                        href="/login" 
                        className=" text-white px-6 py-2 rounded-lg font-medium  bg-gradient-to-br to-blue-100 hover: bg-white transition-colors " style={{backgroundColor: '#473472'}}
                    >
                        Login
                    </Link>
                </div>
            </nav>


            <div className="flex flex-col items-center justify-center text-center px-6 py-20 text-white">
                <h1 className="text-5xl md:text-6xl font-bold mb-6 max-w-3xl">
                    Selamat Datang di Layanan Bimbingan Konseling
                </h1>
                <p className="text-xl md:text-2xl mb-8 max-w-2xl opacity-90">
                    Solusi Terbaik untuk Kesejahteraan Mental dan Akademik Anda
                </p>
                

                <div className="flex gap-4 mt-8">
                    <Link 
                        href="/login" 
                        className="bg-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors" style={{color: '#473472'}}x
                    >
                        Mulai Sekarang
                    </Link>
                    <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-[#473472] transition-colors">
                        Pelajari Lebih Lanjut
                    </button>
                </div>
            </div>

 
            <div className="bg-white py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
                        Fitur Unggulan Kami
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-[#473472] rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">⚡</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">Cepat dan Efisien</h3>
                            <p className="text-gray-600">
                                Proses yang cepat dan efisien untuk pengalaman pengguna terbaik
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-[#473472] rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🔒</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">Aman dan Terpercaya</h3>
                            <p className="text-gray-600">
                                Keamanan privasi Anda adalah prioritas utama kami
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-[#473472] rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🎯</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">Tepat Sasaran</h3>
                            <p className="text-gray-600">
                                Solusi yang tepat untuk mendengarkan masalah anda
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-8 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <p>&copy; 2025 Nabhan Mubarok</p>
                </div>
            </footer>
        </div>
    );
}