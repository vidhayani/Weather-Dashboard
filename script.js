// For frontend-only project, we use dummy data
const dummyWeatherData = {
  "New York": { temp: 25, condition: "Sunny", humidity: 40, wind: 10 },
  "London": { temp: 18, condition: "Cloudy", humidity: 55, wind: 8 },
  "Tokyo": { temp: 30, condition: "Rainy", humidity: 70, wind: 12 },
  "Karnataka": { temp: 25, condition: "Sunny", humidity: 40, wind: 10 },
  "Andhra Pradesh": { temp: 18, condition: "Cloudy", humidity: 55, wind: 8 },
  "Telangana": { temp: 30, condition: "Rainy", humidity: 70, wind: 12 },
  "Odisha": { temp: 25, condition: "Sunny", humidity: 40, wind: 10 },
  "TamilNadu": { temp: 18, condition: "Cloudy", humidity: 55, wind: 8 },
  "Kerala": { temp: 30, condition: "Rainy", humidity: 70, wind: 12 },
  "USA": { temp: 25, condition: "Sunny", humidity: 40, wind: 10 },
  "Delhi": { temp: 18, condition: "Cloudy", humidity: 55, wind: 8 },
  "Jammu and kashmir": { temp: 30, condition: "Rainy", humidity: 70, wind: 12 },
  "Sri lanka": { temp: 25, condition: "Sunny", humidity: 40, wind: 10 },
  "China": { temp: 18, condition: "Cloudy", humidity: 55, wind: 8 },
  "Mumbai": { temp: 30, condition: "Rainy", humidity: 70, wind: 12 },
  "Banglore": { temp: 25, condition: "Sunny", humidity: 40, wind: 10 },
  "chennai": { temp: 18, condition: "Cloudy", humidity: 55, wind: 8 },
  "Madhya Pradesh": { temp: 30, condition: "Rainy", humidity: 70, wind: 12 },
};

function getWeather() {
  const city = document.getElementById('city-input').value;
  const result = document.getElementById('weather-result');

  if (dummyWeatherData[city]) {
    const data = dummyWeatherData[city];
    result.innerHTML = `
      <h2>${city}</h2>
      <p>Temperature: ${data.temp}°C</p>
      <p>Condition: ${data.condition}</p>
      <p>Humidity: ${data.humidity}%</p>
      <p>Wind Speed: ${data.wind} km/h</p>
    `;
  } else {
    result.innerHTML = `<p>City not found. Please try another city.</p>`;
  }
}
function showWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (city.trim() === "") {
    resultDiv.innerHTML = "<p>Please enter a city name!</p>";
  } else {
    // Dummy weather info (since no API yet)
    resultDiv.innerHTML = `
      <h3>Weather in ${city}</h3>
      <p>🌤️ 25°C | Clear Sky</p>
      <p>Humidity: 60% | Wind: 10 km/h</p>
    `;
  }
}

