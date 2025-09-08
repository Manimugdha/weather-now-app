import { useState } from 'react'
import './App.css'

// Weather code interpretations based on WMO standards
const WEATHER_CODES = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
};

// Function to get coordinates from city name
async function getCityCoordinates(cityName) {
    const response = await fetch(`https://geocode.maps.co/search?q=${encodeURIComponent(cityName)}`);
    const data = await response.json();

    if (!data || data.length === 0) {
        throw new Error('City not found');
    }

    return {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon),
        displayName: data[0].display_name
    };
}

// Function to get weather data
async function getWeatherData(lat, lon) {
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m`
    );
    const data = await response.json();
    return data.current;
}


function App() {
    // State variables - these store data that can change
    const [weatherData, setWeatherData] = useState(null);  // Stores weather info
    const [city, setCity] = useState('');                  // Stores what user typed
    const [loading, setLoading] = useState(false);         // True when fetching data
    const [error, setError] = useState(null);              // Stores error messages

    // This function runs when the user submits the form
    const handleSubmit = async (e) => {
        // Prevent the form from refreshing the page (default browser behavior)
        e.preventDefault();

        // Don't search if user didn't type anything (or just spaces)
        if (!city.trim()) return;

        // Reset all states before starting new search
        setLoading(true);        // Show loading indicator
        setError(null);          // Clear any previous error
        setWeatherData(null);    // Clear any previous weather data

        try {
            // Step 1: Get coordinates for the city
            // This uses the getCityCoordinates function we created in Step 8
            const coordinates = await getCityCoordinates(city);

            // Step 2: Get weather data using those coordinates
            // This uses the getWeatherData function we created in Step 8
            const weather = await getWeatherData(coordinates.lat, coordinates.lon);

            // Step 3: Format the data in a way that's easy to display
            const formattedWeather = {
                cityName: coordinates.displayName.split(',')[0], // Just city name, not full address
                temperature: Math.round(weather.temperature_2m), // Round to whole number
                feelsLike: Math.round(weather.apparent_temperature), // "Feels like" temp
                humidity: weather.relative_humidity_2m,          // Humidity percentage
                windSpeed: Math.round(weather.wind_speed_10m),   // Wind speed (rounded)
                windDirection: weather.wind_direction_10m,       // Wind direction in degrees
                condition: WEATHER_CODES[weather.weather_code] || 'Unknown', // Weather description
                weatherCode: weather.weather_code                // Original code number
            };

            // Save the formatted data to state so React can display it
            setWeatherData(formattedWeather);

        } catch (err) {
            // If anything goes wrong, show an error message
            setError(err.message || 'Failed to fetch weather data');
        } finally {
            // Always stop loading, whether successful or failed
            setLoading(false);
        }
    };

    // The JSX that gets rendered (what users see)
    return (
        <div className="App">
            <header className="header">
                <h1>🌤️ Weather Now</h1>
                <p>Get instant weather updates for any city worldwide</p>
            </header>

            <main className="main">
                {/* Search Form - NOW CONNECTED TO handleSubmit */}
                <form className="search-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Enter city name... (e.g., London, New York, Tokyo)"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        disabled={loading}  // Disable input while loading
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? 'Searching...' : 'Get Weather'}
                    </button>
                </form>

                {/* Show error message if there's an error */}
                {error && (
                    <div className="error">
                        <p>❌ {error}</p>
                    </div>
                )}

                {/* Show weather data if we have it */}
                {weatherData && (
                    <div className="weather-display">
                        <div className="weather-header">
                            <h2>📍 {weatherData.cityName}</h2>
                            <p className="condition">{weatherData.condition}</p>
                        </div>

                        <div className="weather-main">
                            <div className="temperature">
                                <span className="temp-value">{weatherData.temperature}°C</span>
                                <span className="feels-like">Feels like {weatherData.feelsLike}°C</span>
                            </div>
                        </div>

                        <div className="weather-details">
                            <div className="detail-item">
                                <span className="detail-label">💧 Humidity</span>
                                <span className="detail-value">{weatherData.humidity}%</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">💨 Wind Speed</span>
                                <span className="detail-value">{weatherData.windSpeed} km/h</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">🧭 Wind Direction</span>
                                <span className="detail-value">{weatherData.windDirection}°</span>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
export default App;