'use client';

import { deleteBimbingan } from "@/lib/action";

export default function DeleteAccountButton({ id }) {
    const handleDelete = async () => {
        if (confirm('Yakin?')) {
            const success = await deleteBimbingan(id);
            if (success) {
                location.reload();
                
            } else {
                alert("Gagal menghapus");
            }
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
            hapus bimbingan
        </button>
    );
}