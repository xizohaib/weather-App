let city = document.querySelector("#location");
let btn = document.querySelector("#search-btn");

let img = document.querySelector(".weather-image");
let temp = document.querySelector("#temp");
let temp_desc = document.querySelector("#temp-desc");

let humidity_percent = document.querySelector("#humidity-percent");
let wind_speed = document.querySelector("#wind-speed");

btn.addEventListener("click", () => {
    if (city.value.trim() === "") {
        alert("Please enter a city name");
        return;
    }
    checkWeather(city.value);
});

async function checkWeather(city_name) {
    const key = "df4d54209381af8dd708de3145fbfed4";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${key}&units=metric`;

    try {
        const weather = await fetch(url);
        const data = await weather.json();

        if (!weather.ok) {
            alert("City not found!");
            img.src = "./images/404.png";
            return;
        }

        temp.innerText = `${data.main.temp} °C`;
        temp_desc.innerText =
            data.weather[0].description.charAt(0).toUpperCase() +
            data.weather[0].description.slice(1);

        humidity_percent.innerText = `${data.main.humidity} %`;

        const windKmH = (data.wind.speed * 3.6).toFixed(1);
        wind_speed.innerText = `${windKmH} Km/H`;

        switch (data.weather[0].main.toLowerCase()) {
            case "clouds":
                img.src = "./images/cloud.png";
                break;
            case "clear":
                img.src = "./images/clear.png";
                break;
            case "mist":
                img.src = "./images/mist.png";
                break;
            case "rain":
                img.src = "./images/rain.png";
                break;
            case "snow":
                img.src = "./images/snow.png";
                break;
            default:
                img.src = "./images/default.png";
        }
    } catch (error) {
        alert("Network error. Please try again.");
        console.error(error);
    }
}
