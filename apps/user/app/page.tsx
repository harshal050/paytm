'use client'

import { signIn , signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
import Dashboard from "../components/Dashboard";

export default function Page() {
  const session = useSession();
  return (
    <div className="text-2xl font-bold">
      User side
      {JSON.stringify(session)}
      <Navbar/>
      <Dashboard/>
    </div>
  );
}

const Navbar = () =>{
  return <>
    <div>
      <button onClick={()=>signIn()}>Sign in</button>
      <button onClick={()=>signOut()}>Sign out</button>
    </div>
  </>
}
