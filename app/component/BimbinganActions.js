'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BimbinganActions({ bimbinganId, currentStatus }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const updateStatus = async (status) => {
        setLoading(true);
        
        try {
            const response = await fetch(`/api/bimbingan/${bimbinganId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status }),
            });

            if (response.ok) {
                alert(`Permintaan bimbingan berhasil ${status}`);
                router.refresh(); 
            } else {
                const errorData = await response.json();
                alert(`Gagal: ${errorData.error}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Terjadi kesalahan');
        } finally {
            setLoading(false);
        }
    };

    if (currentStatus !== 'pending') {
        return null;
    }

    return (
        <div className="flex gap-2">
            <button 
                onClick={() => updateStatus('diterima')}
                disabled={loading}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
            >
                {loading ? 'Loading...' : 'Terima'}
            </button>
            <button 
                onClick={() => updateStatus('ditolak')}
                disabled={loading}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50"
            >
                {loading ? 'Loading...' : 'Tolak'}
            </button>
        </div>
    );
}