const logoButton = document.getElementById("logoBtn");
const mainSection = document.querySelector("main")

const aboutSection = document.getElementById("about");
const statusSection = document.getElementById("status");

logoButton.addEventListener("click", () => {
    mainSection.classList.toggle("expand")
    mainSection.style.transition = "0.3s ease"
    console.log("Activated!");

    aboutSection.classList.toggle("sectionFormat");
    aboutSection.style.transition = "0.3s ease"

    statusSection.classList.toggle("sectionFormat");
    statusSection.style.transition = "0.3s ease"
});

// Username and Date/Time

let username = localStorage.getItem("username");

if (!username) {
  while (true) {
    username = prompt("Enter name:");
    if (username && username.trim() !== "") {
      // Save to localStorage
      localStorage.setItem("username", username);
      break;
    } else {
      console.warn("Invalid name, try again!");
    }
  }
}

const introduction = document.getElementById("introduction");

const hour = new Date().getHours();
const now = new Date();

if (hour < 12) {
  message = `Good morning, ${username}!`;
} else if (hour < 18) {
  message = `Good afternoon, ${username}!`;
} else {
  message = `Good evening, ${username}!`;
}

introduction.innerHTML = `<h1>${message}</h1> <p>It is currently: ${now}</p>`;





// Weather Display (fix the div part)


let currentCity = localStorage.getItem("city");

if (!currentCity) {
  while (true) {
    currentCity = prompt("Enter city to remember the weather:");
    if (currentCity && currentCity.trim() !== "") {
      // Save to localStorage
      localStorage.setItem("city", currentCity);
      break;
    } else {
      console.warn("Invalid city, try again!");
    }
  }
}




// Function to get weather for a city
async function getWeather(city = currentCity) {

  const response = await fetch(`https://wttr.in/${city}?format=j1`);
  const data = await response.json();

  const current = data.current_condition[0];

  const currentWeatherSection = document.getElementById("currentWeather");
  const forecastSection = document.getElementById("forecast");
  currentWeatherSection.classList.remove("hidden");
  forecastSection.classList.remove("hidden");

  document.getElementById("cityName").textContent = city;
  document.getElementById("temp").textContent = current.temp_C + " °C";
  document.getElementById("desc").textContent = current.weatherDesc[0].value;
  document.getElementById("feels").textContent = "Feels like: " + current.FeelsLikeC + " °C";
  document.getElementById("humidity").textContent = "Humidity: " + current.humidity + "%";

  const description = current.weatherDesc[0].value.toLowerCase();
  let icon = "🌤️";
  if (description.includes("overcast") || description.includes("cloud") || description.includes("cloudy")) {
    icon = "☁️";
  } else if (description.includes("rain") || description.includes("rainy")) {
    icon = "🌧️";
  } else if (description.includes("snow") || description.includes("snowy")) {
    icon = "❄️";
  } else if (description.includes("sun") || description.includes("sunny") || description.includes("clear")) {
    icon = "☀️";
  }
  document.getElementById("icon").textContent = icon;

  const forecastDiv = document.getElementById("forecastDays");
  forecastDiv.innerHTML = ""; // clear old forecast

  for (let i = 0; i < 3; i++) {
    const day = data.weather[i];
    if (!day) continue; // skip if day data is missing


    const dayDiv = document.createElement("div");
    dayDiv.className = "forecast-day";

    const dayDesc = day.hourly[0].weatherDesc[0].value.toLowerCase();
    let dayIcon = "🌤️"; // default icon
    if (dayDesc.includes("overcast") || dayDesc.includes("cloud") || dayDesc.includes("cloudy")) {
      dayIcon = "☁️";
    } else if (dayDesc.includes("rain") || dayDesc.includes("rainy")) {
      dayIcon = "🌧️";
    } else if (dayDesc.includes("snow") || dayDesc.includes("snowy")) {
      dayIcon = "❄️";
    } else if (dayDesc.includes("sun") || dayDesc.includes("sunny") || dayDesc.includes("clear")) {
      dayIcon = "☀️";
    }

    dayDiv.innerHTML = `
      <p>${day.date}</p>
      <div class="emoji">${dayIcon}</div>
      <p>Avg: ${day.avgtempC} °C</p>
      <p class="forecast-desc">${day.hourly[0].weatherDesc[0].value}</p>
    `;

    forecastDiv.appendChild(dayDiv);
  }
}

const searchButton = document.getElementById("getWeather");
const cityInput = document.getElementById("cityInput");

searchButton.addEventListener("click", () => {
  const city = cityInput.value;
  if (city) {
    getWeather(city);
  }
});

cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    getWeather(event.target.value);
  }
});

getWeather();






// To-Do List

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");


// Checking JSON

const todoItemsArray = JSON.parse(localStorage.getItem("todos")) || [];
renderTodos();

// Add Button

addBtn.addEventListener("click", () => {
    const todoString = todoInput.value.trim();
    todoItemsArray.push(todoString);
    localStorage.setItem("todos", JSON.stringify(todoItemsArray))
    renderTodos();
    todoInput.value = "";
});


// Render Todos

function renderTodos() {
    todoList.innerHTML = "";
    todoItemsArray.forEach((item, index) => {
        const newListItem = document.createElement("li");
        newListItem.textContent = item;


        // Removing todo from list
        const removeItemBtn = document.createElement("button");
        removeItemBtn.textContent = "❌";
        removeItemBtn.addEventListener("click", () => {
            todoItemsArray.splice(index, 1);
            localStorage.setItem("item", JSON.stringify(todoItemsArray));
            renderTodos();
        });
        newListItem.appendChild(removeItemBtn);
        todoList.appendChild(newListItem);
    });
};





// Note System
// Load saved note on page load
document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("myNote");
    if (saved) {
        document.getElementById("savedNote").textContent = saved;
        document.getElementById("noteInput").value = saved;
    }
});

// Save note
document.getElementById("saveNoteBtn").addEventListener("click", () => {
    const note = document.getElementById("noteInput").value;
    localStorage.setItem("myNote", note);
    document.getElementById("savedNote").textContent = note;
});