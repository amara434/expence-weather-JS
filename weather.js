const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherIcon = document.getElementById('weather-icon');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const weatherInfo = document.getElementById('weather-info');

// Mock weather data for demo purposes
const mockWeatherData = {
    'karachi': { temp: 32, humidity: 70, wind: 15, desc: 'Partly Cloudy', icon: '⛅' },
    'lahore': { temp: 35, humidity: 55, wind: 10, desc: 'Sunny', icon: '☀️' },
    'islamabad': { temp: 28, humidity: 65, wind: 8, desc: 'Cloudy', icon: '☁️' },
    'dubai': { temp: 40, humidity: 40, wind: 18, desc: 'Hot & Sunny', icon: '☀️' },
    'london': { temp: 15, humidity: 80, wind: 20, desc: 'Rainy', icon: '🌧️' },
    'new york': { temp: 22, humidity: 60, wind: 12, desc: 'Partly Cloudy', icon: '⛅' },
    'tokyo': { temp: 26, humidity: 70, wind: 10, desc: 'Sunny', icon: '☀️' },
    'paris': { temp: 18, humidity: 75, wind: 15, desc: 'Cloudy', icon: '☁️' },
    'sydney': { temp: 25, humidity: 55, wind: 16, desc: 'Sunny', icon: '☀️' },
    'mumbai': { temp: 33, humidity: 80, wind: 12, desc: 'Humid', icon: '⛅' }
};

function getRandomWeather(city) {
    const cities = Object.keys(mockWeatherData);
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    return mockWeatherData[randomCity];
}

function updateWeatherDisplay(data) {
    weatherIcon.textContent = data.icon;
    cityName.textContent = cityInput.value.charAt(0).toUpperCase() + cityInput.value.slice(1);
    temperature.textContent = `${data.temp}°C`;
    description.textContent = data.desc;
    humidity.textContent = `${data.humidity}%`;
    windSpeed.textContent = `${data.wind} km/h`;
    
    weatherInfo.classList.add('show');
}

function searchWeather() {
    const city = cityInput.value.trim().toLowerCase();
    
    if (city === '') {
        alert('Please enter a city name');
        return;
    }
    
    // Show loading state
    weatherInfo.classList.remove('show');
    
    // Simulate API call delay
    setTimeout(() => {
        let weatherData;
        
        // Check if city exists in our mock data, otherwise get random
        if (mockWeatherData[city]) {
            weatherData = mockWeatherData[city];
        } else {
            weatherData = getRandomWeather(city);
        }
        
        updateWeatherDisplay(weatherData);
    }, 500);
}

searchBtn.addEventListener('click', searchWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});
