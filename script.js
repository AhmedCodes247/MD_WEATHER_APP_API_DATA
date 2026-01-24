const cityCoordinates = {
  "karachi": { lat: 24.86, lon: 67.01, name: "Karachi, Pakistan" },
  "lahore": { lat: 31.52, lon: 74.36, name: "Lahore, Pakistan" },
  "islamabad": { lat: 33.69, lon: 73.06, name: "Islamabad, Pakistan" },
  "multan": { lat: 30.20, lon: 71.43, name: "Multan, Pakistan" },
  "peshawar": { lat: 34.01, lon: 71.58, name: "Peshawar, Pakistan" },
  "quetta": { lat: 30.18, lon: 66.99, name: "Quetta, Pakistan" },
  "london": { lat: 51.51, lon: -0.13, name: "London, UK" },
  "dubai": { lat: 25.20, lon: 55.27, name: "Dubai, UAE" },
  "new york": { lat: 40.71, lon: -74.01, name: "New York, USA" },
  "tokyo": { lat: 35.68, lon: 139.65, name: "Tokyo, Japan" },
  "paris": { lat: 48.86, lon: 2.35, name: "Paris, France" },
  "sydney": { lat: -33.87, lon: 151.21, name: "Sydney, Australia" },
  "mumbai": { lat: 19.08, lon: 72.88, name: "Mumbai, India" },
  "delhi": { lat: 28.61, lon: 77.21, name: "Delhi, India" },
  "beijing": { lat: 39.90, lon: 116.41, name: "Beijing, China" },
  "moscow": { lat: 55.75, lon: 37.62, name: "Moscow, Russia" },
  "cairo": { lat: 30.04, lon: 31.24, name: "Cairo, Egypt" },
  "singapore": { lat: 1.29, lon: 103.85, name: "Singapore" },
  "bangkok": { lat: 13.75, lon: 100.50, name: "Bangkok, Thailand" }
};

async function searchWeather() {
  const city = document.getElementById("cityInput").value.trim().toLowerCase();

  if (city === "") {
    displayError("Please enter a city name");
    return;
  }

  if (!cityCoordinates[city]) {
    displayError("City not found! Try: Karachi, Lahore, London, Dubai, New York, Tokyo, etc.");
    return;
  }

  showLoading(true);
  hideError();
  document.getElementById("weatherInfo").style.display = "none";

  const coords = cityCoordinates[city];

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,wind_speed_10m`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch weather data");
    }

    const data = await response.json();
    displayWeather(data, coords.name);
    showLoading(false);

  } catch (error) {
    console.error("Error:", error);
    displayError("Network error! Please check your internet connection.");
    showLoading(false);
  }
}

function displayWeather(data, cityName) {
  const current = data.current_weather;
  const hourly = data.hourly;
  const currentHourIndex = 0;

  document.getElementById("cityName").textContent = cityName;

  document.getElementById("temperature").textContent =
    Math.round(current.temperature) + "°C";

  const condition = getWeatherCondition(current.weathercode);
  document.getElementById("condition").textContent = condition;

  const humidity = hourly.relative_humidity_2m[currentHourIndex];
  document.getElementById("humidity").textContent = humidity + "%";

  document.getElementById("windSpeed").textContent =
    Math.round(current.windspeed) + " km/h";

  const feelsLike = hourly.apparent_temperature[currentHourIndex];
  document.getElementById("feelsLike").textContent =
    Math.round(feelsLike) + "°C";

  const pressure = hourly.pressure_msl[currentHourIndex];
  document.getElementById("pressure").textContent =
    Math.round(pressure) + " mb";

  document.getElementById("weatherInfo").style.display = "block";
}

function getWeatherCondition(code) {
  const weatherCodes = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Foggy",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    61: "Light Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Light Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    77: "Snow Grains",
    80: "Light Showers",
    81: "Moderate Showers",
    82: "Heavy Showers",
    85: "Light Snow Showers",
    86: "Heavy Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Hail"
  };

  return weatherCodes[code] || "Unknown";
}

function displayError(message) {
  document.getElementById("error").textContent = message;
  document.getElementById("error").style.display = "block";
  document.getElementById("weatherInfo").style.display = "none";
}

function hideError() {
  document.getElementById("error").style.display = "none";
}

function showLoading(show) {
  if (show) {
    document.getElementById("loading").style.display = "block";
  } else {
    document.getElementById("loading").style.display = "none";
  }
}

document.getElementById("cityInput").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchWeather();
  }
});