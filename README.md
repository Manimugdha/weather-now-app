# Weather Now - React Weather Application

A simple, clean, and responsive React application that allows users to quickly check the current weather conditions for any city worldwide. The app uses the free Open-Meteo API for weather data and Maps.co API for geocoding city names into coordinates.

---

## Demo

https://codesandbox.io/p/github/Manimugdha/weather-now-app/main?import=true

---

## Features

- Search weather by city name
- Displays current temperature (°C), "feels like" temperature, humidity, wind speed & direction
- Shows weather condition description based on official WMO codes
- Responsive and mobile-friendly design
- Graceful error handling and loading states

---

## Technologies Used

- React 18
- JavaScript (ES6+)
- Open-Meteo Weather API (no API key required)
- Maps.co Geocoding API (no API key required)
- Vite build tool
- Plain CSS for styling

---

## Setup and Installation

1. Clone the repository: https://github.com/yourusername/weather-now-app.git

2. Change into the project directory:
   cd weather-now-app

3. Install the dependencies:
   npm install

4. Start the development server:
   npm run dev


5. Open your browser and go to:
   http://localhost:5173


6. Type a city name and enjoy the weather report!

---

## How It Works (Briefly)

- When you enter a city’s name, the app first finds its latitude and longitude using the Maps.co API.
- Then it asks Open-Meteo for the current weather details for those coordinates.
- It shows you temperature, “feels like” temp, humidity, wind speed and direction, and a short description based on official weather codes.
- If anything goes wrong (bad network, city not found), it tells you nicely.

---

## What I Learned

This project helped me get comfortable with React hooks like `useState` and async API calls using `fetch`. I also learned how important error handling and user feedback are for good apps.

---

## What I’d Like to Improve Next

- Add daily and weekly forecasts to help plan ahead.
- Use better weather icons instead of emojis.
- Let users toggle between Celsius and Fahrenheit.
- Save favorite cities for quick access.
- Improve the UI with animations and nicer styling.

---

## Shoutouts

Big thanks to Open-Meteo and Maps.co for providing free and easy APIs to build this, and to React and Vite communities for powerful tools to develop quickly!

---

Feel free to check it out, play around, suggest improvements, or reach out if you want to collab!


