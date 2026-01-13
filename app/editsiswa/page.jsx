import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import UpdateNameForm from "../component/UpdateNameForm";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;




  return (
    <div className="flex flex-col items-center mt-20 gap-4">
      

      <UpdateNameForm email={user.email} currentName={user.name} />
      
      
      <Link href="/profile" className="text-blue-500 underline mt-4">
        Kembali ke profile
      </Link>
    </div>
  );
}