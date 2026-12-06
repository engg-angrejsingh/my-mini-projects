const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";
const AQI_API = "https://air-quality-api.open-meteo.com/v1/air-quality";
const REVERSE_GEO_API = "https://api.bigdatacloud.net/data/reverse-geocode-client";

const elements = {
    currentCard: document.getElementById("current-weather"),
    dayName: document.getElementById("day-name"),
    date: document.getElementById("date-text"),
    location: document.getElementById("location-text"),
    icon: document.getElementById("weather-icon"),
    temp: document.getElementById("weather-temp"),
    condition: document.getElementById("weather-condition"),
    precipitation: document.getElementById("precipitation-val"),
    humidity: document.getElementById("humidity-val"),
    wind: document.getElementById("wind-val"),
    aqiVal: document.getElementById("aqi-val"),
    aqiBadge: document.getElementById("aqi-badge"),
    daysList: document.getElementById("days-list"),
    searchForm: document.getElementById("search-form"),
    cityInput: document.getElementById("city-input"),
    gpsButton: document.getElementById("gps-button"),
    statusMsg: document.getElementById("status-msg")
};

let forecastDays = [];

function getWeatherInfo(code) {
    if (code === 0) return { label: "Clear Sky", icon: "ri-sun-line", theme: "sunny" };
    if (code <= 2) return { label: "Partly Cloudy", icon: "ri-sun-cloudy-line", theme: "partly-cloudy" };
    if (code === 3) return { label: "Overcast", icon: "ri-cloudy-line", theme: "cloudy" };
    if (code === 45 || code === 48) return { label: "Foggy", icon: "ri-mist-line", theme: "fog" };
    if (code >= 51 && code <= 57) return { label: "Drizzle", icon: "ri-drizzle-line", theme: "rain" };
    if (code >= 61 && code <= 67) return { label: "Rain", icon: "ri-rainy-line", theme: "rain" };
    if (code >= 71 && code <= 77) return { label: "Snow", icon: "ri-snowy-line", theme: "snow" };
    if (code >= 80 && code <= 82) return { label: "Heavy Showers", icon: "ri-heavy-showers-line", theme: "rain" };
    if (code >= 85 && code <= 86) return { label: "Snow Showers", icon: "ri-snowy-line", theme: "snow" };
    if (code >= 95) return { label: "Thunderstorm", icon: "ri-thunderstorms-line", theme: "thunderstorm" };
    return { label: "Cloudy", icon: "ri-cloudy-line", theme: "cloudy" };
}

function getAqiInfo(aqi) {
    if (aqi === null || aqi === undefined || Number.isNaN(aqi)) {
        return { label: "N/A", className: "" };
    }
    if (aqi <= 50) return { label: "Good", className: "aqi-good" };
    if (aqi <= 100) return { label: "Moderate", className: "aqi-moderate" };
    if (aqi <= 150) return { label: "Sensitive", className: "aqi-sensitive" };
    if (aqi <= 200) return { label: "Unhealthy", className: "aqi-unhealthy" };
    if (aqi <= 300) return { label: "Very Unhealthy", className: "aqi-very-unhealthy" };
    return { label: "Hazardous", className: "aqi-hazardous" };
}

function formatDate(dateString) {
    const dateObj = new Date(`${dateString}T00:00:00`);
    return {
        fullDay: dateObj.toLocaleDateString("en-US", { weekday: "long" }),
        shortDay: dateObj.toLocaleDateString("en-US", { weekday: "short" }),
        formatted: dateObj.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
    };
}

function setStatus(message = "", isError = false) {
    elements.statusMsg.textContent = message;
    elements.statusMsg.classList.toggle("error", isError);
}

function formatLocationLabel(place) {
    const cityName = place.city || place.locality || place.principalSubdivision || "Your Location";
    return place.countryCode ? `${cityName}, ${place.countryCode}` : cityName;
}

function renderSelectedDay(index) {
    const day = forecastDays[index];
    if (!day) return;

    elements.currentCard.dataset.weather = day.theme;
    elements.dayName.textContent = day.fullDay;
    elements.date.textContent = day.formattedDate;
    elements.date.setAttribute("datetime", day.rawDate);
    elements.icon.className = `${day.icon} weather-icon`;
    elements.temp.textContent = `${Math.round(day.temp)}°C`;
    elements.condition.textContent = day.label;

    elements.precipitation.textContent = `${day.precipitation}%`;
    elements.humidity.textContent = day.humidity !== null ? `${Math.round(day.humidity)}%` : "N/A";
    elements.wind.textContent = `${Math.round(day.wind)} km/h`;

    const aqiInfo = getAqiInfo(day.aqi);
    elements.aqiVal.textContent = day.aqi !== null ? Math.round(day.aqi) : "--";
    elements.aqiBadge.textContent = aqiInfo.label;
    elements.aqiBadge.className = `aqi-badge ${aqiInfo.className}`.trim();

    elements.daysList.querySelectorAll("li").forEach((item, idx) => {
        item.classList.toggle("active", idx === index);
    });
}

function renderForecastList() {
    elements.daysList.innerHTML = "";

    forecastDays.forEach((day, index) => {
        const li = document.createElement("li");
        if (index === 0) li.classList.add("active");
        li.setAttribute("tabindex", "0");
        li.setAttribute("role", "button");
        li.setAttribute("aria-label", `View weather for ${day.fullDay}`);

        li.innerHTML = `
            <i class="${day.icon}" aria-hidden="true"></i>
            <time datetime="${day.rawDate}">${day.shortDay}</time>
            <span class="day-temp">${Math.round(day.temp)}°C</span>
        `;

        li.addEventListener("click", () => renderSelectedDay(index));
        li.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                renderSelectedDay(index);
            }
        });

        elements.daysList.appendChild(li);
    });
}

