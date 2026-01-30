import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart, CreditCard, CheckCircle } from "lucide-react";
import { useAuth } from "../Contexts/AuthContext";

interface Color {
  name: string;
  value: string;
  hex: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  sizes: string[];
  colors: Color[];
}

interface ProductSelection {
  productId: string;
  size: string;
  color: string;
}

const SizeColor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("orange");
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");

        const data = await res.json();
        const mappedProduct: Product = {
          id: data._id,
          name: data.name,
          description: data.description,
          price: data.price,
          currency: data.currency || "ETB",
          imageUrl: data.image ? (data.image.startsWith("http") ? data.image : `http://localhost:5000/${data.image}`) : "https://via.placeholder.com/400x400?text=Product",
          sizes: data.sizes || [],
          colors: data.colors || [],
        };

        setProduct(mappedProduct);
        setSelectedSize(mappedProduct.sizes[0] || "");
        setSelectedColor(mappedProduct.colors[0]?.value || "orange");
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const getSelection = (): ProductSelection => ({
    productId: product!.id,
    size: selectedSize,
    color: selectedColor,
  });

  const handleAddToCartClick = async () => {
    if (!user?.token) {
      setErrorMessage("You are not logged in! Please log in first.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ productId: product!.id, quantity: 1 }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.message || "Failed to add to cart");
        return;
      }

      setSuccessMessage("Successfully added to cart!");
      setErrorMessage(null);

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setErrorMessage("Server error. Try again.");
    }
  };

  if (loading) return <p className="text-center p-10">Loading product...</p>;
  if (!product) return <p className="text-center p-10">Product not found</p>;

  const selectedColorObj = product.colors.find((c) => c.value === selectedColor);

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-8">
        {/* Product Header */}
        <div className="flex gap-8 mb-8">
          <div className="flex-shrink-0">
            <div className="w-32 h-32 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            <div className="space-y-1">
              {product.description.split("\n").map((line, index) => (
                <p key={index} className="text-gray-600">
                  {line}
                </p>
              ))}
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {product.price.toFixed(2)} {product.currency}
            </div>
          </div>
        </div>

        {/* Success / Error Alert */}
        {successMessage && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800 animate-fadeIn">
            <CheckCircle size={20} />
            <span className="font-medium">{successMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 animate-fadeIn">
            {errorMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Selection Options */}
          <div className="space-y-6">
            {/* Size Selector */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-900">Size</h3>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
                      selectedSize === size
                        ? "border-orange-400 bg-orange-400 text-white shadow-md"
                        : "border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:shadow-sm"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-900">Color</h3>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-8 h-8 rounded-lg transition-all duration-200 relative ${
                      selectedColor === color.value ? "ring-2 ring-orange-400 ring-offset-2 scale-110" : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 lg:self-end">
            <button
              onClick={() => {
                if (user) navigate("/shipping");
                else navigate("/login");
              }}
              className="w-full bg-black text-white py-4 px-6 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              <CreditCard className="w-5 h-5" />
              Buy now
            </button>

            <button
              onClick={handleAddToCartClick}
              className="w-full bg-gray-100 text-gray-900 py-4 px-6 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors duration-200 border border-gray-200"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to cart
            </button>
          </div>
        </div>

        {/* Selection Summary */}
        {selectedSize && selectedColorObj && (
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-600">
              Selected: Size {selectedSize}, {selectedColorObj.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SizeColor;
