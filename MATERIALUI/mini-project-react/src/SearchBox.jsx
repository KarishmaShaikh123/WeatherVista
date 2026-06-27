import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';


export default function SearchBox({updateInfo}) {
    let [city,setCity] = useState("");
    let [error,setError] = useState(false);
const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

let getWeatherInfo = async ()=>{
try{
     let response = await fetch (`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();
   

    let result = {
        city: city,
        temp : jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelslike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
    };
   
console.log(result);
return result;
}catch(err){
    throw err;
}
   
};



let handleChange = (event) => {
    setCity(event.target.value);
};

let handleSubmit = async(event) => {
   try{
      event.preventDefault();

      let newInfo = await getWeatherInfo();

      updateInfo(newInfo);
      setError(false);   // reset error
      setCity("");
   }
   catch(err){
      setError(true);
   }
};

    return (


        <div className="SearchBox">
      

            <form onSubmit={handleSubmit}>
               <TextField
  fullWidth
  placeholder="Enter City"
  variant="outlined"
  required
  value={city}
  onChange={handleChange}
  sx={{
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#fff",
      borderRadius: "12px",
      color: "#000", // Black input text

      "& fieldset": {
        borderColor: "#ccc",
      },

      "&:hover fieldset": {
        borderColor: "#2563eb",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#2563eb",
      },
    },

    "& input::placeholder": {
      color: "#666",
      opacity: 1,
    },
  }}
/>
                <br></br>
                <br>
                </br>
                 <Button 
                 variant="contained"
type="submit"
fullWidth

sx={{
mt:2,
height:50,
fontSize:18,
fontWeight:"bold",
borderRadius:3,
background:"#2563eb",

'&:hover':{
background:"#1d4ed8"
}
}}
                 onChange={handleChange} >
        Search
      </Button>
      {error && <p style={{color: "red"}}>No such place exists!</p>}
            </form>
        </div>
    );
}