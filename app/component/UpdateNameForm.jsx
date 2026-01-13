'use client';

import { useState } from "react";

export default function UpdateNameForm({ email, currentName }) {
  const [newName, setNewName] = useState(currentName);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!newName.trim()) {
      setMessage('Nama tidak boleh kosong');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      console.log('🔄 Attempting to call /api/updatename...');
      
      const res = await fetch('/api/updatename', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email: email, 
          newName: newName.trim() 
        }),
      });

      console.log('📨 Response status:', res.status);
      console.log('📨 Response headers:', Object.fromEntries(res.headers.entries()));
      
      const responseText = await res.text();
      console.log('📨 Raw response:', responseText);

      // Try to parse as JSON
      let data;
      try {
        data = JSON.parse(responseText);
        console.log('📦 Parsed JSON data:', data);
      } catch (parseError) {
        console.error('❌ Failed to parse JSON:', parseError);
        throw new Error(`Server returned HTML instead of JSON. Status: ${res.status}`);
      }
      
      if (res.ok) {
        setMessage('✅ Nama berhasil diubah!');
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setMessage(`❌ ${data.message || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      console.error('❌ Fetch error:', error);
      setMessage(`❌ ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="border p-2 rounded"
          placeholder="Masukkan nama baru"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
          disabled={isLoading}
        >
          {isLoading ? 'Mengupdate...' : 'Ganti Nama'}
        </button>
        {message && (
          <p className={`text-sm ${
            message.includes('✅') ? 'text-green-600' : 'text-red-600'
          }`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}