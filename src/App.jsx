import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getWeather() {

    if (!city) return;

    setLoading(true);
    setError("");

    try {
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=37b8042ea950968f72c61844d4c37607&units=metric`
      );


      if (!response.ok) {
        throw new Error("City not found");
      }


      const data = await response.json();

      setWeather(data);

    } 
    catch(error) {

      setError(error.message);
      setWeather(null);

    }
    finally {

      setLoading(false);

    }

  }


  return (

    <div className="app">

      <h1>Weather App</h1>


      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
      />


      <button onClick={getWeather}>
        Search
      </button>


      {
        loading && <h3>Loading...</h3>
      }


      {
       error && <h3 className="error">{error}</h3>
      }


      {
        weather && 
        <WeatherCard weather={weather}/>
      }


    </div>

  );
}


export default App;