const api_key = "88e58d353c3212f80d19881c3aeacd65";
const btn = document.getElementById("info-btn");
const input = document.getElementById("City-Name");
const infobox = document.querySelector(".info");
const cityname = document.getElementById("city-name");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const speed = document.getElementById("Speed");
const dateTime = document.getElementById("date-time");
btn.addEventListener("click", function (e) {
    e.preventDefault();
    const city = input.value.trim();
    if(city == ""){
        alert("Enter a city name");
        return;
    }
    getWeather(city);
});
async function getWeather(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
    try{
        const response = await fetch(url);
        const data = await response.json();
        if(data.cod != 200){
            alert("No data found");
            infobox.style.display = "none";
            return;
        }
        updateUI(data);
    }catch(error){
        console.log("Aye we fucked up : ",error);
    }
}
function updateUI(data) {
    cityname.innerText = data.name;
    temp.innerText = data.main.temp + "°C";
    desc.innerText = data.weather[0].description;
    speed.innerText = data.wind.speed + " m/s";
    const timestamp = (data.dt + data.timezone) * 1000;
    const dateObj = new Date(timestamp);
    dateTime.innerText = dateObj.toLocaleString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
    });
    infobox.style.display = "flex";
}