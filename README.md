# Anagha Solution Astro - Vedic Astrology Software

A comprehensive Vedic astrology application with beautiful professional UI, featuring:

- Complete Kundli generation with Rashi and Navamsa charts
- Vimshottari Dasha calculations and timeline
- Nakshatra analysis
- Detailed predictions for all life areas
- Beautiful chart visualizations

## Installation

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Download Swiss Ephemeris files (required for calculations):
   - Download from: https://www.astro.com/swisseph/swephinfo_e.htm
   - Extract the ephemeris files to an `ephemeris` folder in the project root
   - Or the library will use built-in ephemeris if available

3. Run the application:
```bash
python app.py
```

4. Open your browser to `http://localhost:5001`

## Note on Ephemeris Files

The Swiss Ephemeris library requires ephemeris data files for accurate calculations. The `pyswisseph` package includes basic ephemeris data, but for extended date ranges, you may need to download additional files from the Swiss Ephemeris website.

## Features

- **Kundli Generation**: Complete birth chart with all planetary positions
- **Dasha Timeline**: Vimshottari Mahadasha and Antardasha calculations
- **Nakshatra Analysis**: Detailed nakshatra information for all planets
- **Chart Visualization**: North Indian and South Indian style charts
- **Predictions**: Comprehensive predictions for career, marriage, health, finance, etc.

