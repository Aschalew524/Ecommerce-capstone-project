import React from "react";
import Card from "./ui/Card";
import { useAuth } from "../Contexts/AuthContext";
import { useNavigate } from "react-router-dom";

type ProductCardProps = {
  id: string;   // 👈 product ID for navigation
  image: string;
  title: string;
  description: string;
  price: string | number;
};

const ProductCard: React.FC<ProductCardProps> = ({ id, image, title, description, price }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

 const handleBuyNow = () => {
    if (user) navigate(`/product/${id}/sizecolor`); // dynamic route
    else navigate("/login");
  };

  const handlePreview = () => {
    navigate(`/product/${id}`); // 👈 go to product detail page
  };

  return (
    <Card className="w-64 rounded-2xl shadow-md bg-gray-50 hover:shadow-xl transition relative group overflow-hidden cursor-pointer">
      {/* Product Content */}
      <div className="flex flex-col items-center transition duration-300 group-hover:blur-sm z-0 p-4">
        <img 
          src={image || "https://via.placeholder.com/160x160?text=Product"} 
          alt={title} 
          className="w-40 h-40 object-contain mb-4"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/160x160?text=Product";
          }}
        />
        <h2 className="font-semibold text-lg text-black">{title}</h2>
        <p className="text-sm text-gray-600 text-center">{description}</p>
        <p className="mt-2 font-bold text-black">{price} ETB</p>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition duration-300 m-4 z-10">
        <button
          onClick={handleBuyNow}
          className="text-white w-full px-6 py-2 rounded-md font-semibold shadow bg-[#23243a] hover:bg-[#1a1b2f] transition"
        >
          Buy Now
        </button>
        <button
          onClick={handlePreview}
          className="bg-white text-[#23243a] w-full px-6 py-2 rounded-md font-semibold shadow border border-[#23243a] hover:bg-gray-100"
        >
          Preview
        </button>
      </div>
    </Card>
  );
};

export default ProductCard;
