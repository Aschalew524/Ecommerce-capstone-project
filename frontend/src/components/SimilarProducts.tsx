import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  price?: number;
  currency?: string;
  image?: string;
}

interface SimilarProductsProps {
  productName: string;
}

const SimilarProducts: React.FC<SimilarProductsProps> = ({ productName }) => {
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // <-- add navigate

  useEffect(() => {
    const fetchSimilar = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ product_name: productName }),
        });

        const data = await res.json();
        if (data.similar) {
          const mapped: Product[] = data.similar.map((p: any) => ({
            id: p.product_id,
            name: p.name,
            price: p.price,
            currency: p.currency,
            image: p.image ? (p.image.startsWith("http") ? p.image : `http://localhost:5000/${p.image}`) : "https://via.placeholder.com/150",
          }));
          setSimilarProducts(mapped);
        }
      } catch (err) {
        console.error("Error fetching similar products:", err);
      } finally {
        setLoading(false);
      }
    };

    if (productName) fetchSimilar();
  }, [productName]);

  if (loading) return <p className="text-center p-6">Loading similar products...</p>;
  if (similarProducts.length === 0)
    return <p className="text-center p-6">No similar products found.</p>;

  return (
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-xl font-semibold mb-4">Recommended Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {similarProducts.map((p) => (
          <div
            key={p.id}
            className="bg-[#BFBCBC] rounded-lg shadow p-4 cursor-pointer hover:scale-105 transition-transform"
            onClick={() => navigate(`/product/${p.id}`)} // <-- navigate on click
          >
            <img
              src={p.image || "https://via.placeholder.com/150"}
              alt={p.name || "Similar product"}
              className="w-full h-40 object-cover mb-2 rounded"
              loading="lazy"
            />
            <h3 className="text-sm font-medium">{p.name}</h3>
            {p.price != null && (
              <p className="text-gray-600 text-sm">
                {p.price} {p.currency}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarProducts;
