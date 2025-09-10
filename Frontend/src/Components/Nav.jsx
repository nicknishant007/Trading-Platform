import { Link, useNavigate } from "react-router-dom";
import { Globe, Menu, ChartNoAxesCombined } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../slices/authSlice"; // ✅ use logout from authSlice

export default function Nav({ open }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Get auth state from Redux
  const { user, token, isAuthenticated } = useSelector((state) => state.auth);

  const [mobileMenu, setMobileMenu] = useState(false);

  const handleDashboard = async () => {
    try {
      const response = await fetch(
        "https://cryptofolio-backstack-aiwo.onrender.com/dashboard/dashboard",
        {
          method: "POST",
          body: JSON.stringify({ Token: token }), // ✅ token comes from authSlice
          headers: { "Content-type": "application/json" },
        }
      );

      const json = await response.json();
      navigate("/dashboard", { state: { id: json.id } });
    } catch (error) {
      console.error("Dashboard fetch failed", error);
    }
  };

  const handleLogout = () => {
    dispatch(logout()); // ✅ clear Redux auth state + localStorage
    navigate("/");
  };

  return (
    <header className="fixed w-full z-50 bg-gradient-to-b from-gray-900 to-gray-800 backdrop-blur-md shadow-md">
      <div className="h-16 flex items-center justify-between px-4 ">
        
        {/* ✅ Left: Logo */}
        <div className="flex items-center gap-2">
          <ChartNoAxesCombined size={28} className="text-blue-400" />
          <Link
            to="/"
            className="text-xl font-bold tracking-wide text-white hover:text-blue-500 transition"
          >
            CryptoFolio
          </Link>
        </div>

        {/* ✅ Center: Menu */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {["What We Offer ▼", "Strategies", "Gold", "Legend", "Learn", "Support"].map(
            (item) => (
              <span
                key={item}
                className="cursor-pointer text-gray-300 hover:text-blue-400 transition"
              >
                {item}
              </span>
            )
          )}
        </nav>

        {/* ✅ Right: Actions */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-gray-300 hover:text-white transition">
            <Globe size={18} /> <span className="hidden sm:inline">IN</span>
          </button>

          {!isAuthenticated ? (
            <>
              <Link to="/login" 
                className="px-5 py-2 rounded-full border border-gray-300 text-blue-400 hover:bg-blue-400 hover:text-black transition font-medium"
              >
                Log in
              </Link>
              <Link to="/signup"
                className="px-5 py-2 rounded-full bg-blue-400 text-black font-semibold hover:bg-black hover:text-blue-400 transition"
              >
                Sign up
            </Link>
            </>
          ) : (
            <>
              <button
                onClick={handleDashboard}
                className="px-5 py-2 rounded-full border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black transition font-medium"
              >
                Dashboard
              </button>
              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-full bg-lime-400 text-black font-semibold hover:bg-lime-300 transition"
              >
                Sign out
              </button>
            </>
          )}

          {/* ✅ Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* ✅ Mobile Dropdown */}
      {mobileMenu && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-lg text-gray-300 flex flex-col px-6 py-4 space-y-4">
          {["What We Offer ▼", "Strategies", "Gold", "Legend", "Learn", "Support"].map(
            (item) => (
              <span
                key={item}
                className="cursor-pointer hover:text-blue-800 transition"
              >
                {item}
              </span>
            )
          )}
        </div>
      )}
    </header>
  );
}
