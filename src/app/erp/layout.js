"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar";
import LogoutButton from "../components/Logout";

export default function ErpLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/authPage");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      
      <div className="flex-1 relative">
        <main className="p-6 bg-gray-100 min-h-screen">
          {children}
        </main>
        
        
        <div className="fixed bottom-4 right-4 z-50">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}