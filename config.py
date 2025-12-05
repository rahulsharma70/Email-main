import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'anagha-astro-secret-key-2024'
    DEBUG = True
    EPH_PATH = os.path.join(os.path.dirname(__file__), 'ephemeris')

