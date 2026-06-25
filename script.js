const apiKey = "8861cdc1db602aa5133e9bdcebeed53f";

function getWeather() {
    const city = document.getElementById("city").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("location").innerText = data.name;
            document.getElementById("temp").innerText = "🌡️ Temp: " + data.main.temp + "°C";
            document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";
            document.getElementById("wind").innerText = "🌬️ Wind: " + data.wind.speed + " km/h";

            aiPrediction(data.main.temp, data.main.humidity);
        })
        .catch(() => alert("City not found"));
}

// Simple AI-based prediction
function aiPrediction(temp, humidity) {
    let result = "";

    if (temp > 35) {
        result = "🔥 AI Alert: Very hot weather. Stay hydrated!";
    } else if (temp < 10) {
        result = "❄️ AI Alert: Cold weather. Wear warm clothes!";
    } else if (humidity > 80) {
        result = "🌧️ AI Prediction: High chance of rain.";
    } else {
        result = "✅ AI Prediction: Pleasant weather conditions.";
    }

    document.getElementById("aiResult").innerText = result;
}