  import { getServerSession } from "next-auth";
  import { authOptions } from "../api/auth/[...nextauth]/route";
  import Link from "next/link";
  import LogoutButton from "../component/LogoutButton";
  import { redirect } from "next/navigation";

  export default async function ProfilePage() {
    const session = await getServerSession(authOptions);
    const user = session?.user;
    if (!session) {
  redirect("/login");
}

    
    return (
      <div className="min-h-screen bg-white flex justify-center p-6">
        <div className="w-full max-w-5xl rounded-xl shadow-lg p-10">

          <Link href="/dashboard" className="text-blue-400 hover:text-blue-600 text-3xl">
            <span>🔙 </span>
          </Link>

          <div className="flex items-center gap-4 mt-6 mb-10">
            <div className="w-20 h-20 rounded-full border-2 border-purple-500 flex items-center justify-center">
              <span className="text-gray-400 text-sm">Foto</span>
            </div>

            <div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-xs text-gray-500">Siswa Kelas XI RPL 3</p>
            </div>
          </div>

          <div className=" rounded-xl p-6 bg-white shadow-sm mb-30">
            <h3 className="font-semibold text-lg pb-2 border-b border-gray-300">Data Pribadi</h3>

            <div className="grid grid-cols-3 gap-y-5 mt-4 text-sm">
              <p className="text-gray-700">NIS:</p>
              <p className="col-span-2 font-medium">12345678</p>

              <p className="text-gray-700">Nama Lengkap:</p>
              <p className="col-span-2 font-medium">{user.name}</p>

              <p className="text-gray-700">Kelas:</p>
              <p className="col-span-2 font-medium">XI RPL 3</p>

              <p className="text-gray-700">Email:</p>
              <p className="col-span-2 font-medium">{user.email}</p>

              <p className="text-gray-700">No. Telepon:</p>
              <p className="col-span-2 font-medium">0812-3456-7890</p>
            </div>
          </div>

          <div className="bg-[#3F4B8C] text-white rounded-xl p-6 mt-10 shadow-md border border-gray-300/30">
            <h3 className="font-semibold text-lg pb-2 border-b border-white/50">
              Pengaturan Akun
            </h3>

            <div className="flex gap-4 mt-4">

              <Link
                href="/editsiswa"
                className="px-4 py-4 rounded-lg bg-[#2B216B] hover:bg-[#231a56] transition text-sm shadow"
              >
                Edit Profil
              </Link>

              <div className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition text-sm shadow cursor-pointer">
                <LogoutButton />
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }
