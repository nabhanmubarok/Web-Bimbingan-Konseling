import { storeUser } from "@/lib/action";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";


export default async function Register() {
      const session = await getServerSession(authOptions);
      
      if (!session) {
          redirect('/login');
      }
      
      if (session?.user?.role !== 'admin') {
          redirect('/dashboard');
      }


  return (
    <div>
    <Link href="/dashboard" className="text-blue-400 hover:text-blue-600 text-3xl mt-5 ml-10 inline-block">
    <span>🔙 </span>
    </Link>

    <form action={storeUser} className="flex flex-col gap-4 w-1/3 mx-auto mt-20">
      <h1 className="text-center text-2xl">Tambah Penguna</h1>
      <input className="border p-2" type="text" name="username" placeholder="username" />
      <input className="border p-2" type="email" name="email" placeholder="email" />
      <input className="border p-2" type="password" name="password" placeholder="password" />
      <button type="submit" className="bg-amber-400 hover:bg-amber-300 p-2 rounded">Register</button>
    </form>
    </div>
  );
}
