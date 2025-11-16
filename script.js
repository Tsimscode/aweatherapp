const apiKey = "7612b317d14bbe9d3c11ea4719fe91a6";

document.getElementById("searchBtn").addEventListener("click", getWeather);
document.getElementById("locationBtn").addEventListener("click", getWeatherByLocation);

function updateDateTime() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  };
  document.getElementById("datetime").textContent = now.toLocaleDateString("el-GR", options);
}

setInterval(updateDateTime, 1000);
updateDateTime();


function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (city === "") return alert("Πληκτρολόγησε μια πόλη!");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=el`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("Δεν βρέθηκε η πόλη!");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("weatherResult").classList.remove("hidden");
      document.getElementById("cityName").textContent = data.name;
      document.getElementById("temp").textContent = `Θερμοκρασία: ${data.main.temp}°C`;
      const temp = data.main.temp;
      document.getElementById("temp").textContent = `Θερμοκρασία: ${temp}°C`;
      changeBackground(temp);
      document.getElementById("description").textContent = data.weather[0].description;
      const iconCode = data.weather[0].icon;
      document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    })
    .catch(error => {
      alert(error.message);
    });
}

function getWeatherByLocation() {
  if (!navigator.geolocation) {
    alert("Ο browser σου δεν υποστηρίζει εντοπισμό τοποθεσίας.");
    return;
  }

  navigator.geolocation.getCurrentPosition(success, error);

  function success(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=el`;

    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error("Αποτυχία ανάκτησης δεδομένων τοποθεσίας!");
        return response.json();
      })
      .then(data => {
        document.getElementById("weatherResult").classList.remove("hidden");
        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temp").textContent = `Θερμοκρασία: ${data.main.temp}°C`;
        document.getElementById("description").textContent = data.weather[0].description;
        document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        const temp = data.main.temp;
        const weather = data.weather[0].main;
        const iconCode = data.weather[0].icon;
        const isDaytime = iconCode.includes("d");
        changeBackground(temp, weather, isDaytime);
      })
      .catch(err => alert("Σφάλμα: " + err.message));
  }

  function error() {
    alert("Δεν ήταν δυνατός ο εντοπισμός της τοποθεσίας σου 😢");
  }
}

function changeBackground(temp) {
  let color1, color2;

  if (temp < 5) {
    color1 = "#74ABE2"; color2 = "#5563DE"; 
  } else if (temp < 15) {
    color1 = "#6dd5fa"; color2 = "#2980b9"; 
  } else if (temp < 25) {
    color1 = "#fbc531"; color2 = "#e1b12c"; 
  } else {
    color1 = "#f85032"; color2 = "#e73827"; 
  }

  document.body.style.background = `linear-gradient(to top, ${color1}, ${color2})`;
}
