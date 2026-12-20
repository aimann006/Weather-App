const BaseURL="https://api.openweathermap.org/data/2.5/weather";
const search =document.querySelector(".search");
const city=document.querySelector(".city");
const temperature=document.querySelector(".temperature");
const condition=document.querySelector(".condition");
const humidity=document.querySelector(".humidity");
const wind=document.querySelector(".wind");
const feelsLike=document.querySelector(".feelsLike");
const msg=document.querySelector(".msg");


search.addEventListener("keydown" , async function(event){
    if(event.key === "Enter"){
        if(search.value === ""){
            console.log("Please Enter a city name")
        }
        else{
            console.log("Searched!");
            const cityName=search.value;
            search.value="";
        console.log(search.value);

        try{
            const url=`${BaseURL}?q=${cityName}&appid=fb2271853e53549467ddd8262de1c3b1&units=metric`;
            let response=await fetch(url);
            let data =await response.json();
            if(!response .ok ){
                city.textContent = "";
    temperature.textContent = "";
    condition.textContent = "";

    document.querySelector(".details").style.display = "none";

    msg.textContent = "City not found!";

            }
            else{
                document.querySelector(".details").style.display = "flex";
                msg.textContent = "";
                city.textContent=`City: ${data.name}`;
                temperature.textContent=`${data.main.temp} °C`;
                condition.textContent=`Condition: ${data.weather[0].description}`;
                humidity.textContent=`💧Humidity: ${data.main.humidity}`;
                wind.textContent=`💨Wind: ${data.wind.speed}`;
                feelsLike.textContent=`Feels like: ${data.main.feels_like}`;

            }
        }
        catch(error){
        msg.innerText="Something went wrong. Please try again.";
        console.log(error);
        }
            }
    }
});