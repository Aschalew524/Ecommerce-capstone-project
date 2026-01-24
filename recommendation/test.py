from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/recommend', methods=['POST'])
def recommend():
    print("POST received:", request.json)
    return jsonify({"status": "ok", "data": request.json})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
