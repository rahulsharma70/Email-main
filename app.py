"""
Anagha Solution Astro - Main Flask Application
"""

from flask import Flask, render_template, request, jsonify, session
from astrology_engine import AstrologyEngine
from prediction_engine import PredictionEngine
from config import Config
import json

app = Flask(__name__)
app.config.from_object(Config)

# Initialize engines lazily to improve startup time
astro_engine = None
prediction_engine = None

def get_astro_engine():
    global astro_engine
    if astro_engine is None:
        astro_engine = AstrologyEngine()
    return astro_engine

def get_prediction_engine():
    global prediction_engine
    if prediction_engine is None:
        prediction_engine = PredictionEngine()
    return prediction_engine

@app.route('/')
def index():
    """Landing page"""
    return render_template('index.html')

@app.route('/kundli', methods=['GET', 'POST'])
def kundli():
    """Kundli generation page"""
    if request.method == 'POST':
        try:
            data = request.get_json()
            name = data.get('name')
            gender = data.get('gender', 'M')  # Default to Male if not provided
            dob = data.get('dob')
            tob = data.get('tob')
            place = data.get('place', '')
            city = data.get('city', '')
            state = data.get('state', '')
            country = data.get('country', '')
            lat = float(data.get('latitude', 0))
            lon = float(data.get('longitude', 0))
            
            # If coordinates are 0,0 or not provided, try to use defaults or geocoding
            if lat == 0 and lon == 0:
                # Default to Delhi if no coordinates
                lat = 28.6139
                lon = 77.2090
            tz = float(data.get('timezone', 5.5))
            
            # Calculate kundli
            kundli_data = get_astro_engine().calculate_kundli(name, gender, dob, tob, lat, lon, tz)
            
            # Add place information
            kundli_data['place'] = place
            kundli_data['city'] = city
            kundli_data['state'] = state
            kundli_data['country'] = country
            kundli_data['chartStyle'] = data.get('chartStyle', 'south')
            kundli_data['language'] = data.get('language', 'en')
            kundli_data['email'] = data.get('email', '')
            kundli_data['phone'] = data.get('phone', '')
            
            # Calculate Navamsa
            navamsa_data = get_astro_engine().calculate_navamsa(kundli_data)
            kundli_data['navamsa'] = navamsa_data
            
            # Generate predictions
            predictions = get_prediction_engine().generate_predictions(kundli_data)
            kundli_data['predictions'] = predictions
            
            # Store in session
            session['kundli_data'] = json.dumps(kundli_data, default=str)
            
            return jsonify({
                'success': True,
                'kundli': kundli_data
            })
        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 400
    
    return render_template('kundli.html')

@app.route('/dashboard')
def dashboard():
    """User dashboard"""
    kundli_json = session.get('kundli_data')
    if kundli_json:
        kundli_data = json.loads(kundli_json)
        return render_template('dashboard.html', kundli=kundli_data)
    return render_template('dashboard.html', kundli=None)

@app.route('/api/kundli/calculate', methods=['POST'])
def api_calculate_kundli():
    """API endpoint for kundli calculation"""
    try:
        data = request.get_json()
        name = data.get('name')
        gender = data.get('gender', 'M')  # Default to Male if not provided
        dob = data.get('dob')
        tob = data.get('tob')
        place = data.get('place', '')
        city = data.get('city', '')
        state = data.get('state', '')
        country = data.get('country', '')
        lat = float(data.get('latitude', 0))
        lon = float(data.get('longitude', 0))
        
        # If coordinates are 0,0 or not provided, try to use defaults or geocoding
        if lat == 0 and lon == 0:
            # Default to Delhi if no coordinates
            lat = 28.6139
            lon = 77.2090
        tz = float(data.get('timezone', 5.5))
        
        kundli_data = get_astro_engine().calculate_kundli(name, gender, dob, tob, lat, lon, tz)
        
        # Add place information
        kundli_data['place'] = place
        kundli_data['city'] = city
        kundli_data['state'] = state
        kundli_data['country'] = country
        kundli_data['chartStyle'] = data.get('chartStyle', 'south')
        kundli_data['language'] = data.get('language', 'en')
        kundli_data['email'] = data.get('email', '')
        kundli_data['phone'] = data.get('phone', '')
        navamsa_data = get_astro_engine().calculate_navamsa(kundli_data)
        kundli_data['navamsa'] = navamsa_data
        
        predictions = get_prediction_engine().generate_predictions(kundli_data)
        kundli_data['predictions'] = predictions
        
        return jsonify({
            'success': True,
            'data': kundli_data
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

if __name__ == '__main__':
    port = 5001  # Changed from 5000 to avoid conflicts
    print("=" * 60)
    print("  Anagha Solution Astro - Vedic Astrology Software")
    print("=" * 60)
    print(f"\nStarting server on port {port}...")
    print(f"Open your browser to: http://localhost:{port}")
    print("\nPress Ctrl+C to stop the server")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=port)

