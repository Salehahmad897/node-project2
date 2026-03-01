async function getWeather() {
    const countryInput = document.getElementById('countryInput');
    const weatherBtn = document.getElementById('weatherBtn');
    const resultBox = document.getElementById('resultBox');
    const errorMessage = document.getElementById('errorMessage');

    const country = countryInput.value.trim();
    const apiKey = 'b9be9150a7959ee97be87673803dde0c';

    if (!country) {
        alert("Please enter a country name!");
        return;
    }

    // --- Start Loading State ---
    weatherBtn.disabled = true; 
    weatherBtn.innerHTML = '<span class="loader"></span> Loading...'; 
    resultBox.style.display = 'none';
    errorMessage.style.display = 'none';

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(country)}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok) {
            document.getElementById('resName').innerText = `${data.name}, ${data.sys.country}`;
            document.getElementById('resLat').innerText = data.coord.lat;
            document.getElementById('resLon').innerText = data.coord.lon;
            document.getElementById('resTemp').innerText = `${data.main.temp}°C`;

            resultBox.style.display = 'block';
        } else {
            // التعامل مع أخطاء الـ API مثل 404
            throw new Error(data.message || "Failed to fetch data");
        }
    } catch (error) {
        errorMessage.innerText = `❌ Error: ${error.message}`;
        errorMessage.style.display = 'block';
    } finally {
        // --- End Loading State ---
        weatherBtn.disabled = false; 
        weatherBtn.innerHTML = 'Get Weather'; 
    }
}