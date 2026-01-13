import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { connectToDatabase } from "@/lib/database";
import { redirect } from "next/navigation";
import Deleteakun from "../component/Deleteakun";

export default async function AllUsers() {
    const session = await getServerSession(authOptions);
    
    if (session?.user?.role !== 'admin') {
        redirect('/dashboard');
    }

    const connection = await connectToDatabase();
    const [users] = await connection.execute(
        "SELECT * FROM users;",
        [session.user.id]
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#473472] to-blue-500 py-8">
            <div className="container mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-8">
                        All Users - {session.user.name}
                    </h1>
                    
                    {users.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">Tidak ada pengguna</p>
                    ) : (
                        <div className="space-y-4">
                            {users.map((item) => (
                                <div key={item.id} className="border border-gray-200 rounded-lg p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-lg">
                                                {item.email}
                                            </h3>
                                            <p className="text-gray-600">Name: {item.username}</p>
                                        </div>
                                        
                                        <div className="flex items-center space-x-2">
                               
                                            <Deleteakun id={item.id} />
                                        </div>
                                        
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            item.role === 'siswa' ? 'bg-yellow-100 text-yellow-800' :
                                            item.role === 'guru' ? 'bg-green-100 text-green-800' :
                                            'bg-blue-100 text-blue-800'
                                        }`}>
                                            {item.role === 'siswa' ? 'Siswa' : 
                                             item.role === 'guru' ? 'Guru' : 
                                             'Admin'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}