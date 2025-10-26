const apiKey = 'd9926e2494ce4859a0b181754251201';  // Replace with your WeatherAPI key
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherInfo = document.getElementById('weatherInfo');

getWeatherBtn.addEventListener('click', () => {
    const city = document.getElementById('city').value;
    if (city) {
        fetchWeather(city);
    } else {
        alert('Please enter a city name.');
    }
});

function fetchWeather(city) {
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;
    
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            if (data && data.location) {
                displayWeather(data);
            } else {
                weatherInfo.innerHTML = `<p>City not found.</p>`;
            }
        })
        .catch(error => {
            weatherInfo.innerHTML = `<p>Error fetching data.</p>`;
            console.error(error);
        });
}

function displayWeather(data) {
    const { location, current } = data;
    weatherInfo.innerHTML = `
        <h2>${location.name}, ${location.country}</h2>
        <p>Temperature: ${current.temp_c}°C</p>
        <p>Weather: ${current.condition.text}</p>
        <p>Humidity: ${current.humidity}%</p>
    `;
}
