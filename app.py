from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Ensure data directory exists
os.makedirs('data', exist_ok=True)
SAVE_FILE = 'data/saves.json'

def load_save_data():
    """Load save data from JSON file"""
    if os.path.exists(SAVE_FILE):
        try:
            with open(SAVE_FILE, 'r') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return {}
    return {}

def save_data(user_id, data):
    """Save user data to JSON file"""
    save_data = load_save_data()
    save_data[user_id] = {
        'data': data,
        'last_saved': datetime.now().isoformat()
    }
    with open(SAVE_FILE, 'w') as f:
        json.dump(save_data, f, indent=2)

@app.route('/')
def index():
    """Serve the main game page"""
    return render_template('index.html')

@app.route('/api/save', methods=['POST'])
def save_game():
    """Save game progress"""
    try:
        data = request.get_json()
        user_id = data.get('user_id', 'default')
        game_data = data.get('game_data', {})
        
        save_data(user_id, game_data)
        return jsonify({'status': 'success', 'message': 'Game saved successfully'})
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/api/load', methods=['GET'])
def load_game():
    """Load game progress"""
    try:
        user_id = request.args.get('user_id', 'default')
        save_data = load_save_data()
        
        if user_id in save_data:
            return jsonify({
                'status': 'success', 
                'game_data': save_data[user_id]['data']
            })
        else:
            return jsonify({
                'status': 'success', 
                'game_data': get_default_game_state()
            })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

def get_default_game_state():
    """Return default game state for new players"""
    return {
        'points': 0,
        'total_points': 0,
        'points_per_click': 1,
        'points_per_second': 0,
        'buildings': {
            'cursor': 0,
            'grandma': 0,
            'farm': 0,
            'mine': 0,
            'factory': 0,
            'bank': 0,
            'temple': 0,
            'wizard_tower': 0,
            'shipment': 0,
            'alchemy_lab': 0
        },
        'upgrades': [],
        'achievements': [],
        'prestige_points': 0,
        'prestige_level': 0,
        'last_save_time': datetime.now().isoformat()
    }

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get global game statistics"""
    try:
        save_data = load_save_data()
        total_players = len(save_data)
        total_points = sum(player['data'].get('total_points', 0) for player in save_data.values())
        
        return jsonify({
            'total_players': total_players,
            'total_points': total_points,
            'server_time': datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

if __name__ == '__main__':
    print("🍪 Click-It-Goin Server Starting...")
    print("📍 Server running at: http://localhost:5000")
    print("🎮 Ready to click!")
    app.run(debug=True, host='0.0.0.0', port=5000)
