
const input = document.querySelector('#mt-text');
const btn = document.querySelector('#mt-btn');
const weatherCard = document.querySelector('#weatherCard');
const errorMsg = document.querySelector('#errorMsg');

const apiKey = '3LKY3JSPUTELGJ2PDE4QBXNYW';

async function getWeather(weatherCity) {
    try {
        // Clear previous error
        errorMsg.style.display = 'none';
        errorMsg.innerHTML = '';

        if (!weatherCity.trim()) {
            showError('Please enter a city name');
            return;
        }

        const response = await fetch(
            `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${weatherCity}?unitGroup=us&key=${apiKey}&contentType=json`
        );

        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();
        console.log(data);
        displayWeather(data);
    } catch (error) {
        console.log(error);
        showError('Error: ' + error.message);
    }
}

function displayWeather(data) {
    const current = data.currentConditions;
    const today = data.days[0];

    // Update city name
    document.querySelector('.city').innerHTML = data.resolvedAddress;

    // Update current temperature and condition
    document.querySelector('#temp').innerHTML = Math.round(current.temp) + '°F';
    document.querySelector('#condition').innerHTML = current.conditions || today.conditions || 'N/A';

    // Update details
    document.querySelector('#feelsLike').innerHTML = Math.round(current.feelslike) + '°F';
    document.querySelector('#humidity').innerHTML = (current.humidity || 'N/A') + '%';
    document.querySelector('#windSpeed').innerHTML = (current.windspeed || 'N/A') + ' mph';
    document.querySelector('#pressure').innerHTML = (current.pressure || 'N/A') + ' mb';

    // Show weather card
    weatherCard.style.display = 'block';
}

function showError(message) {
    weatherCard.style.display = 'none';
    errorMsg.innerHTML = message;
    errorMsg.style.display = 'block';
}

// Event listeners
btn.addEventListener('click', () => {
    const weatherCity = input.value;
    weatherCard.style.display = 'block';
    getWeather(weatherCity);
    console.log('Button clicked, fetching weather for:', weatherCity);
});

// Allow Enter key to search
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const weatherCity = input.value;
        weatherCard.style.display = 'block';
        getWeather(weatherCity);
    }
});
