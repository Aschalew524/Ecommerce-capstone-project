// UserProfile.tsx
import React, { useRef, useState } from "react";
import { LogOut, Edit3 } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface UserProfileProps {
  onEdit?: () => void;
  onLogout?: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onEdit, onLogout }) => {
  const { user, logout, isLoading, setUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  if (isLoading) {
    return (
      <div className="p-8 w-full max-w-sm mx-auto text-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  const name = user?.name || "Guest";
  const email = user?.email || "guest@example.com";
  const avatarUrl =
    user?.avatar ||
    "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop";

  const handleLogout = () => {
    if (onLogout) onLogout();
    else {
      logout();
      navigate("/login");
    }
  };

  const handleEditClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
    if (onEdit) onEdit();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      setUploading(true);
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/auth/avatar", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      // Update user in context
      setUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, avatar: data.avatar };
        localStorage.setItem("user", JSON.stringify(updated)); // sync with localStorage
        return updated;
      });
    } catch (err) {
      console.error("Avatar upload error:", err);
      alert("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm mx-auto">
      {/* Profile Picture with Edit */}
      <div className="relative w-32 h-32 mx-auto mb-8 hover:shadow-lg transition-shadow">
        <img
          src={avatarUrl}
          alt={name}
          className={`w-full h-full rounded-full object-cover border-4 border-gray-100 ${
            uploading ? "opacity-50" : ""
          }`}
        />
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        <button
          onClick={handleEditClick}
          className="absolute bottom-2 right-2 w-8 h-8 bg-purple-500 hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg"
        >
          <Edit3 size={14} className="text-white" />
        </button>
      </div>

      {/* User Info */}
      <div className="space-y-6">
        <div className="border-b border-gray-200 pb-3">
          <label className="text-sm font-medium text-gray-600 block mb-1">
            Name
          </label>
          <p className="text-lg font-medium text-gray-900">{name}</p>
        </div>

        <div className="border-b border-gray-200 pb-3">
          <label className="text-sm font-medium text-gray-600 block mb-1">
            Email
          </label>
          <p className="text-lg text-gray-700">{email}</p>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="w-full mt-8 flex items-center justify-center gap-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50 py-3 px-4 rounded-lg transition-all duration-200 font-medium"
      >
        <LogOut size={18} />
        Log out
      </button>
    </div>
  );
};

export default UserProfile;
