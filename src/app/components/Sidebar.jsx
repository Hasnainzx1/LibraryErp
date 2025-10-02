"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Boxes, ListTodo, Menu, Book, Users, Settings, ChevronLeft, ChevronRight } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    { href: "/erp/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/erp/bookmaster", icon: Boxes, label: "All Books List" },
    // { href: "/erp/members", icon: Users, label: "Members" },
     { href: "/erp/requestBook", icon: Users, label: "Request Books" },
        { href: "/erp/Issue", icon: Users, label: "Issue Books" },
    { href: "/erp/tasks", icon: ListTodo, label: "Tasks" },
    { href: "/erp/settings", icon: Settings, label: "Settings" },
  ];

  // Check if current path is active
  const isActive = (href) => {
    if (href === "/erp/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <div
      className={`${
        open ? "w-64" : "w-20"
      } bg-gradient-to-b from-white to-gray-50 text-gray-900 h-[100vh] flex flex-col border-r border-gray-200 transition-all duration-300 shadow-lg relative`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white">
        {open && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Book className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Library ERP</h1>
              <p className="text-xs text-gray-500">Management System</p>
            </div>
          </div>
        )}
        {!open && (
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
            <Book className="text-white" size={24} />
          </div>
        )}
      </div>

      {/* Toggle Button - Floating */}
      <button
        onClick={() => setOpen(!open)}
        className="absolute -right-3 top-20 bg-blue-600 text-white p-1.5 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 z-10 border-2 border-white"
      >
        {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {menuItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group border ${
                active 
                  ? "bg-blue-100 text-blue-700 border-blue-200 shadow-sm" 
                  : "border-transparent hover:border-blue-100 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${
                active 
                  ? "bg-blue-200" 
                  : "bg-gray-100 group-hover:bg-blue-100"
              }`}>
                <item.icon 
                  size={20} 
                  className={`transition-colors ${
                    active 
                      ? "text-blue-700" 
                      : "text-gray-600 group-hover:text-blue-600"
                  }`} 
                />
              </div>
              {open && (
                <span className={`font-medium transition-colors ${
                  active ? "text-blue-700" : "text-gray-700 group-hover:text-blue-700"
                }`}>
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Current Page Indicator */}
      {open && (
        <div className="px-4 mb-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-600 font-medium">
              {menuItems.find(item => isActive(item.href))?.label || "Dashboard"}
            </p>
            <p className="text-xs text-blue-500">
              {getPageDescription(menuItems.find(item => isActive(item.href))?.label)}
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-white">
        {open ? (
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">admin@library.com</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center pt-2">© 2025 Ali Huzaifa Dev</p>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper function for page descriptions
function getPageDescription(pageName) {
  const descriptions = {
    "Dashboard": "Overview of library activities",
    "All Books List": "Manage library collection", 
    "Members": "Manage library members",
    "Tasks": "View and manage tasks",
    "Settings": "System configuration"
  };
  return descriptions[pageName] || "Manage your content";
}