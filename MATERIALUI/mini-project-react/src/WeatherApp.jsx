import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
import "./WeatherApp.css";

export default function WeatherApp(){

const [weatherInfo, setWeatherInfo] = useState({
        city : "Delhi",
        feelslike: 24.84,
        temp:25.05,
        temp_min:25.05,
        temp_max:25.05,
        humidity: 47,
        weather: "haze",


});

let updateInfo = (newInfo)=>{
    setWeatherInfo(newInfo);
}


return(<div className="weatherApp">
    <h1>🌤 WeatherVista </h1>
<p style={{marginBottom:"25px"}}>
Search any city around the world
</p>
<SearchBox updateInfo={updateInfo}/>
<InfoBox info={weatherInfo}/>

</div>
);

}