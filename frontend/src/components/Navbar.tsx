// Navbar.tsx
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search } from "lucide-react";
import { useAuth } from "../Contexts/AuthContext";
import { useCart } from "../Contexts/CartContext";

// import Logo from "../assets/logo.png";
const Logo = "https://via.placeholder.com/150x50?text=QuickBuy";
import Dropdown from "./Userdropdown";
import UserProfile from "./UserProfile";

interface NavbarProps {
  variant?: "landing" | "dashboard";
}

const Navbar: React.FC<NavbarProps> = ({ variant = "landing" }) => {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { cartItems } = useCart();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setShowProfile(false);
    navigate("/login");
  };

  const getAvatarUrl = (avatar?: string) =>
    avatar
      ? avatar.startsWith("http")
        ? avatar
        : `http://localhost:5000/${avatar}`
      : undefined;

  const handleSearch = () => {
    const query = searchQuery.trim();
    if (query) navigate(`/search/${encodeURIComponent(query)}`);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 md:px-8 lg:px-24 py-4 bg-white/95 backdrop-blur-sm shadow-sm">
        <Link to="/" className="flex-shrink-0">
          <img src={Logo} alt="QuickBuy Logo" className="h-10 w-auto" />
        </Link>

        <div className="flex items-center gap-x-4 md:gap-x-8 lg:gap-x-12 bg-[#171931] px-4 md:px-6 lg:px-8 py-2 rounded-2xl">
          <NavLink
            to={variant === "dashboard" ? "/dashboard" : "/"}
            className={({ isActive }) =>
              `font-medium hover:text-gray-300 ${
                isActive ? "text-white opacity-50" : "text-white"
              }`
            }
          >
            Home
          </NavLink>

          {/* Search Box */}
          <div className="flex items-center bg-white border border-gray-300 rounded-2xl px-3 md:px-4 py-1 shadow-inner">
            <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-transparent outline-none w-48 md:w-64 lg:w-72 text-sm ml-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>

          {/* Landing Auth Links */}
          {variant === "landing" && user === null && !isLoading && (
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-white">
                Sign in
              </Link>
             <NavLink
  to="/about"
  className={({ isActive }) =>
    `text-sm font-medium text-white ${isActive ? "opacity-50" : "opacity-100"}`
  }
>
  About us
</NavLink>
            </div>
          )}

          {variant === "landing" && (isLoading || user === undefined) && (
            <div className="flex items-center gap-6">
              <span className="text-white text-sm opacity-75">Loading...</span>
            </div>
          )}

          {/* Dashboard Links */}
          {variant === "dashboard" && (
            <div className="flex items-center gap-10 relative">
              {/* Cart */}
<NavLink
  to="/cart"
  className={({ isActive }) =>
    `flex items-center gap-x-2 relative ${
      isActive ? "opacity-50" : "opacity-100"
    }`
  }
>
  <button className="relative flex items-center gap-2">
    <ShoppingCart className="w-6 h-6 text-white" />
    
    {/* Cart badge */}
    {cartItems.length > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
        {cartItems.length}
      </span>
    )}
  </button>
  <p className="text-sm font-medium text-white">Cart</p>
</NavLink>


              {/* User Avatar / Dropdown */}
              <div
                className="relative flex items-center gap-2 cursor-pointer"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {isLoading ? (
                  <span className="text-sm font-medium text-white">
                    Loading...
                  </span>
                ) : getAvatarUrl(user?.avatar) ? (
                  <img
                    src={getAvatarUrl(user?.avatar)}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8 text-white rounded-full bg-gray-400 p-1" />
                )}

                {!isLoading && (
                  <span className="text-sm font-medium text-white">
                    {user ? user.name : "Guest"}
                  </span>
                )}

                {dropdownOpen && !isLoading && (
                  <Dropdown
                    onClose={() => setDropdownOpen(false)}
                    onProfile={() => {
                      setShowProfile(true);
                      setDropdownOpen(false);
                    }}
                    onLogout={handleLogout}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Profile Modal */}
      {showProfile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30"
          onClick={() => setShowProfile(false)}
        >
          <div
            className="relative w-full max-w-sm p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-lg font-bold"
              onClick={() => setShowProfile(false)}
            >
              ✕
            </button>
            <UserProfile onLogout={handleLogout} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
