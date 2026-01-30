import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart, Package, Bell, Star } from "lucide-react";
import { useAuth } from "../Contexts/AuthContext";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
}

interface ProductPreviewProps {
  product?: Product; // optional: can be passed from search
}

const ProductPreview: React.FC<ProductPreviewProps> = ({ product: propProduct }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(propProduct || null);
  const [loading, setLoading] = useState(!propProduct);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showPriceAlert, setShowPriceAlert] = useState(false);

  useEffect(() => {
    // ✅ Only fetch if no propProduct was passed AND id exists
    if (!propProduct && id) {
      const fetchProduct = async () => {
        try {
          const res = await fetch(`http://localhost:5000/api/products/${id}`);
          if (!res.ok) throw new Error("Failed to fetch product");
          const data = await res.json();
          setProduct({
            id: data._id,
            name: data.name,
            description: data.description,
            price: data.price,
            currency: data.currency || "ETB",
            image: data.image ? (data.image.startsWith("http") ? data.image : `http://localhost:5000/${data.image}`) : "https://via.placeholder.com/400x400?text=Product",
          });
        } catch (error) {
          console.error("Error fetching product:", error);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, propProduct]);

  const requireLogin = () => {
    if (!user) {
      navigate("/login");
      return false;
    }
    return true;
  };

  const handleBuyNow = () => {
  if (!product || !requireLogin()) return;
  // Navigate to SizeColorPage for this product
  navigate(`/product/${product.id}/sizecolor`);
};

 const handleAddToCart = () => {
  if (!product || !requireLogin()) return;
  // Navigate to SizeColorPage for this product
  navigate(`/product/${product.id}/sizecolor`);
};
 // Replace handleLeaveReview with this:
const handleLeaveReview = () => {
  if (!product || !requireLogin()) return;

  // Navigate to ReviewPage for this product
  navigate(`/review/${product.id}`);
};


 const handleSetPriceAlert = () => {
  if (!product || !requireLogin()) return;

  // Navigate to PriceAlertPage and pass productId via URL
  navigate(`/price-alert/${product.id}`);
};
  if (loading) return <p className="text-center p-10">Loading product...</p>;
  if (!product) return <p className="text-center p-10">Product not found.</p>;

  return (
    <div className="max-w-6xl mx-auto py-5 px-6 mt-40 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Product Image */}
        <div className="relative group">
          <div className="aspect-square bg-[#BFBCBC] rounded-2xl overflow-hidden w-120 h-100 mx-auto py-10 px-15">
            <img
              src={product.image || "https://via.placeholder.com/400x400?text=Product"}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x400?text=Product";
              }}
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Price */}
          <div className="space-y-6">
            <div className="text-2xl font-bold text-gray-900">
              {product.price} {product.currency}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleBuyNow}
                className="w-full bg-black text-white py-3 px-5 rounded-xl font-semibold text-lg hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Package size={20} />
                Buy now
              </button>

              <button
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                className="w-full bg-white border-2 border-gray-300 text-gray-800 py-3 px-5 rounded-xl font-semibold text-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                <ShoppingCart
                  size={20}
                  className={isAddingToCart ? "animate-pulse" : ""}
                />
                {isAddingToCart ? "Adding..." : "Add to cart"}
              </button>
            </div>

            {/* Review */}
            <button
              onClick={handleLeaveReview}
              className="flex items-center gap-2 text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200 group"
            >
              <Star
                size={18}
                className="group-hover:scale-110 transition-transform duration-200"
              />
              Leave review
            </button>

            {/* Price Alert */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-gray-600 mb-3">
                Want to buy when price drops?
              </p>
              <button
                onClick={handleSetPriceAlert}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  showPriceAlert
                    ? "bg-orange-500 text-white shadow-lg"
                    : "border-2 border-orange-500 text-orange-500 hover:bg-orange-50"
                }`}
              >
                <Bell
                  size={18}
                  className={showPriceAlert ? "animate-pulse" : ""}
                />
                {showPriceAlert ? "Alert set!" : "Set price alert"}
              </button>

              {showPriceAlert && (
                <div className="mt-3 p-3 bg-orange-50 rounded-lg border border-orange-200 animate-fadeIn">
                  <p className="text-sm text-orange-700">
                    You'll be notified when the price drops below{" "}
                    {product.price} {product.currency}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPreview;
