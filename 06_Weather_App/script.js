
const $ = id => document.getElementById(id);

const conditions = {
  0: "Clear",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Cloudy",
  45: "Foggy",
  48: "Foggy",
  51: "Drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Showers",
  82: "Heavy showers",
  95: "Thunderstorm",
  96: "Thunderstorm",
  99: "Thunderstorm"
};

const label = code => conditions[code] || "Variable conditions";

async function loadWeather(city) {
  $("status").textContent = "Loading...";

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!geoRes.ok) throw Error("City search failed.");

    const geo = await geoRes.json();

    if (!geo.results?.length) {
      throw Error("City not found. Try another name.");
    }

    const place = geo.results[0];

    const params = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      timezone: "auto",
      forecast_days: 5,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
      hourly: "temperature_2m,weather_code",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,uv_index_max"
    });

    const weatherRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?" + params
    );

    if (!weatherRes.ok) {
      throw Error("Weather data unavailable.");
    }

    const data = await weatherRes.json();
    const c = data.current;
    const d = data.daily;

    $("place").textContent = place.name;
    $("date").textContent = new Date().toLocaleDateString(
      undefined,
      { weekday: "long", day: "numeric", month: "short" }
    );

    $("condition").textContent = label(c.weather_code);
    $("temp").textContent = Math.round(c.temperature_2m);
    $("feels").textContent = Math.round(c.apparent_temperature);
    $("high").textContent = Math.round(d.temperature_2m_max[0]);
    $("low").textContent = Math.round(d.temperature_2m_min[0]);

    $("humidity").textContent = c.relative_humidity_2m + "%";
    $("wind").textContent = Math.round(c.wind_speed_10m) + " km/h";
    $("uv").textContent = d.uv_index_max[0] ?? "--";
    $("rain").textContent = c.precipitation + " mm";
    $("mark").textContent = Math.round(c.temperature_2m) + "°";

    renderHourly(data);
    renderDays(data);

    $("city").value = place.name;
    $("status").textContent = `Updated for ${place.name}.`;

  } catch (error) {
    $("status").textContent =
      error.message || "Could not load weather.";
  }
}

function renderHourly(data) {
  $("hours").innerHTML = "";

  const times = data.hourly.time;
  const now = new Date();

  let start = times.findIndex(time => new Date(time) >= now);
  if (start < 0) start = 0;

  for (let i = start; i < Math.min(start + 6, times.length); i++) {
    const time = new Date(times[i]);
    const timeLabel = i === start
      ? "Now"
      : time.toLocaleTimeString([], { hour: "numeric" });

    const hour = document.createElement("div");
    hour.className = "hour";

    const p = document.createElement("p");
    p.textContent = timeLabel;

    const temp = document.createElement("strong");
    temp.textContent =
      Math.round(data.hourly.temperature_2m[i]) + "°";

    const condition = document.createElement("p");
    condition.textContent = label(data.hourly.weather_code[i]);

    hour.append(p, temp, condition);
    $("hours").appendChild(hour);
  }
}

function renderDays(data) {
  $("days").innerHTML = "";

  data.daily.time.forEach((date, i) => {
    const row = document.createElement("div");
    row.className = "day";

    const name = document.createElement("strong");
    name.textContent = i === 0
      ? "Today"
      : new Date(date + "T12:00:00").toLocaleDateString(
          undefined, { weekday: "short" }
        );

    const condition = document.createElement("span");
    condition.textContent = label(data.daily.weather_code[i]);

    const temperatures = document.createElement("span");
    temperatures.textContent =
      `${Math.round(data.daily.temperature_2m_min[i])}° / ` +
      `${Math.round(data.daily.temperature_2m_max[i])}°`;

    row.append(name, condition, temperatures);
    $("days").appendChild(row);
  });
}

$("search").addEventListener("submit", event => {
  event.preventDefault();

  const city = $("city").value.trim();

  if (city) loadWeather(city);
});

loadWeather("Delhi");
