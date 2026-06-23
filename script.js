const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

    const city =
    document.getElementById("cityInput").value;

    const result =
    document.getElementById("weatherResult");

    if(city === ""){
        result.innerHTML =
        "Please enter a city name";
        return;
    }

    try{

        const response =
        await fetch(
        `https://wttr.in/${city}?format=j1`
        );

        if(!response.ok){
            throw new Error("Weather not found");
        }

        const data =
        await response.json();

        result.innerHTML = `
            <h2>${city}</h2>
            <p>Temperature:
            ${data.current_condition[0].temp_C} °C</p>

            <p>Humidity:
            ${data.current_condition[0].humidity}%</p>

            <p>Wind Speed:
            ${data.current_condition[0].windspeedKmph} km/h</p>
        `;

    }catch(error){

        result.innerHTML =
        "Error fetching weather data";
    }
}
