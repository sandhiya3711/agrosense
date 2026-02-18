from flask import Flask, jsonify, request
from flask_cors import CORS
import random
import time

app = Flask(__name__)
# Allow requests from the React frontend (usually running on port 5173 or 3000)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# ---- Mock Data & Services ----
def simulate_weather():
    """Simulates real-time weather data."""
    conditions = ['sunny', 'cloudy', 'rainy', 'stormy']
    return {
        "city": "Pune, India",
        "temperature": random.randint(25, 35),
        "condition": random.choice(conditions),
        "humidity": random.randint(40, 80),
        "wind_speed": random.randint(5, 20),
        "rain_probability": random.randint(0, 50)
    }

def predict_crop(data):
    """Simulates a crop recommendation model."""
    # Simple logic for demo purposes based on N, P, K
    try:
        n = float(data.get('n', 0))
        p = float(data.get('p', 0))
        k = float(data.get('k', 0))
        
        if n > 100:
            return "Cotton", "High Nitrogen required. Good market value."
        elif p > 50:
            return "Rice", "Phosphorus rich soil is great for paddy."
        elif k > 50:
            return "Wheat", "Potassium levels are optimal for wheat."
        else:
            return "Maize", "Balanced nutrient profile suitable for Maize."
    except:
        return "Unknown", "Insufficient data."

# ---- API Endpoints ----

@app.route('/api/weather', methods=['GET'])
def get_weather():
    data = simulate_weather()
    return jsonify(data)

@app.route('/api/crop-recommendation', methods=['POST'])
def recommend_crop():
    time.sleep(1.5) # Simulate processing delay
    data = request.json
    crop, reason = predict_crop(data)
    
    return jsonify({
        "recommended_crop": crop,
        "confidence": f"{random.randint(85, 99)}%",
        "reason": reason
    })

@app.route('/api/disease-detection', methods=['POST'])
def detect_disease():
    time.sleep(2) # Simulate heavy model processing
    
    # In a real app, we would process the image here
    # file = request.files.get('image')
    
    diseases = [
        {"name": "Early Blight", "treatment": ["Apply copper fungicide", "Prune infected leaves"]},
        {"name": "Late Blight", "treatment": ["Use Mancozeb spray", "Improve drainage"]},
        {"name": "Healthy", "treatment": ["Continue regular care", "Monitor for pests"]}
    ]
    
    result = random.choice(diseases)
    
    return jsonify({
        "disease": result["name"],
        "confidence": f"{random.randint(88, 98)}%",
        "severity": "Moderate" if result["name"] != "Healthy" else "None",
        "treatment": result["treatment"]
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
