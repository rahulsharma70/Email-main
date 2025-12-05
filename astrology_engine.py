"""
Core Vedic Astrology Calculation Engine
Handles all planetary positions, houses, nakshatras, and dashas
"""

import swisseph as swe
from datetime import datetime, timedelta
import math
from typing import Dict, List, Tuple, Optional

# Nakshatra names and lords
NAKSHATRAS = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshta",
    "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
]

NAKSHATRA_LORDS = [
    "Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu",
    "Jupiter", "Saturn", "Mercury", "Ketu", "Venus", "Sun",
    "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury",
    "Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu",
    "Jupiter", "Saturn", "Mercury"
]

# Planet names
PLANETS = {
    swe.SUN: "Sun",
    swe.MOON: "Moon",
    swe.MARS: "Mars",
    swe.MERCURY: "Mercury",
    swe.JUPITER: "Jupiter",
    swe.VENUS: "Venus",
    swe.SATURN: "Saturn",
    swe.TRUE_NODE: "Rahu",
    swe.TRUE_NODE + 1: "Ketu"
}

# Signs
SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

# Dasha sequence (Vimshottari)
DASHA_SEQUENCE = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
DASHA_YEARS = {"Ketu": 7, "Venus": 20, "Sun": 6, "Moon": 10, "Mars": 7, 
               "Rahu": 18, "Jupiter": 16, "Saturn": 19, "Mercury": 17}


