#!/bin/bash

echo "Setting up Anagha Solution Astro..."

# Create virtual environment (optional but recommended)
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Create ephemeris directory
mkdir -p ephemeris

echo ""
echo "Setup complete!"
echo ""
echo "Note: For extended date ranges, you may need to download Swiss Ephemeris files"
echo "from https://www.astro.com/swisseph/swephinfo_e.htm and place them in the 'ephemeris' folder"
echo ""
echo "To run the application:"
echo "  source venv/bin/activate  # if using virtual environment"
echo "  python app.py"
echo ""

