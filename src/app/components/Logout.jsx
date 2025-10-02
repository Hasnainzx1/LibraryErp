"use client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ConfirmationDialog from "./Confrim";


export default function LogoutButton() {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    
    // Redirect to login page
    router.push("/");
    
    // Optional: Show success message
    alert("✅ Logout successful!");
  };

  const handleLogoutClick = () => {
    setDialogOpen(true);
  };

  const handleConfirmLogout = () => {
    handleLogout();
    setDialogOpen(false);
  };

  return (
    <>
      <button
        onClick={handleLogoutClick}
        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 border border-gray-300 shadow-sm"
        title="Logout"
      >
        <LogOut size={18} className="text-gray-700" />
      </button>

      <ConfirmationDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={handleConfirmLogout}
        title="Logout Confirmation"
        message="Are you sure you want to logout from your account? You will need to login again to access the system."
        confirmText="Yes, Logout"
        cancelText="Cancel"
        type="warning"
      />
    </>
  );
}