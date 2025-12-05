// Kundli Generation JavaScript

let timePeriod = 'AM'; // Default to AM

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('kundliForm');
    const resultsDiv = document.getElementById('results');
    const loadingDiv = document.getElementById('loading');
    
    // Time period toggle
    const timeToggleBtns = document.querySelectorAll('.time-toggle-btn');
    timeToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            timeToggleBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            timePeriod = this.dataset.period;
        });
    });
    
    // Place autocomplete
    const placeInput = document.getElementById('place');
    const autocompleteDropdown = document.getElementById('autocompleteDropdown');
    const cityInput = document.getElementById('city');
    const stateInput = document.getElementById('state');
    const countryInput = document.getElementById('country');
    const latInput = document.getElementById('latitude');
    const lonInput = document.getElementById('longitude');
    
    // Extended places database with more cities
    const commonPlaces = [
        { name: 'Delhi', city: 'Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090 },
        { name: 'Mumbai', city: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0760, lon: 72.8777 },
        { name: 'Bangalore', city: 'Bangalore', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946 },
        { name: 'Chennai', city: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707 },
        { name: 'Kolkata', city: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639 },
        { name: 'Hyderabad', city: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.3850, lon: 78.4867 },
        { name: 'Pune', city: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567 },
        { name: 'Ahmedabad', city: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714 },
        { name: 'Jaipur', city: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873 },
        { name: 'Surat', city: 'Surat', state: 'Gujarat', country: 'India', lat: 21.1702, lon: 72.8311 },
        { name: 'Lucknow', city: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462 },
        { name: 'Kanpur', city: 'Kanpur', state: 'Uttar Pradesh', country: 'India', lat: 26.4499, lon: 80.3319 },
        { name: 'Nagpur', city: 'Nagpur', state: 'Maharashtra', country: 'India', lat: 21.1458, lon: 79.0882 },
        { name: 'Indore', city: 'Indore', state: 'Madhya Pradesh', country: 'India', lat: 22.7196, lon: 75.8577 },
        { name: 'Thane', city: 'Thane', state: 'Maharashtra', country: 'India', lat: 19.2183, lon: 72.9781 },
        { name: 'Bhopal', city: 'Bhopal', state: 'Madhya Pradesh', country: 'India', lat: 23.2599, lon: 77.4126 },
        { name: 'Visakhapatnam', city: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', lat: 17.6868, lon: 83.2185 },
        { name: 'Patna', city: 'Patna', state: 'Bihar', country: 'India', lat: 25.5941, lon: 85.1376 },
        { name: 'Vadodara', city: 'Vadodara', state: 'Gujarat', country: 'India', lat: 22.3072, lon: 73.1812 },
        { name: 'Ghaziabad', city: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', lat: 28.6692, lon: 77.4538 },
        { name: 'Ludhiana', city: 'Ludhiana', state: 'Punjab', country: 'India', lat: 30.9010, lon: 75.8573 },
        { name: 'Agra', city: 'Agra', state: 'Uttar Pradesh', country: 'India', lat: 27.1767, lon: 78.0081 },
        { name: 'Nashik', city: 'Nashik', state: 'Maharashtra', country: 'India', lat: 19.9975, lon: 73.7898 },
        { name: 'Faridabad', city: 'Faridabad', state: 'Haryana', country: 'India', lat: 28.4089, lon: 77.3178 },
        { name: 'Meerut', city: 'Meerut', state: 'Uttar Pradesh', country: 'India', lat: 28.9845, lon: 77.7064 },
        { name: 'Rajkot', city: 'Rajkot', state: 'Gujarat', country: 'India', lat: 22.3039, lon: 70.8022 },
        { name: 'Varanasi', city: 'Varanasi', state: 'Uttar Pradesh', country: 'India', lat: 25.3176, lon: 82.9739 },
        { name: 'Srinagar', city: 'Srinagar', state: 'Jammu and Kashmir', country: 'India', lat: 34.0837, lon: 74.7973 },
        { name: 'Amritsar', city: 'Amritsar', state: 'Punjab', country: 'India', lat: 31.6340, lon: 74.8723 },
        { name: 'Chandigarh', city: 'Chandigarh', state: 'Chandigarh', country: 'India', lat: 30.7333, lon: 76.7794 },
    ];
    
    placeInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (query.length < 1) {
            autocompleteDropdown.classList.remove('show');
            return;
        }
        
        const matches = commonPlaces.filter(place => 
            place.name.toLowerCase().includes(query) ||
            place.city.toLowerCase().includes(query) ||
            place.state.toLowerCase().includes(query)
        );
        
        if (matches.length > 0) {
            autocompleteDropdown.innerHTML = matches.map(place => 
                `<div class="autocomplete-item" data-place='${JSON.stringify(place)}'>
                    <strong>${place.city}</strong>, ${place.state}, ${place.country}
                </div>`
            ).join('');
            autocompleteDropdown.classList.add('show');
        } else {
            autocompleteDropdown.classList.remove('show');
        }
    });
    
    autocompleteDropdown.addEventListener('click', function(e) {
        const item = e.target.closest('.autocomplete-item');
        if (item) {
            const place = JSON.parse(item.dataset.place);
            placeInput.value = `${place.city}, ${place.state}, ${place.country}`;
            cityInput.value = place.city;
            stateInput.value = place.state;
            countryInput.value = place.country;
            if (place.lat) latInput.value = place.lat;
            if (place.lon) lonInput.value = place.lon;
            autocompleteDropdown.classList.remove('show');
        }
    });
    
    // Close autocomplete when clicking outside
    document.addEventListener('click', function(e) {
        if (!placeInput.contains(e.target) && !autocompleteDropdown.contains(e.target)) {
            autocompleteDropdown.classList.remove('show');
        }
    });
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const gender = document.getElementById('gender').value;
        const day = document.getElementById('day').value;
        const month = document.getElementById('month').value;
        const year = document.getElementById('year').value;
        let hours = parseInt(document.getElementById('hours').value);
        const minutes = document.getElementById('minutes').value;
        const seconds = document.getElementById('seconds').value || 0;
        const city = document.getElementById('city').value;
        const state = document.getElementById('state').value;
        const country = document.getElementById('country').value;
        const latitude = parseFloat(document.getElementById('latitude').value);
        const longitude = parseFloat(document.getElementById('longitude').value);
        const chartStyle = document.getElementById('chartStyle').value;
        const language = document.getElementById('language').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const timezone = 5.5; // Default IST, can be made dynamic
        
        // Validate all required fields (latitude/longitude are optional)
        if (!name || !gender || !day || !month || !year || !hours || !minutes || 
            !city || !state || !country) {
            alert('Please fill all required fields');
            return;
        }
        
        // If coordinates not provided, try to find from city name
        let finalLat = latitude;
        let finalLon = longitude;
        
        if (isNaN(finalLat) || isNaN(finalLon)) {
            // Try to find coordinates from common places
            const foundPlace = commonPlaces.find(p => 
                p.city.toLowerCase() === city.toLowerCase() ||
                (p.city.toLowerCase().includes(city.toLowerCase()) && 
                 p.state.toLowerCase() === state.toLowerCase())
            );
            if (foundPlace) {
                finalLat = foundPlace.lat;
                finalLon = foundPlace.lon;
                latInput.value = finalLat;
                lonInput.value = finalLon;
            } else {
                alert('Please provide latitude and longitude, or select a city from the dropdown');
                return;
            }
        }
        
        // Convert 12-hour to 24-hour format
        if (timePeriod === 'PM' && hours !== 12) {
            hours += 12;
        } else if (timePeriod === 'AM' && hours === 12) {
            hours = 0;
        }
        
        // Format date as DD/MM/YYYY
        const dob = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
        
        // Format time as HH:MM:SS (24-hour format)
        const tob = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        // Format place
        const place = `${city}, ${state}, ${country}`;
        
        const formData = {
            name: name,
            gender: gender,
            dob: dob,
            tob: tob,
            place: place,
            city: city,
            state: state,
            country: country,
            latitude: finalLat,
            longitude: finalLon,
            chartStyle: chartStyle,
            language: language,
            email: email,
            phone: phone,
            timezone: timezone
        };
        
        // Show loading
        loadingDiv.style.display = 'block';
        resultsDiv.style.display = 'none';
        resultsDiv.classList.remove('active');
        
        try {
            const response = await fetch('/api/kundli/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const data = await response.json();
            
            if (data.success) {
                displayKundliResults(data.data);
            } else {
                alert('Error: ' + data.error);
            }
        } catch (error) {
            alert('Error calculating Kundli: ' + error.message);
        } finally {
            loadingDiv.style.display = 'none';
        }
    });
});

