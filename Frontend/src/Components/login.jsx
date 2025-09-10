import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../slices/authSlice.js"; // adjust path

export default function Login({ closemod }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Input change handler
  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Login handler
  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://cryptofolio-backstack-aiwo.onrender.com/register/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid credentials");
      }

      if (!data.authToken) {
        alert("Login failed. No token received.");
        return;
      }

      // ✅ Save to Redux
      dispatch(
        setCredentials({
          user: data.user || null,
          token: data.authToken,
        })
      );

      // ✅ Close modal
      closemod[1](false);
    } catch (error) {
      console.error("Login error:", error);
      alert(error.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // ✅ Overlay closes modal on click
    <div
      className="fixed inset-0 flex items-center justify-center bg-[#131722c3] z-50"
      onClick={() => closemod[1](false)} // close when clicked outside
    >
      <div
        className="bg-gray-300 rounded-md border-2 border-white w-[90%] sm:w-[70%] md:w-[40%] p-6 relative"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {/* Close Button */}
        <button
          onClick={() => closemod[1](false)}
          className="absolute top-3 right-3 text-black font-bold text-lg"
        >
          ✕
        </button>

        <h1 className="text-center font-bold text-xl sm:text-2xl mb-6">
          Welcome to Cryptofolio!
        </h1>

        {/* Form */}
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            placeholder="Enter your email"
            className="p-2 rounded bg-[#cfcfcf] text-black"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={onChange}
              placeholder="Enter your password"
              className="p-2 w-full rounded bg-[#cfcfcf] text-black pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-2 flex items-center text-gray-700"
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>
        </form>

        {/* Switch to Signup */}
        <div className="text-center mt-4">
          <button
            onClick={() => {
              closemod[0](true);
              closemod[1](false);
            }}
            className="text-sm text-blue-600 hover:underline"
          >
            Don&apos;t have an account?
          </button>
        </div>

        {/* Login Button */}
        <div className="text-center mt-4">
          <button
            onClick={handleLogin}
            disabled={loading}
            className="bg-[#131722] text-white px-4 py-2 rounded hover:bg-[#414141] disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </div>
      </div>
    </div>
  );
}
