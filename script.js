// =============================================
//  WEATHER APP — Esperanza Reyna
//  Reemplaza 69161f31fb213a4738d8e4fd72971118 con tu key de OpenWeatherMap
// =============================================

const API_KEY = "69161f31fb213a4738d8e4fd72971118";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// ---- ELEMENTOS DEL DOM ----
const cityInput    = document.getElementById("city-input");
const searchBtn    = document.getElementById("search-btn");
const errorMsg     = document.getElementById("error-msg");
const loading      = document.getElementById("loading");
const weatherResult = document.getElementById("weather-result");
const quickBtns    = document.querySelectorAll(".quick-btn");

// ---- FUNCIÓN PRINCIPAL ----
async function getWeather(city) {
  if (!city.trim()) return;

  showLoading(true);
  hideError();
  hideResult();

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Ciudad no encontrada");
    }

    const data = await response.json();
    renderWeather(data);

  } catch (error) {
    showError();
  } finally {
    showLoading(false);
  }
}

// ---- RENDERIZAR DATOS ----
function renderWeather(data) {
  // Ciudad y país
  document.getElementById("city-name").textContent = data.name;
  document.getElementById("country-name").textContent = `${data.sys.country} · ${getLocalTime(data.timezone)}`;

  // Temperatura
  document.getElementById("temp-value").textContent = Math.round(data.main.temp);
  document.getElementById("feels-like").textContent = `${Math.round(data.main.feels_like)} °C`;

  // Descripción
  document.getElementById("weather-desc").textContent = data.weather[0].description;

  // Ícono
  const iconCode = data.weather[0].icon;
  document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  document.getElementById("weather-icon").alt = data.weather[0].description;

  // Stats
  document.getElementById("humidity").textContent   = `${data.main.humidity}%`;
  document.getElementById("wind").textContent       = `${Math.round(data.wind.speed * 3.6)} km/h`;
  document.getElementById("visibility").textContent = data.visibility ? `${(data.visibility / 1000).toFixed(1)} km` : "N/D";
  document.getElementById("pressure").textContent   = `${data.main.pressure} hPa`;
  document.getElementById("sunrise").textContent    = formatTime(data.sys.sunrise, data.timezone);
  document.getElementById("sunset").textContent     = formatTime(data.sys.sunset,  data.timezone);

  // Mostrar resultado
  showResult();
}

// ---- HELPERS DE TIEMPO ----
function formatTime(unixTimestamp, timezoneOffset) {
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  const hours   = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function getLocalTime(timezoneOffset) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utc + timezoneOffset * 1000);
  return local.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
}

// ---- UI HELPERS ----
function showLoading(show) {
  loading.classList.toggle("hidden", !show);
}

function showResult() {
  weatherResult.classList.remove("hidden");
}

function hideResult() {
  weatherResult.classList.add("hidden");
}

function showError() {
  errorMsg.classList.remove("hidden");
}

function hideError() {
  errorMsg.classList.add("hidden");
}

// ---- EVENTOS ----
searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather(cityInput.value);
});

quickBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const city = btn.dataset.city;
    cityInput.value = city;
    getWeather(city);
  });
});

// ---- CIUDAD INICIAL ----
getWeather("Ciudad de México");
