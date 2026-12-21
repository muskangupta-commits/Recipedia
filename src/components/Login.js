import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import UserContext from "../utils/UserContext";

const Login = () => {
  const { name, setUserName } = useContext(UserContext);
  const [username, setUsername] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const trimmed = username.trim() || "Guest";
    if (setUserName) {
      setUserName(trimmed);
    }
    setIsLoggedIn(true);
    toast.success(`Welcome back, ${trimmed}!`);
  };

  const handleLogout = () => {
    if (setUserName) {
      setUserName("");
    }
    setIsLoggedIn(false);
    setUsername("");
    toast("Signed out");
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-slate-50 px-4">
      <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm w-full max-w-sm">
        <h2 className="text-2xl font-extrabold text-center text-slate-900 mb-1">
          Welcome Back
        </h2>
        <p className="text-sm text-center text-slate-500 mb-6">
          Sign in to continue to Recipedia
        </p>

        {isLoggedIn ? (
          <div className="space-y-4 text-center">
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 font-medium py-3 px-4 rounded-xl text-sm">
              Signed in as <span className="font-bold">{name || username}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-xl font-semibold transition"
            >
              Browse Restaurants
            </button>
            <button
              type="button"
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-semibold transition"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-username"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Username
              </label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-xl font-semibold transition shadow-sm"
            >
              Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