// Shared helper to fetch live weather + AQI for any coordinates
async function fetchWeatherByCoords(latitude, longitude, locationLabel) {
    const weatherUrl =
        `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
        `&daily=weather_code,temperature_2m_max,precipitation_probability_max,wind_speed_10m_max,relative_humidity_2m_mean` +
        `&timezone=auto&forecast_days=4`;

    const aqiUrl =
        `${AQI_API}?latitude=${latitude}&longitude=${longitude}` +
        `&current=us_aqi&hourly=us_aqi&timezone=auto&forecast_days=4`;

    const [weatherRes, aqiRes] = await Promise.all([
        fetch(weatherUrl),
        fetch(aqiUrl).catch(() => null)
    ]);

    if (!weatherRes.ok) throw new Error("Weather service unavailable.");

    const weatherData = await weatherRes.json();
    const aqiData = aqiRes && aqiRes.ok ? await aqiRes.json() : null;

    const { current, daily } = weatherData;
    const currentAqi = aqiData?.current?.us_aqi ?? null;
    const hourlyAqi = aqiData?.hourly?.us_aqi ?? [];

    forecastDays = daily.time.map((rawDate, i) => {
        const dates = formatDate(rawDate);
        const code = i === 0 ? current.weather_code : daily.weather_code[i];
        const info = getWeatherInfo(code);
        const dayAqi = i === 0 ? currentAqi : (hourlyAqi[i * 24 + 12] ?? currentAqi);

        return {
            rawDate,
            fullDay: dates.fullDay,
            shortDay: dates.shortDay,
            formattedDate: dates.formatted,
            icon: info.icon,
            label: info.label,
            theme: info.theme,
            temp: i === 0 ? current.temperature_2m : daily.temperature_2m_max[i],
            precipitation: daily.precipitation_probability_max[i] ?? 0,
            humidity:
                i === 0
                    ? current.relative_humidity_2m
                    : (daily.relative_humidity_2m_mean?.[i] ?? null),
            wind: i === 0 ? current.wind_speed_10m : daily.wind_speed_10m_max[i],
            aqi: dayAqi
        };
    });

    elements.location.textContent = locationLabel;
    renderForecastList();
    renderSelectedDay(0);
    setStatus("");
}

// Search manually by city name
async function fetchWeatherByCity(city) {
    setStatus("Fetching live weather & AQI...");

    try {
        const geoRes = await fetch(
            `${GEO_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );
        if (!geoRes.ok) throw new Error("Location service unavailable.");

        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error(`City "${city}" not found. Try another name.`);
        }

        const place = geoData.results[0];
        const locationLabel = place.country_code
            ? `${place.name}, ${place.country_code}`
            : place.name;

        await fetchWeatherByCoords(place.latitude, place.longitude, locationLabel);
    } catch (error) {
        setStatus(error.message, true);
    }
}

// Get live GPS position as a Promise
function getBrowserPosition() {
    return new Promise((resolve, reject) => {
        if (!("geolocation" in navigator)) {
            reject(new Error("Geolocation not supported."));
            return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: false,
            timeout: 8000,
            maximumAge: 300000
        });
    });
}

// Detect user's location: GPS first, automatic IP geolocation fallback
async function detectUserLocation() {
    setStatus("Detecting your location...");
    elements.gpsButton?.classList.add("locating");

    try {
        // 1. Try exact browser GPS first
        const position = await getBrowserPosition();
        const { latitude, longitude } = position.coords;

        let locationLabel = "Current Location";
        try {
            const revRes = await fetch(
                `${REVERSE_GEO_API}?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            );
            if (revRes.ok) {
                const revData = await revRes.json();
                locationLabel = formatLocationLabel(revData);
            }
        } catch {
            // Keep default label if reverse geocoding fails
        }

        await fetchWeatherByCoords(latitude, longitude, locationLabel);
    } catch {
        // 2. Fallback to IP-based location if GPS is denied or blocked
        try {
            setStatus("Using approximate location...");
            const ipRes = await fetch(`${REVERSE_GEO_API}?localityLanguage=en`);
            if (!ipRes.ok) throw new Error("IP location unavailable.");

            const ipData = await ipRes.json();
            if (typeof ipData.latitude !== "number" || typeof ipData.longitude !== "number") {
                throw new Error("Could not determine coordinates.");
            }

            await fetchWeatherByCoords(
                ipData.latitude,
                ipData.longitude,
                formatLocationLabel(ipData)
            );
        } catch {
            // 3. Final fallback if offline or blocked by strict privacy filters
            setStatus("Location unavailable. Showing default city.", true);
            await fetchWeatherByCity("Paris");
        }
    } finally {
        elements.gpsButton?.classList.remove("locating");
    }
}

elements.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = elements.cityInput.value.trim();
    if (!city) {
        setStatus("Please enter a city name.", true);
        return;
    }
    fetchWeatherByCity(city);
    elements.cityInput.value = "";
});

elements.gpsButton?.addEventListener("click", detectUserLocation);

// Automatically track user location on startup
detectUserLocation();