'use client'
import { signOut } from "next-auth/react";

export default function LogoutButton() {
    return (
        <button onClick={signOut} className="bg-red-600 w-30 h-8 rounded ">Log-Out</button>

    );
}