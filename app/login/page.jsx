'use client'

import Link from "next/link";
import { signIn } from "next-auth/react"
import { redirect } from "next/navigation";
import Image from "next/image";


export default function Login() {
   async function handleLogin(formData) {
        
       const response = await signIn("credentials", {
            email       : formData.get('email'),
            password    : formData.get('password'),
            redirect    : false,

        })
        if (!response.ok) {
            alert('login failed')
            return null
        }
        alert('success')
        redirect('/dashboard')


    }
  

    return (
        <div className="flex bg-white h-screen">
                     <div className="flex-2 flex items-center justify-center to-blue-50 bg-gradient-to-l " style={{backgroundColor: '#473472'}}>
                <div className="text-center  ">
                    <h2 className="text-5xl font-bold mb-150 text-white ">Login</h2>
                </div>
                <div className=" justify-center items-center absolute">
                <img 
                src="/peperPencil.png" 
                className="w-100 h-auto" 
                alt="Deskripsi gambar" 
                />
                </div>
            </div>

        
        <form action={handleLogin} className="flex flex-col gap-4 w-1/3 ml-80 mr-70 justify-center"> 
            <label htmlFor="email" className="text-left font-bold to-blue-50 bg-gradient-to-br " style={{color: '#473472', fontSize: 23}}>Email</label>
            <input className="border-2 h-10 rounded-xl bg-gray-200 " type="email" name="email" id="email" placeholder="email" />
             <label htmlFor="email" className="text-left font-bold" style={{color: '#473472', fontSize: 23}}>Password</label>
            <input className="border-2 h-10 rounded-xl bg-gray-200" type="password" name="password" id="password" placeholder="password"  />
            <div className="items-center justify-center flex">
            <button type="submit" className=" w-50 h-7 rounded-xl font-bold text-white " style={{background: '#473472'}} >Submit</button>
            </div>
        </form>
        </div>
    );
}