from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.tree import DecisionTreeClassifier

app = Flask(__name__)
CORS(app)  # allow frontend to call backend

# ----- Train Dummy Crop Recommendation Model -----
# Sample dataset
data = {
    "soil": [
        "Alluvial Soil", "Alluvial Soil", "Alluvial Soil",
        "Black Soil", "Black Soil", "Black Soil",
        "Red Soil", "Red Soil", "Red Soil",
        "Sandy Soil", "Sandy Soil", "Sandy Soil"
    ],
    "farm_size": [10, 15, 20, 25, 30, 35, 12, 18, 22, 8, 14, 19],
    "budget": [100000, 150000, 200000, 250000, 300000, 350000,
               120000, 180000, 220000, 80000, 140000, 190000],
    "crop": [
        "Wheat", "Rice", "Sugarcane",
        "Cotton", "Soybean", "Groundnut",
        "Maize", "Tomato", "Millet",
        "Onion", "Barley", "Peanut"
    ],
    "roi": [
        "150%", "145%", "160%",
        "130%", "140%", "125%",
        "135%", "155%", "128%",
        "140%", "120%", "132%"
    ],
    "risk": [
        "Low", "Medium", "Medium",
        "Medium", "Low", "High",
        "Medium", "Medium", "High",
        "Low", "Medium", "High"
    ]
}

df = pd.DataFrame(data)

# Encode soil as category codes
df["soil"] = df["soil"].astype("category").cat.codes

X = df[["soil", "farm_size", "budget"]]
y = df["crop"]

# Train model
model = DecisionTreeClassifier()
model.fit(X, y)

# ----- Crop Recommendation -----
@app.route("/recommend-crops", methods=["POST"])
def recommend_crops():
    data_in = request.json
    soil = data_in.get("soil")
    farm_size = int(data_in.get("farm_size", 0))
    budget = int(data_in.get("budget", 0))

    # Encode soil type based on your dataframe categories
    soil_categories = {cat: code for code, cat in enumerate(df['soil'].astype('category').cat.categories)}
    soil_code = soil_categories.get(soil, 0)

    # Predict crop
    crop = model.predict([[soil_code, farm_size, budget]])[0]

    # Fetch ROI & Risk
    row = df[df["crop"] == crop].iloc[0]
    roi = row["roi"]
    risk = row["risk"]

    return jsonify({
        "recommendations": [
            {"name": crop, "roi": roi, "risk": risk}
        ]
    })



# ----- Disease Detection -----
from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/detect-disease", methods=["POST"])
def detect_disease():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # (Later: pass file through ML model here)
    return jsonify({
        "name": "Powdery Mildew",
        "confidence": "87%",
        "treatment": "Use sulfur-based spray and improve air circulation around plants."
    })


# ----- Marketplace -----
@app.route("/marketplace", methods=["GET"])
def marketplace():
    crops = [
        {"name": "Organic Tomatoes", "price": "₹45/kg", "quantity": "500kg", "seller": "Priya Farms"},
        {"name": "Basmati Rice", "price": "₹65/kg", "quantity": "2 tonnes", "seller": "Kumar Enterprises"}
    ]
    return jsonify(crops)

if __name__ == "__main__":
    app.run(debug=True)