function displayKundliResults(kundli) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = generateKundliHTML(kundli);
    resultsDiv.style.display = 'block';
    resultsDiv.classList.add('active');
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

function generateKundliHTML(kundli) {
    const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
                  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
    
    let html = `
        <div class="results-tabs">
            <button class="tab-button active" onclick="showTab('overview')">Overview</button>
            <button class="tab-button" onclick="showTab('charts')">Charts</button>
            <button class="tab-button" onclick="showTab('dasha')">Dasha</button>
            <button class="tab-button" onclick="showTab('predictions')">Predictions</button>
            <button class="tab-button" onclick="showTab('nakshatra')">Nakshatra</button>
        </div>
        
        <div id="overview" class="tab-content active">
            <h2 class="section-title">Basic Information</h2>
            <div class="info-grid">
                <div class="info-card">
                    <h3>Name</h3>
                    <p>${kundli.name}</p>
                </div>
                <div class="info-card">
                    <h3>Gender</h3>
                    <p>${kundli.gender_display || (kundli.gender === 'M' ? 'Male' : 'Female')} (${kundli.gender})</p>
                </div>
                <div class="info-card">
                    <h3>Date of Birth</h3>
                    <p>${kundli.dob}</p>
                </div>
                <div class="info-card">
                    <h3>Time of Birth</h3>
                    <p>${kundli.tob} (24hr format)</p>
                </div>
                <div class="info-card">
                    <h3>Place of Birth</h3>
                    <p>${kundli.city || ''}${kundli.state ? ', ' + kundli.state : ''}${kundli.country ? ', ' + kundli.country : ''}</p>
                </div>
                <div class="info-card">
                    <h3>Coordinates</h3>
                    <p>Lat: ${kundli.latitude.toFixed(4)}, Lon: ${kundli.longitude.toFixed(4)}</p>
                </div>
                <div class="info-card">
                    <h3>Lagna</h3>
                    <p>${signs[kundli.lagna.sign]} (${kundli.lagna.degree.toFixed(2)}°)</p>
                </div>
            </div>
            
            <h2 class="section-title" style="margin-top: 2rem;">Planetary Positions</h2>
            <div class="planets-table">
                <table>
                    <thead>
                        <tr>
                            <th>Planet</th>
                            <th>Sign</th>
                            <th>Degree</th>
                            <th>House</th>
                            <th>Nakshatra</th>
                            <th>Pada</th>
                        </tr>
                    </thead>
                    <tbody>
    `;
    
    for (const [planet, data] of Object.entries(kundli.planets)) {
        html += `
            <tr>
                <td><strong>${planet}</strong></td>
                <td>${signs[data.sign]}</td>
                <td>${data.degree.toFixed(2)}°</td>
                <td>${data.house}</td>
                <td>${data.nakshatra}</td>
                <td>${data.pada}</td>
            </tr>
        `;
    }
    
    html += `
                    </tbody>
                </table>
            </div>
        </div>
        
        <div id="charts" class="tab-content">
            <h2 class="section-title">Rashi Chart (D1)</h2>
            <div class="chart-container">
                ${generateRashiChart(kundli)}
            </div>
            
            <h2 class="section-title" style="margin-top: 2rem;">Navamsa Chart (D9)</h2>
            <div class="chart-container">
                ${generateNavamsaChart(kundli)}
            </div>
        </div>
        
        <div id="dasha" class="tab-content">
            <h2 class="section-title">Vimshottari Dasha</h2>
            <div class="dasha-info">
                <div class="dasha-card current">
                    <h3>Current Mahadasha</h3>
                    <p class="dasha-name">${kundli.dasha.current_mahadasha}</p>
                    <p>${kundli.dasha.mahadasha_start} to ${kundli.dasha.mahadasha_end}</p>
                </div>
                <div class="dasha-card">
                    <h3>Current Antardasha</h3>
                    <p class="dasha-name">${kundli.dasha.current_antardasha}</p>
                    <p>${kundli.dasha.antardasha_start} to ${kundli.dasha.antardasha_end}</p>
                </div>
            </div>
            
            <h3 class="section-title" style="margin-top: 2rem;">Complete Dasha Timeline</h3>
            <div class="dasha-timeline">
    `;
    
    kundli.dasha.timeline.forEach(dasha => {
        html += `
            <div class="timeline-item">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <h4>${dasha.mahadasha} Mahadasha</h4>
                    <p>${dasha.start_date} to ${dasha.end_date}</p>
                    <p class="timeline-years">${dasha.years} years</p>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
        
        <div id="predictions" class="tab-content">
            <h2 class="section-title">Astrological Predictions</h2>
    `;
    
    if (kundli.predictions) {
        html += `
            <div class="prediction-section">
                <h3>Basic Profile</h3>
                <p>${kundli.predictions.basic_profile.summary}</p>
            </div>
            
            <div class="prediction-section">
                <h3>Current Dasha Predictions</h3>
                <p>${kundli.predictions.dasha_predictions.prediction}</p>
            </div>
            
            <div class="prediction-section">
                <h3>Life Area Predictions</h3>
                <div class="life-areas">
                    <div class="life-area-card">
                        <h4><i class="fas fa-briefcase"></i> Career</h4>
                        <p>${kundli.predictions.life_areas.career}</p>
                    </div>
                    <div class="life-area-card">
                        <h4><i class="fas fa-heart"></i> Marriage</h4>
                        <p>${kundli.predictions.life_areas.marriage}</p>
                    </div>
                    <div class="life-area-card">
                        <h4><i class="fas fa-heartbeat"></i> Health</h4>
                        <p>${kundli.predictions.life_areas.health}</p>
                    </div>
                    <div class="life-area-card">
                        <h4><i class="fas fa-dollar-sign"></i> Finance</h4>
                        <p>${kundli.predictions.life_areas.finance}</p>
                    </div>
                    <div class="life-area-card">
                        <h4><i class="fas fa-graduation-cap"></i> Education</h4>
                        <p>${kundli.predictions.life_areas.education}</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    html += `
        </div>
        
        <div id="nakshatra" class="tab-content">
            <h2 class="section-title">Nakshatra Analysis</h2>
            <div class="nakshatra-info">
                <div class="nakshatra-card">
                    <h3>Birth Nakshatra</h3>
                    <p class="nakshatra-name">${kundli.lagna.nakshatra}</p>
                    <p>Lord: ${kundli.lagna.nakshatra_lord}</p>
                    <p>Pada: ${kundli.lagna.pada}</p>
                </div>
                <div class="nakshatra-card">
                    <h3>Moon Nakshatra</h3>
                    <p class="nakshatra-name">${kundli.planets.Moon.nakshatra}</p>
                    <p>Lord: ${kundli.planets.Moon.nakshatra_lord}</p>
                    <p>Pada: ${kundli.planets.Moon.pada}</p>
                </div>
            </div>
        </div>
    `;
    
    return html;
}

function generateRashiChart(kundli) {
    const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
                  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
    
    const signAbbr = ["Ar", "Ta", "Ge", "Cn", "Le", "Vi", "Li", "Sc", "Sg", "Cp", "Aq", "Pi"];
    const planetAbbr = {
        "Sun": "Su", "Moon": "Mo", "Mars": "Ma", "Mercury": "Me", 
        "Jupiter": "Ju", "Venus": "Ve", "Saturn": "Sa", "Rahu": "Ra", "Ketu": "Ke"
    };
    
    // Create a proper chart grid (South Indian style - square grid)
    // House positions: 1=top, 2=top-right, 3=right, 4=bottom-right, 5=bottom, 6=bottom-left, 7=left, 8=top-left, 9=top, 10=top-right, 11=right, 12=bottom-right
    // Actually, let's use a more standard layout:
    // Houses arranged in a 3x4 grid or circular layout
    
    let chart = `
        <div class="chart-wrapper">
            <div class="rashi-chart-container">
    `;
    
    // Create 12 houses in a grid layout (3 rows x 4 columns for South Indian style)
    const houseOrder = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    
    for (let i = 0; i < houseOrder.length; i++) {
        const houseNum = houseOrder[i];
        const houseSign = signs[kundli.houses[houseNum].sign];
        const signAbbrText = signAbbr[kundli.houses[houseNum].sign];
        const planetsInHouse = Object.entries(kundli.planets)
            .filter(([name, data]) => data.house === houseNum)
            .map(([name, data]) => ({
                name: name,
                abbr: planetAbbr[name] || name.substring(0, 2),
                degree: data.degree.toFixed(1)
            }));
        
        chart += `
            <div class="house-cell house-${houseNum}" data-house="${houseNum}">
                <div class="house-header">
                    <span class="house-number">${houseNum}</span>
                    <span class="house-sign-abbr">${signAbbrText}</span>
                </div>
                <div class="house-sign-name">${houseSign}</div>
                <div class="house-planets">
                    ${planetsInHouse.length > 0 ? 
                        planetsInHouse.map(p => `<span class="planet-badge" title="${p.name} ${p.degree}°">${p.abbr}</span>`).join('') 
                        : '<span class="empty-house">-</span>'}
                </div>
            </div>
        `;
    }
    
    chart += `
            </div>
            <div class="chart-legend">
                <div class="legend-item"><strong>Planets:</strong> Su=Sun, Mo=Moon, Ma=Mars, Me=Mercury, Ju=Jupiter, Ve=Venus, Sa=Saturn, Ra=Rahu, Ke=Ketu</div>
            </div>
        </div>
    `;
    
    return chart;
}

function generateNavamsaChart(kundli) {
    const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
                  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
    
    let chart = '<div class="rashi-chart-grid">';
    
    for (let i = 1; i <= 12; i++) {
        chart += `
            <div class="house-box">
                <div class="house-number">${i}</div>
                <div class="house-sign">Navamsa</div>
            </div>
        `;
    }
    
    chart += '</div>';
    return chart;
}

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const tabElement = document.getElementById(tabName);
    if (tabElement) {
        tabElement.classList.add('active');
    }
    
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

window.showTab = showTab;

// Add styles for results
const resultsStyle = document.createElement('style');
resultsStyle.textContent = `
    .info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
        margin: 2rem 0;
    }
    
    .info-card {
        background: var(--bg-secondary);
        padding: 1.5rem;
        border-radius: 12px;
        border: 1px solid var(--bg-tertiary);
        transition: all 0.3s ease;
    }
    
    .info-card:hover {
        box-shadow: var(--shadow-md);
        border-color: var(--accent-color);
    }
    
    .info-card h3 {
        color: var(--text-medium);
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .info-card p {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-dark);
    }
    
    .planets-table {
        overflow-x: auto;
        margin: 2rem 0;
        border-radius: 12px;
        box-shadow: var(--shadow);
    }
    
    .planets-table table {
        width: 100%;
        border-collapse: collapse;
        background: var(--bg-primary);
        border-radius: 12px;
        overflow: hidden;
    }
    
    .planets-table th {
        background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
        color: white;
        padding: 1rem;
        text-align: left;
        font-weight: 600;
        font-size: 0.95rem;
    }
    
    .planets-table td {
        padding: 1rem;
        border-bottom: 1px solid var(--bg-tertiary);
        color: var(--text-dark);
    }
    
    .planets-table tr:hover {
        background: var(--bg-secondary);
    }
    
    .planets-table tr:last-child td {
        border-bottom: none;
    }
    
    .chart-wrapper {
        margin: 2rem 0;
        padding: 2rem;
        background: #f8f9fa;
        border-radius: 12px;
    }
    
    .rashi-chart-container {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: repeat(3, 1fr);
        gap: 1rem;
        max-width: 800px;
        margin: 0 auto;
        background: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .house-cell {
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        padding: 1rem;
        text-align: center;
        min-height: 120px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition: all 0.3s ease;
        position: relative;
    }
    
    .house-cell:hover {
        border-color: #667eea;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
    }
    
    .house-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }
    
    .house-number {
        font-size: 1.2rem;
        font-weight: 700;
        color: #667eea;
        background: #e8f0fe;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .house-sign-abbr {
        font-size: 0.85rem;
        font-weight: 600;
        color: #4a5568;
        background: #edf2f7;
        padding: 2px 8px;
        border-radius: 4px;
    }
    
    .house-sign-name {
        font-size: 0.75rem;
        font-weight: 600;
        color: #2d3748;
        margin-bottom: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .house-planets {
        display: flex;
        flex-wrap: wrap;
        gap: 0.3rem;
        justify-content: center;
        align-items: center;
        min-height: 40px;
    }
    
    .planet-badge {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 0.75rem;
        font-weight: 600;
        cursor: help;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .planet-badge:hover {
        transform: scale(1.1);
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    
    .empty-house {
        color: #a0aec0;
        font-size: 0.9rem;
        font-style: italic;
    }
    
    .chart-legend {
        margin-top: 1.5rem;
        padding: 1rem;
        background: white;
        border-radius: 8px;
        text-align: center;
        font-size: 0.9rem;
        color: #4a5568;
    }
    
    @media (max-width: 768px) {
        .rashi-chart-container {
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(4, 1fr);
        }
    }
    
    .dasha-info {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        margin: 2rem 0;
    }
    
    .dasha-card {
        background: var(--bg-light);
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
    }
    
    .dasha-card.current {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
    }
    
    .dasha-name {
        font-size: 2rem;
        font-weight: 700;
        margin: 1rem 0;
    }
    
    .dasha-timeline {
        margin: 2rem 0;
        position: relative;
        padding-left: 2rem;
    }
    
    .timeline-item {
        position: relative;
        padding-bottom: 2rem;
    }
    
    .timeline-marker {
        position: absolute;
        left: -2rem;
        top: 0;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--primary-color);
        border: 3px solid white;
        box-shadow: 0 0 0 3px var(--primary-color);
    }
    
    .timeline-content {
        background: var(--bg-light);
        padding: 1.5rem;
        border-radius: 10px;
        margin-left: 1rem;
    }
    
    .timeline-years {
        color: var(--text-light);
        font-size: 0.9rem;
    }
    
    .prediction-section {
        background: var(--bg-light);
        padding: 2rem;
        border-radius: 15px;
        margin: 2rem 0;
    }
    
    .prediction-section h3 {
        color: var(--primary-color);
        margin-bottom: 1rem;
    }
    
    .life-areas {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-top: 1.5rem;
    }
    
    .life-area-card {
        background: white;
        padding: 1.5rem;
        border-radius: 10px;
        border-left: 4px solid var(--primary-color);
    }
    
    .life-area-card h4 {
        color: var(--primary-color);
        margin-bottom: 1rem;
    }
    
    .life-area-card h4 i {
        margin-right: 8px;
    }
    
    .nakshatra-info {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        margin: 2rem 0;
    }
    
    .nakshatra-card {
        background: var(--bg-light);
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
    }
    
    .nakshatra-name {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--primary-color);
        margin: 1rem 0;
    }
    
    .results-tabs {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 2rem;
        border-bottom: 2px solid var(--bg-tertiary);
        flex-wrap: wrap;
    }
    
    .tab-button {
        padding: 1rem 1.5rem;
        background: none;
        border: none;
        font-size: 1rem;
        font-weight: 600;
        color: var(--text-medium);
        cursor: pointer;
        border-bottom: 3px solid transparent;
        transition: all 0.3s ease;
        font-family: inherit;
    }
    
    .tab-button:hover {
        color: var(--accent-color);
    }
    
    .tab-button.active {
        color: var(--accent-color);
        border-bottom-color: var(--accent-color);
    }
    
    .tab-content {
        display: none;
    }
    
    .tab-content.active {
        display: block;
    }
    
    .section-title {
        font-size: 1.5rem;
        margin-bottom: 1rem;
        color: var(--text-dark);
        font-weight: 600;
    }
`;
document.head.appendChild(resultsStyle);
