import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';


export default function InfoBox({info}){
const INIT_URL ="https://images.unsplash.com/photo-1641970304222-b2b332808a4b?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

   

const HOT_URL = "https://images.unsplash.com/photo-1470137660724-c60a8b7fc53e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const COLD_URL = "https://images.unsplash.com/photo-1485433592409-9018e83a1f0d?q=80&w=721&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
        <div className="InfoBox">



<div className="cardContainer">
   <Card

sx={{

width:400,

borderRadius:"20px",

overflow:"hidden",

boxShadow:"0 15px 35px rgba(0,0,0,.2)",

transition:"0.4s",

'&:hover':{

transform:"translateY(-8px)"

}

}}

>
      <CardMedia
        sx={{ height: 230 }}
        image={
          info.humidity > 80
          ? RAIN_URL
          : info.temp > 15
          ? HOT_URL
          : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
          info.humidity > 80
          ? <ThunderstormIcon/>
          : info.temp > 15
          ? <SunnyIcon />
          : <AcUnitIcon/>
        }
        </Typography>
        <Typography variant="body2" color="text.secondary" component={"span"}>
         <p>🌡 Temperature : {info.temp}°C</p>

        <p>💧 Humidity : {info.humidity}%</p>

        <p>🥶 Min Temp : {info.tempMin}°C</p>

         <p>☀ Max Temp : {info.tempMax}°C</p>

         <p>The weather  can be described as <i> {info.weather} </i> and feels like {info.feelslike}&deg;C</p>
        </Typography>
      </CardContent>
    
    </Card>
    </div>
        </div>
    );
}