class AstrologyEngine:
    def __init__(self):
        # Try to set ephemeris path, but continue if not found
        # This is done lazily to avoid slow startup
        try:
            swe.set_ephe_path('./ephemeris')
        except:
            try:
                swe.set_ephe_path('')
            except:
                pass
        # Use Lahiri ayanamsa (most common in India)
        swe.set_sid_mode(swe.SIDM_LAHIRI)
    
    def calculate_kundli(self, name: str, gender: str, dob: str, tob: str, lat: float, lon: float, tz: float = 5.5) -> Dict:
        """
        Calculate complete kundli
        
        Args:
            name: Name of person
            gender: Gender (M for Male, F for Female)
            dob: Date of birth (DD/MM/YYYY)
            tob: Time of birth (HH:MM:SS)
            lat: Latitude
            lon: Longitude
            tz: Timezone offset from UTC
        """
        # Parse date and time
        day, month, year = map(int, dob.split('/'))
        hour, minute, second = map(int, tob.split(':'))
        
        # Convert to UTC Julian day
        jd = swe.julday(year, month, day, hour + minute/60.0 + second/3600.0 - tz, swe.GREG_CAL)
        
        # Calculate lagna (ascendant)
        lagna_longitude = swe.houses(jd, lat, lon, b'P')[1][0]  # Placidus house system
        
        # Get planetary positions
        planets_data = {}
        for planet_id, planet_name in PLANETS.items():
            if planet_id == swe.TRUE_NODE + 1:  # Ketu
                # Ketu is 180 degrees from Rahu
                rahu_pos = swe.calc_ut(jd, swe.TRUE_NODE, swe.FLG_SWIEPH)[0][0]
                longitude = (rahu_pos + 180) % 360
                speed = 0
            else:
                result = swe.calc_ut(jd, planet_id, swe.FLG_SWIEPH)
                longitude = result[0][0]
                speed = result[0][1]
            
            sign, degree, nakshatra, pada = self._get_sign_nakshatra(longitude)
            
            planets_data[planet_name] = {
                "longitude": longitude,
                "sign": sign,
                "sign_name": SIGNS[sign],
                "degree": degree,
                "nakshatra": NAKSHATRAS[nakshatra],
                "nakshatra_lord": NAKSHATRA_LORDS[nakshatra],
                "pada": pada,
                "speed": speed,
                "house": self._get_house(lagna_longitude, longitude)
            }
        
        # Calculate lagna details
        lagna_sign, lagna_degree, lagna_nakshatra, lagna_pada = self._get_sign_nakshatra(lagna_longitude)
        
        # Calculate houses
        houses = self._calculate_houses(jd, lat, lon, lagna_longitude)
        
        # Calculate dasha
        moon_longitude = planets_data["Moon"]["longitude"]
        dasha_info = self._calculate_dasha(moon_longitude, year, month, day)
        
        return {
            "name": name,
            "gender": gender,
            "gender_display": "Male" if gender.upper() == "M" else "Female",
            "dob": dob,
            "tob": tob,
            "latitude": lat,
            "longitude": lon,
            "place": f"Lat: {lat}, Lon: {lon}",
            "lagna": {
                "longitude": lagna_longitude,
                "sign": lagna_sign,
                "sign_name": SIGNS[lagna_sign],
                "degree": lagna_degree,
                "nakshatra": NAKSHATRAS[lagna_nakshatra],
                "nakshatra_lord": NAKSHATRA_LORDS[lagna_nakshatra],
                "pada": lagna_pada
            },
            "planets": planets_data,
            "houses": houses,
            "dasha": dasha_info
        }
    
    def _get_sign_nakshatra(self, longitude: float) -> Tuple[int, float, int, int]:
        """Get sign, degree, nakshatra, and pada from longitude"""
        sign = int(longitude / 30)
        degree = longitude % 30
        
        # Nakshatra (each is 13.333... degrees)
        nakshatra = int(longitude / (360 / 27))
        # Pada (each nakshatra has 4 padas, each pada is 3.333... degrees)
        pada = int((longitude % (360 / 27)) / (360 / 108)) + 1
        
        return sign, round(degree, 2), nakshatra, pada
    
    def _get_house(self, lagna_longitude: float, planet_longitude: float) -> int:
        """Calculate house number (1-12) for a planet"""
        diff = (planet_longitude - lagna_longitude) % 360
        house = int(diff / 30) + 1
        return house
    
    def _calculate_houses(self, jd: float, lat: float, lon: float, lagna_longitude: float) -> Dict:
        """Calculate house cusps"""
        houses_data = {}
        for i in range(1, 13):
            house_longitude = (lagna_longitude + (i - 1) * 30) % 360
            sign, degree, nakshatra, pada = self._get_sign_nakshatra(house_longitude)
            houses_data[i] = {
                "longitude": house_longitude,
                "sign": sign,
                "sign_name": SIGNS[sign],
                "degree": degree
            }
        return houses_data
    
    def _calculate_dasha(self, moon_longitude: float, year: int, month: int, day: int) -> Dict:
        """Calculate Vimshottari Dasha"""
        # Find which nakshatra the moon is in
        nakshatra = int(moon_longitude / (360 / 27))
        nakshatra_lord = NAKSHATRA_LORDS[nakshatra]
        
        # Find starting dasha
        dasha_start_idx = DASHA_SEQUENCE.index(nakshatra_lord)
        
        # Calculate how much of the nakshatra has passed
        nakshatra_start = nakshatra * (360 / 27)
        nakshatra_progress = (moon_longitude - nakshatra_start) / (360 / 27)
        
        # Calculate birth date in days from epoch
        birth_date = datetime(year, month, day)
        epoch_date = datetime(1900, 1, 1)
        days_from_epoch = (birth_date - epoch_date).days
        
        # Calculate dasha start date (going back)
        total_dasha_years = sum(DASHA_YEARS.values())
        dasha_cycle_start = days_from_epoch - (nakshatra_progress * DASHA_YEARS[nakshatra_lord] * 365.25)
        
        # Calculate current dasha
        today = datetime.now()
        days_since_birth = (today - birth_date).days
        total_days_in_cycle = total_dasha_years * 365.25
        cycle_position = (days_since_birth % total_days_in_cycle) / 365.25
        
        # Find current mahadasha
        cumulative = 0
        current_mahadasha = None
        mahadasha_start_days = 0
        
        for i in range(9):
            dasha_name = DASHA_SEQUENCE[(dasha_start_idx + i) % 9]
            if cumulative <= cycle_position < cumulative + DASHA_YEARS[dasha_name]:
                current_mahadasha = dasha_name
                mahadasha_start_days = cumulative * 365.25
                break
            cumulative += DASHA_YEARS[dasha_name]
        
        # Calculate antardasha
        mahadasha_progress = (cycle_position - mahadasha_start_days / 365.25) / DASHA_YEARS[current_mahadasha]
        antardasha_cumulative = 0
        current_antardasha = None
        
        antardasha_start_idx = DASHA_SEQUENCE.index(current_mahadasha)
        for i in range(9):
            antardasha_name = DASHA_SEQUENCE[(antardasha_start_idx + i) % 9]
            antardasha_years = (DASHA_YEARS[antardasha_name] / total_dasha_years) * DASHA_YEARS[current_mahadasha]
            if antardasha_cumulative <= mahadasha_progress < antardasha_cumulative + (antardasha_years / DASHA_YEARS[current_mahadasha]):
                current_antardasha = antardasha_name
                break
            antardasha_cumulative += antardasha_years / DASHA_YEARS[current_mahadasha]
        
        # Calculate dates
        mahadasha_start_date = birth_date + timedelta(days=mahadasha_start_days)
        mahadasha_end_date = mahadasha_start_date + timedelta(days=DASHA_YEARS[current_mahadasha] * 365.25)
        
        antardasha_start_days = mahadasha_start_days + (antardasha_cumulative * DASHA_YEARS[current_mahadasha] * 365.25)
        antardasha_start_date = birth_date + timedelta(days=antardasha_start_days)
        antardasha_years = (DASHA_YEARS[current_antardasha] / total_dasha_years) * DASHA_YEARS[current_mahadasha]
        antardasha_end_date = antardasha_start_date + timedelta(days=antardasha_years * 365.25)
        
        # Generate full dasha timeline
        timeline = self._generate_dasha_timeline(birth_date, dasha_start_idx, nakshatra_progress)
        
        return {
            "current_mahadasha": current_mahadasha,
            "current_antardasha": current_antardasha,
            "mahadasha_start": mahadasha_start_date.strftime("%d/%m/%Y"),
            "mahadasha_end": mahadasha_end_date.strftime("%d/%m/%Y"),
            "antardasha_start": antardasha_start_date.strftime("%d/%m/%Y"),
            "antardasha_end": antardasha_end_date.strftime("%d/%m/%Y"),
            "timeline": timeline
        }
    
    def _generate_dasha_timeline(self, birth_date: datetime, start_idx: int, progress: float) -> List[Dict]:
        """Generate complete dasha timeline"""
        timeline = []
        current_date = birth_date
        
        # Start from birth dasha
        total_dasha_years = sum(DASHA_YEARS.values())
        first_dasha = DASHA_SEQUENCE[start_idx]
        remaining_years = DASHA_YEARS[first_dasha] * (1 - progress)
        
        timeline.append({
            "mahadasha": first_dasha,
            "start_date": birth_date.strftime("%d/%m/%Y"),
            "end_date": (birth_date + timedelta(days=remaining_years * 365.25)).strftime("%d/%m/%Y"),
            "years": round(remaining_years, 2)
        })
        
        current_date = current_date + timedelta(days=remaining_years * 365.25)
        
        # Add remaining dashas
        for i in range(1, 9):
            dasha_name = DASHA_SEQUENCE[(start_idx + i) % 9]
            years = DASHA_YEARS[dasha_name]
            timeline.append({
                "mahadasha": dasha_name,
                "start_date": current_date.strftime("%d/%m/%Y"),
                "end_date": (current_date + timedelta(days=years * 365.25)).strftime("%d/%m/%Y"),
                "years": years
            })
            current_date = current_date + timedelta(days=years * 365.25)
        
        return timeline
    
    def calculate_navamsa(self, kundli_data: Dict) -> Dict:
        """Calculate Navamsa (D9) chart"""
        navamsa_data = {}
        
        for planet_name, planet_data in kundli_data["planets"].items():
            longitude = planet_data["longitude"]
            # Navamsa is 9th division
            navamsa_longitude = (longitude * 9) % 360
            sign, degree, nakshatra, pada = self._get_sign_nakshatra(navamsa_longitude)
            
            navamsa_data[planet_name] = {
                "longitude": navamsa_longitude,
                "sign": sign,
                "sign_name": SIGNS[sign],
                "degree": degree
            }
        
        # Navamsa lagna
        lagna_longitude = kundli_data["lagna"]["longitude"]
        navamsa_lagna_longitude = (lagna_longitude * 9) % 360
        sign, degree, nakshatra, pada = self._get_sign_nakshatra(navamsa_lagna_longitude)
        
        navamsa_data["lagna"] = {
            "longitude": navamsa_lagna_longitude,
            "sign": sign,
            "sign_name": SIGNS[sign],
            "degree": degree
        }
        
        return navamsa_data

