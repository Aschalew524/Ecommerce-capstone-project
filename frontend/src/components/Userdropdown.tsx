import React, { useRef, useEffect } from "react";
import { User, LogOut } from "lucide-react";

interface DropdownProps {
  onClose: () => void;
  onProfile: () => void;
  onLogout: () => void;
}

const Dropdown: React.FC<DropdownProps> = ({ onClose, onProfile, onLogout }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
    >
      <button
        onClick={onProfile}
        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <User className="w-4 h-4 mr-3 text-gray-500" />
        Profile
      </button>

      <div className="border-t border-gray-100 my-1" />

      <button
        onClick={onLogout}
        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
      >
        <LogOut className="w-4 h-4 mr-3 text-red-500" />
        Log out
      </button>
    </div>
  );
};

export default Dropdown;
