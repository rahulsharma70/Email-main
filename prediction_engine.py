"""
Prediction Engine - Converts astrological calculations into readable predictions
"""

from typing import Dict, List

# Signs list
SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

class PredictionEngine:
    def __init__(self):
        self.prediction_rules = self._load_rules()
    
    def generate_predictions(self, kundli_data: Dict) -> Dict:
        """Generate comprehensive predictions for all life areas"""
        predictions = {
            "basic_profile": self._basic_profile(kundli_data),
            "lagna_analysis": self._lagna_analysis(kundli_data),
            "house_predictions": self._house_predictions(kundli_data),
            "dasha_predictions": self._dasha_predictions(kundli_data),
            "life_areas": self._life_area_predictions(kundli_data),
            "nakshatra_analysis": self._nakshatra_analysis(kundli_data)
        }
        return predictions
    
    def _basic_profile(self, kundli: Dict) -> Dict:
        """Generate basic personality profile"""
        lagna_sign = kundli["lagna"]["sign"]
        moon_sign = kundli["planets"]["Moon"]["sign"]
        sun_sign = kundli["planets"]["Sun"]["sign"]
        
        lagna_name = SIGNS[lagna_sign]
        
        profile = {
            "lagna": f"{lagna_name} (Mesha) Lagna" if lagna_sign == 0 else f"{lagna_name} Lagna",
            "moon_sign": SIGNS[moon_sign],
            "sun_sign": SIGNS[sun_sign],
            "summary": f"You have {lagna_name} Lagna, indicating strong leadership qualities and initiative. "
                      f"Your Moon in {SIGNS[moon_sign]} "
                      f"shows emotional nature and mental tendencies. "
                      f"Your Sun sign {SIGNS[sun_sign]} "
                      f"represents your core identity and ego."
        }
        return profile
    
    def _lagna_analysis(self, kundli: Dict) -> Dict:
        """Analyze Lagna and its significance"""
        lagna_sign = kundli["lagna"]["sign"]
        lagna_lord_house = kundli["planets"][self._get_lagna_lord(lagna_sign)]["house"]
        
        analysis = {
            "lagna_sign": SIGNS[lagna_sign],
            "lagna_lord_house": lagna_lord_house,
            "analysis": f"Your Lagna Lord is placed in the {lagna_lord_house}th house. "
                       f"This placement significantly influences your personality, health, and overall life direction."
        }
        return analysis
    
    def _house_predictions(self, kundli: Dict) -> Dict:
        """Generate predictions for each house"""
        house_predictions = {}
        house_meanings = {
            1: "Self, Personality, Health",
            2: "Wealth, Family, Speech",
            3: "Siblings, Courage, Communication",
            4: "Mother, Education, Property",
            5: "Children, Education, Creativity",
            6: "Health, Enemies, Service",
            7: "Marriage, Partnership, Spouse",
            8: "Longevity, Transformation, Occult",
            9: "Father, Dharma, Higher Learning",
            10: "Career, Profession, Status",
            11: "Gains, Friends, Aspirations",
            12: "Expenditure, Spirituality, Foreign"
        }
        
        for house_num in range(1, 13):
            planets_in_house = [name for name, data in kundli["planets"].items() 
                              if data["house"] == house_num]
            
            house_predictions[house_num] = {
                "name": house_meanings[house_num],
                "planets": planets_in_house,
                "prediction": self._house_prediction_text(house_num, planets_in_house, kundli)
            }
        
        return house_predictions
    
    def _house_prediction_text(self, house_num: int, planets: List[str], kundli: Dict) -> str:
        """Generate prediction text for a house"""
        if house_num == 1:
            return f"Your 1st house represents your self and personality. Planets here: {', '.join(planets) if planets else 'None'}. This house strongly influences your physical appearance, health, and overall character."
        elif house_num == 7:
            return f"Your 7th house governs marriage and partnerships. Planets here: {', '.join(planets) if planets else 'None'}. This placement indicates the nature of your married life and business partnerships."
        elif house_num == 10:
            return f"Your 10th house represents career and profession. Planets here: {', '.join(planets) if planets else 'None'}. This house shows your professional success, status, and reputation in society."
        else:
            return f"Your {house_num}th house has planets: {', '.join(planets) if planets else 'None'}. This house influences various aspects of your life related to this area."
    
    def _dasha_predictions(self, kundli: Dict) -> Dict:
        """Generate predictions based on current dasha"""
        dasha = kundli["dasha"]
        current_mahadasha = dasha["current_mahadasha"]
        current_antardasha = dasha["current_antardasha"]
        
        dasha_meanings = {
            "Sun": "Leadership, authority, government connections, health issues related to eyes",
            "Moon": "Emotions, mind, mother, public relations, travel",
            "Mars": "Energy, courage, conflicts, property, siblings",
            "Mercury": "Communication, business, education, intelligence",
            "Jupiter": "Wisdom, spirituality, children, wealth, higher learning",
            "Venus": "Relationships, marriage, luxury, arts, beauty",
            "Saturn": "Discipline, delays, hard work, longevity, spirituality",
            "Rahu": "Desires, foreign connections, technology, sudden changes",
            "Ketu": "Spirituality, detachment, research, hidden enemies"
        }
        
        return {
            "current_mahadasha": current_mahadasha,
            "current_antardasha": current_antardasha,
            "mahadasha_period": f"{dasha['mahadasha_start']} to {dasha['mahadasha_end']}",
            "antardasha_period": f"{dasha['antardasha_start']} to {dasha['antardasha_end']}",
            "prediction": f"You are currently in {current_mahadasha} Mahadasha and {current_antardasha} Antardasha. "
                         f"{dasha_meanings.get(current_mahadasha, 'This period will bring significant changes.')} "
                         f"The Antardasha of {current_antardasha} modifies these effects."
        }
    
    def _life_area_predictions(self, kundli: Dict) -> Dict:
        """Generate predictions for different life areas"""
        return {
            "career": self._career_prediction(kundli),
            "marriage": self._marriage_prediction(kundli),
            "health": self._health_prediction(kundli),
            "finance": self._finance_prediction(kundli),
            "education": self._education_prediction(kundli)
        }
    
    def _career_prediction(self, kundli: Dict) -> str:
        """Career prediction"""
        house_10_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 10]
        if "Jupiter" in house_10_planets:
            return "Strong career prospects with Jupiter in 10th house. Success in profession, possibly in teaching, law, or spiritual fields."
        elif "Sun" in house_10_planets:
            return "Sun in 10th house indicates leadership roles and government connections. High status and recognition in career."
        else:
            return f"Your 10th house has {', '.join(house_10_planets) if house_10_planets else 'no planets'}. Career will be influenced by the nature of planets here."
    
    def _marriage_prediction(self, kundli: Dict) -> str:
        """Marriage prediction"""
        house_7_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 7]
        venus_house = kundli["planets"]["Venus"]["house"]
        
        if "Venus" in house_7_planets:
            return "Venus in 7th house indicates a harmonious and beautiful married life. Spouse will be attractive and relationship-focused."
        elif venus_house in [1, 4, 5, 9]:
            return "Venus in a favorable house suggests good marital prospects and happy relationships."
        else:
            return f"Marriage will be influenced by planets in 7th house ({', '.join(house_7_planets) if house_7_planets else 'none'}) and Venus placement in {venus_house}th house."
    
    def _health_prediction(self, kundli: Dict) -> str:
        """Health prediction"""
        house_6_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 6]
        house_1_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 1]
        
        if "Mars" in house_6_planets:
            return "Mars in 6th house can indicate health issues related to blood, injuries, or fevers. Regular exercise and care needed."
        elif "Jupiter" in house_1_planets:
            return "Jupiter in 1st house generally indicates good health and longevity."
        else:
            return "Overall health is influenced by 1st and 6th house placements. Maintain balance and regular health checkups."
    
    def _finance_prediction(self, kundli: Dict) -> str:
        """Finance prediction"""
        house_2_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 2]
        house_11_planets = [name for name, data in kundli["planets"].items() 
                           if data["house"] == 11]
        
        if "Jupiter" in house_2_planets or "Jupiter" in house_11_planets:
            return "Jupiter in wealth houses indicates good financial prospects and gains through wisdom and knowledge."
        elif "Venus" in house_2_planets:
            return "Venus in 2nd house suggests wealth through arts, luxury items, or relationships."
        else:
            return f"Financial situation is influenced by 2nd house ({', '.join(house_2_planets) if house_2_planets else 'none'}) and 11th house ({', '.join(house_11_planets) if house_11_planets else 'none'}) placements."
    
    def _education_prediction(self, kundli: Dict) -> str:
        """Education prediction"""
        house_4_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 4]
        house_5_planets = [name for name, data in kundli["planets"].items() 
                          if data["house"] == 5]
        mercury_house = kundli["planets"]["Mercury"]["house"]
        
        if "Mercury" in house_4_planets or "Mercury" in house_5_planets:
            return "Mercury in education houses indicates strong intellectual abilities and success in studies."
        elif mercury_house in [1, 2, 3, 4, 5, 9]:
            return "Mercury in favorable position suggests good education and communication skills."
        else:
            return "Education is influenced by Mercury placement and 4th/5th house planets."
    
    def _nakshatra_analysis(self, kundli: Dict) -> Dict:
        """Analyze nakshatra placements"""
        birth_nakshatra = kundli["lagna"]["nakshatra"]
        moon_nakshatra = kundli["planets"]["Moon"]["nakshatra"]
        
        return {
            "birth_nakshatra": birth_nakshatra,
            "moon_nakshatra": moon_nakshatra,
            "analysis": f"Your birth nakshatra is {birth_nakshatra} and Moon nakshatra is {moon_nakshatra}. "
                       f"These nakshatras influence your personality traits and life path."
        }
    
    def _get_lagna_lord(self, lagna_sign: int) -> str:
        """Get lagna lord planet"""
        lords = {
            0: "Mars", 1: "Venus", 2: "Mercury", 3: "Moon",
            4: "Sun", 5: "Mercury", 6: "Venus", 7: "Mars",
            8: "Jupiter", 9: "Saturn", 10: "Saturn", 11: "Jupiter"
        }
        return lords[lagna_sign]
    
    def _load_rules(self) -> List[Dict]:
        """Load prediction rules (can be extended from database)"""
        return []

