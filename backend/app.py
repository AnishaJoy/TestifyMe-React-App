from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app) # Enable CORS for React frontend

model = pickle.load(open('model.pkl', 'rb'))

@app.route("/prediction", methods=['POST'])
def result():
    try:
        data = request.get_json()
        print("Received data:", data)
        
        # Extract features in the correct order
        # [cough, fever, sore_throat, shortness_of_breath, head_ache, contact, other]
        features = [
            int(data.get('cough', 0)),
            int(data.get('fever', 0)),
            int(data.get('sore_throat', 0)),
            int(data.get('shortness_of_breath', 0)),
            int(data.get('head_ache', 0)),
            int(data.get('test_indication_Contact_with_confirmed', 0)),
            int(data.get('test_indication_Other', 0))
        ]
        
        final = np.asarray(features)
        input_data_reshaped = final.reshape(1, -1)
        prediction = model.predict(input_data_reshaped)
        
        is_positive = int(prediction[0]) == 1
        return jsonify({
            "prediction": "Positive" if is_positive else "Negative",
            "is_positive": is_positive
        })
    except Exception as e:
        print("Error:", str(e))
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True, port=5000)
