'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getSession } from 'next-auth/react';

export default function JadwalBimbingan() {
    const searchParams = useSearchParams();
    const router = useRouter();
    
    const guruId = searchParams.get('guru_id');
    const guruNama = decodeURIComponent(searchParams.get('guru_nama') || searchParams.get('guru_name') || '');
    
    const [formData, setFormData] = useState({
        tanggal: '',
        jam: '',
        topik: '',
        keluhan: '',
        prioritas: 'sedang'
    });
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const session = await getSession();
            
            if (!session) {
                setError('Anda harus login terlebih dahulu');
                return;
            }
            
            // Validasi data
            if (!guruId || !guruNama) {
                setError('Data guru tidak ditemukan');
                return;
            }
            
            if (!formData.tanggal || !formData.jam || !formData.topik || !formData.keluhan) {
                setError('Semua field harus diisi');
                return;
            }

            console.log('Submitting data:', {
                guru_id: guruId,
                guru_nama: guruNama,
                siswa_id: session.user.id,
                siswa_nama: session.user.name,
                ...formData
            });

            const response = await fetch('/api/bimbingan', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    guru_id: parseInt(guruId),
                    guru_nama: guruNama,
                    siswa_id: session.user.id,
                    siswa_nama: session.user.name,
                    tanggal: formData.tanggal,
                    jam: formData.jam,
                    topik: formData.topik,
                    keluhan: formData.keluhan,
                    status: 'pending'
                }),
            });
            
            const result = await response.json();
            console.log('Response:', result);
            
            if (response.ok) {
                alert('Jadwal bimbingan berhasil diajukan!');
                router.push('/riwayat');
            } else {
                setError(result.error || 'Gagal mengajukan jadwal bimbingan');
                alert(result.error || 'Gagal mengajukan jadwal bimbingan');
            }
        } catch (error) {
            console.error('Error:', error);
            setError('Terjadi kesalahan jaringan');
            alert('Terjadi kesalahan jaringan');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#473472] to-blue-500 py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">
                            Buat Jadwal Bimbingan
                        </h1>
                        <p className="text-gray-600">
                            Dengan: <span className="font-semibold text-blue-600">{guruNama}</span>
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Guru ID: {guruId}</p>
                    </div>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tanggal Bimbingan
                                </label>
                                <input
                                    type="date"
                                    name="tanggal"
                                    value={formData.tanggal}
                                    onChange={handleChange}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Jam Bimbingan
                                </label>
                                <input
                                    type="time"
                                    name="jam"
                                    value={formData.jam}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Topik Bimbingan
                                </label>
                                <select
                                    name="topik"
                                    value={formData.topik}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Pilih Topik</option>
                                    <option value="akademik">Masalah Akademik</option>
                                    <option value="sosial">Masalah Sosial</option>
                                    <option value="karir">Perencanaan Karir</option>
                                    <option value="pribadi">Masalah Pribadi</option>
                                    <option value="lainnya">Lainnya</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Deskripsi Keluhan/Permasalahan
                                </label>
                                <textarea
                                    name="keluhan"
                                    value={formData.keluhan}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    placeholder="Jelaskan keluhan atau permasalahan yang ingin dibahas..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                                ></textarea>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => router.back()}
                                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Kembali
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Mengirim...' : 'Ajukan Jadwal'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}