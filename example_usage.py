"""
Example usage of Anagha Solution Astro
This demonstrates how to use the astrology engine programmatically
"""

from astrology_engine import AstrologyEngine
from prediction_engine import PredictionEngine
import json

def example_kundli_calculation():
    """Example: Calculate a complete kundli"""
    
    # Initialize engines
    astro_engine = AstrologyEngine()
    prediction_engine = PredictionEngine()
    
    # Example birth details
    name = "John Doe"
    gender = "M"  # M for Male, F for Female
    dob = "15/05/1990"  # DD/MM/YYYY
    tob = "10:30:00"    # HH:MM:SS
    latitude = 28.6139  # Delhi, India
    longitude = 77.2090
    timezone = 5.5      # IST (UTC+5:30)
    
    print("Calculating Kundli...")
    print(f"Name: {name}")
    print(f"Gender: {gender}")
    print(f"DOB: {dob}, TOB: {tob}")
    print(f"Location: {latitude}, {longitude}")
    print("-" * 50)
    
    # Calculate kundli
    kundli = astro_engine.calculate_kundli(name, gender, dob, tob, latitude, longitude, timezone)
    
    # Calculate Navamsa
    navamsa = astro_engine.calculate_navamsa(kundli)
    kundli['navamsa'] = navamsa
    
    # Generate predictions
    predictions = prediction_engine.generate_predictions(kundli)
    kundli['predictions'] = predictions
    
    # Display results
    print("\n=== KUNDLI RESULTS ===\n")
    print(f"Lagna: {kundli['lagna']['sign_name']} ({kundli['lagna']['degree']:.2f}°)")
    print(f"Birth Nakshatra: {kundli['lagna']['nakshatra']} (Pada {kundli['lagna']['pada']})")
    print(f"\nCurrent Dasha: {kundli['dasha']['current_mahadasha']} / {kundli['dasha']['current_antardasha']}")
    print(f"Dasha Period: {kundli['dasha']['mahadasha_start']} to {kundli['dasha']['mahadasha_end']}")
    
    print("\n=== PLANETARY POSITIONS ===\n")
    for planet, data in kundli['planets'].items():
        print(f"{planet:10} | {data['sign_name']:12} | {data['degree']:6.2f}° | House {data['house']:2} | {data['nakshatra']}")
    
    print("\n=== PREDICTIONS ===\n")
    print(f"Basic Profile: {predictions['basic_profile']['summary']}")
    print(f"\nCareer: {predictions['life_areas']['career']}")
    print(f"Marriage: {predictions['life_areas']['marriage']}")
    
    # Save to JSON file
    with open('example_kundli.json', 'w') as f:
        json.dump(kundli, f, indent=2, default=str)
    
    print("\n\nKundli data saved to 'example_kundli.json'")
    
    return kundli

if __name__ == "__main__":
    try:
        example_kundli_calculation()
    except Exception as e:
        print(f"Error: {e}")
        print("\nMake sure you have installed all dependencies:")
        print("  pip install -r requirements.txt")

