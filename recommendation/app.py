import pickle
import neattext.functions as nfx
from sklearn.metrics.pairwise import cosine_similarity
from pymongo import MongoClient
from flask import Flask, request, jsonify
import os
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)

# ======================
# Load TF-IDF Vectorizer at startup
# ======================
try:
    with open('tfidf_vectorizer.pkl', 'rb') as f:
        tfidfvect = pickle.load(f)
    print("TF-IDF vectorizer loaded successfully.")
except Exception as e:
    print("Error loading TF-IDF vectorizer:", e)
    tfidfvect = None

# ======================
# MongoDB Connection at startup
# ======================
try:
    mongo_uri = os.environ.get("MONGO_URI")
    if not mongo_uri:
        raise ValueError("MONGO_URI not set in environment variables")
    client = MongoClient(mongo_uri)
    db = client["E-commerce"]
    products_col = db["products"]
    print("MongoDB connected successfully.")
except Exception as e:
    print("Error connecting to MongoDB:", e)
    products_col = None

# ======================
# Helper functions
# ======================
def process_desc(desc):
    if not desc:
        return ""
    desc = nfx.remove_stopwords(desc)
    desc = nfx.remove_special_characters(desc)
    return desc

def vectorize(desc):
    if tfidfvect is None:
        raise ValueError("TF-IDF vectorizer not loaded")
    return tfidfvect.transform([process_desc(desc)])

def compare(prod1, prod2):
    try:
        return cosine_similarity(vectorize(prod1), vectorize(prod2))[0][0]
    except Exception as e:
        print("Error computing similarity:", e)
        return 0.0

def get_all_products():
    if products_col is None:
        return []
    try:
        return list(products_col.find({}, {"_id": 1, "name": 1, "description": 1, "price": 1, "image": 1}))
    except Exception as e:
        print("Error fetching products from MongoDB:", e)
        return []

# ======================
# Flask Routes
# ======================
@app.route('/recommend', methods=['POST'])
def recommend():
    if tfidfvect is None or products_col is None:
        return jsonify({'error': 'Recommendation service unavailable'}), 500

    data = request.get_json()
    if not data or 'product_name' not in data:
        return jsonify({'error': 'Product name is required'}), 400

    product_name = data['product_name'].strip()
    if not product_name:
        return jsonify({'error': 'Product name is empty'}), 400

    products = get_all_products()
    if not products:
        return jsonify({'error': 'No products found in database'}), 404

    target = next((p for p in products if p.get("name", "").lower() == product_name.lower()), None)
    if not target:
        return jsonify({'error': f'Product "{product_name}" not found'}), 404

    scores = []
    for prod in products:
        if prod["_id"] == target["_id"]:
            continue
        score = compare(target.get("description", ""), prod.get("description", ""))
        scores.append({
            "product_id": str(prod["_id"]),
            "name": prod.get("name", ""),
            "score": float(score),
            "price": prod.get("price", None),
            "currency": "ETB",
            "image": prod.get("image", None)
        })

    scores = sorted(scores, key=lambda x: x["score"], reverse=True)

    result = {
        "similar": scores[:4]
    }

    return jsonify(result)

# ======================
# Run Flask
# ======================
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000, debug=True)
