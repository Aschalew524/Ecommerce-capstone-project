import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Bell, CheckCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: string | number;
  currency: string;
  image: string;
}

interface PriceAlertProps {
  product?: Product; // optional: can be passed as prop or fetched from URL
}

const PriceAlert: React.FC<PriceAlertProps> = ({ product: propProduct }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(propProduct || null);
  const [loading, setLoading] = useState(!propProduct);
  const [selectedPercentage, setSelectedPercentage] = useState<number | null>(null);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customPercentage, setCustomPercentage] = useState('');
  const [alertSet, setAlertSet] = useState(false);
  const [alertPercentage, setAlertPercentage] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (propProduct) {
      setProduct(propProduct);
      return;
    }

    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct({
          id: data._id,
          name: data.name,
          description: data.description || "",
          price: data.price,
          currency: data.currency || "ETB",
          image: data.image ? (data.image.startsWith("http") ? data.image : `http://localhost:5000/${data.image}`) : "https://via.placeholder.com/150",
        });
      } catch (err) {
        console.error("Error fetching product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, propProduct]);

  const presetPercentages = [20, 30, 50];

  const handlePresetSelection = (percentage: number) => {
    setSelectedPercentage(percentage);
    setShowCustomInput(false);
    setCustomPercentage('');
    setMessage(null);
  };

  const handleCustomToggle = () => {
    setShowCustomInput(!showCustomInput);
    setSelectedPercentage(null);
    setCustomPercentage('');
    setMessage(null);
  };

  const handleCustomPercentageChange = (value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0 && numValue <= 100) {
      setCustomPercentage(value);
      setSelectedPercentage(numValue);
    } else if (value === '') {
      setCustomPercentage('');
      setSelectedPercentage(null);
    }
  };

  const handleSetAlert = async () => {
    if (!selectedPercentage) return;

    try {
      const res = await fetch('http://localhost:5000/api/alerts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          product_id: product.id,
          desired_percent: selectedPercentage,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || 'Failed to set alert');
        return;
      }

      setAlertPercentage(selectedPercentage);
      setAlertSet(true);
      setMessage('Price alert set successfully!');

      setTimeout(() => setAlertSet(false), 3000);
    } catch (err) {
      console.error(err);
      setMessage('Server error. Try again.');
    }
  };

  const isAlertReady = selectedPercentage !== null && selectedPercentage > 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <p className="text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <p className="text-red-600">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">

        {/* Product Card at the Top */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 transition-shadow duration-300 hover:shadow-xl">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-24 h-24 object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3 whitespace-pre-line">{product.description}</p>
              <div className="text-2xl font-bold text-gray-900">{product.price} {product.currency}</div>
            </div>
          </div>
        </div>

        {/* Success Alert */}
        {alertSet && message && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-fadeIn">
            <div className="flex items-center gap-2 text-green-800">
              <CheckCircle size={20} />
              <span className="font-medium">{message} ({alertPercentage}%)</span>
            </div>
          </div>
        )}

        {/* Price Alert Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">
              Notify me when price of this product drops by:
            </h3>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                {presetPercentages.map((percentage) => (
                  <button
                    key={percentage}
                    onClick={() => handlePresetSelection(percentage)}
                    className={`px-6 py-3 rounded-lg border-2 font-medium transition-all duration-200 ${
                      selectedPercentage === percentage && !showCustomInput
                        ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-md'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    {percentage}%
                  </button>
                ))}

                <button
                  onClick={handleCustomToggle}
                  className={`px-6 py-3 rounded-lg border-2 font-medium transition-all duration-200 ${
                    showCustomInput
                      ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-md'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  Set my own drop percent
                </button>
              </div>

              {showCustomInput && (
                <div className="animate-fadeIn">
                  <label htmlFor="customPercent" className="block text-sm font-medium text-gray-700 mb-2">
                    Drop percent
                  </label>
                  <div className="relative">
                    <input
                      id="customPercent"
                      type="number"
                      min="1"
                      max="100"
                      value={customPercentage}
                      onChange={(e) => handleCustomPercentageChange(e.target.value)}
                      placeholder="Enter percentage (1-100)"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:ring-0 transition-colors duration-200"
                    />
                    <span className="absolute right-4 top-3 text-gray-500">%</span>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleSetAlert}
              disabled={!isAlertReady}
              className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold transition-all duration-200 ${
                isAlertReady
                  ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Bell size={20} />
              Set price alert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceAlert;
