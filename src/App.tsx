import { useState } from "react";
import { getCurrentWeather } from "./api/api";
import type { WeatherData } from "./server/App";

// Define City interface
interface City {
  id: number;
  city: string;
  lat: number;
  lon: number;
}

// Sample data for locations
const cities = [
  { id: 1, name: "Herat", lat: 34.3529, lon: 62.204 },
  { id: 2, name: "Kabul", lat: 34.5553, lon: 69.2075 },
  { id: 3, name: "Mazar-i-Sharif", lat: 36.709, lon: 67.1109 },
  { id: 4, name: "Kandahar", lat: 31.6289, lon: 65.7372 },
  { id: 5, name: "Jalalabad", lat: 34.4344, lon: 70.4478 },
];

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData>();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;

    const selectionLocation: City = JSON.parse(value);

    getCurrentWeather(selectionLocation.lat, selectionLocation.lon).then(
      (res) => {
        setWeatherData(res);
      }
    );
  };

  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>

    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', backgroundColor: '#ddd', width: '400px' , height: '500px', borderRadius: '10px'}}>
      <h1>Weather App</h1>

      <h3>Pressure: {weatherData?.main?.pressure ?? "-"}</h3>
      <h3>
        Temperature: {weatherData?.main?.temp ? `${(
          weatherData.main.temp - 273.15
        ).toFixed(1)} °C` : "-"}
      </h3>
      <h3>Wind speed: {weatherData?.wind?.speed ?? "-"}</h3>

      <select onChange={handleChange} style={{padding: '5px'}}>
        {cities.map((city) => (
          <option key={city.id} value={JSON.stringify(city)}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
    </div>
  );
}

export default App;
//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
