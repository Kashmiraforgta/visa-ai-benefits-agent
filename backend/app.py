from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/benefits', methods=['POST'])
def get_benefits():
    data = request.json
    card_number = data.get('card_number')
    region = data.get('region')
    
    # Mock logic to return benefits based on input
    # In a real app, this would query a database or external API
    
    benefits = [
        {
            "title": "5% Cashback on Dining",
            "description": f"Exclusive for {region} residents",
            "type": "Dining"
        },
        {
            "title": "Airport Lounge Access",
            "description": "Unlimited access worldwide",
            "type": "Travel"
        },
        {
            "title": "Shopping Rewards",
            "description": "Earn 2x points on all purchases",
            "type": "Shopping"
        }
    ]
    
    return jsonify({
        "status": "success",
        "benefits": benefits,
        "message": "Benefits retrieved successfully"
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
