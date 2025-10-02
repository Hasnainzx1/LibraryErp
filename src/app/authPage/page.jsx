"use client";

import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLogin(true);
    }
  }, []);

  // ✅ Naya function fields reset karne ke liye
  const resetFormFields = () => {
    setName("");
    setEmail("");
    setPassword("");
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isLogin && !name.trim()) {
      newErrors.name = "Full Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 3) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("✅ Login successful!");
        localStorage.setItem("token", data.token);
        resetFormFields(); // ✅ Fields reset
        router.push("/erp/dashboard");
      } else {
        alert("❌ " + data.error);
      }
    } catch (err) {
      alert("❌ Network error");
    }
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("✅ Signup successful! Please login.");
        setIsLogin(true);
        resetFormFields(); // ✅ Fields reset
        // redirect("/")
      } else {
        alert("❌ " + data.error);
      }
    } catch (err) {
      alert("❌ Network error");
    }
  };

  // ✅ Toggle between login/signup par bhi fields reset ho jayenge
  const handleToggleAuthMode = () => {
    setIsLogin(!isLogin);
    resetFormFields(); // ✅ Mode change par bhi fields reset
  };

  return (
    <div className="flex min-h-screen bg-white items-center justify-center p-4">
      <div className="flex w-full max-w-4xl rounded-xl bg-white border border-gray-300 shadow-lg overflow-hidden">
        {/* Left side - image */}
        <div className="hidden md:block md:w-1/2 relative">
          <div className="absolute inset-0 bg-black opacity-5 z-10"></div>
          <img
            src="/Images/Authbg.jpg"
            alt="Auth Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjgwMCIgdmlld0JveD0iMCAwIDYwMCA4MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iODAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0wIDBMNjAwIDgwMEgweiIgZmlsbD0iI0U2RThFQiIvPgo8cGF0aCBkPSJNNjAwIDBMMCA4MDBWNzAwTDMwMCA0MDBMNjAwIDBaIiBmaWxsPSIjRURFRkVGIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjIwMCIgcj0iNDAiIGZpbGw9IiNEN0UwRTYiLz4KPGNpcmNsZSBjeD0iNDUwIiBjeT0iNjUwIiByPSI2MCIgZmlsbD0iI0Q3RTBFNiIvPgo8L3N2Zz4K";
            }}
          />
        </div>

        {/* Right side - form */}
        <div className="w-full md:w-1/2 p-6 md:p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-black mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              {isLogin ? "Login Into your account" : "Start your journey with us"}
            </p>
          </div>

          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-black mb-1 text-left">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black focus:border-transparent transition-all duration-200 text-sm text-left"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 text-left">{errors.name}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-black mb-1 text-left">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black focus:border-transparent transition-all duration-200 text-sm text-left"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 text-left">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1 text-left">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black focus:border-transparent transition-all duration-200 text-sm text-left"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 text-left">{errors.password}</p>
              )}
            </div>

            <button
              onClick={isLogin ? handleLogin : handleSignup}
              className="w-full py-2.5 px-4 bg-black text-white font-medium rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-200 text-sm"
            >
              {isLogin ? "Login In" : "Create Account"}
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm mb-3">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </p>
            <button
              onClick={handleToggleAuthMode} // ✅ Updated function
              className="w-full py-2.5 px-4 border border-black text-black font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
            >
              {isLogin ? "Create New Account" : "Login In"}
            </button>
          </div>

          {/* Simplified decorative elements */}
          <div className="mt-8 flex justify-center space-x-1">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="w-1 h-1 rounded-full bg-gray-300"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}