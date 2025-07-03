import { useState } from 'react'

import './App.css'
import { mockWeatherData } from './Data/mockWeatherData'
import SearchBar from './components/SearchBar'
import SearchHistory from './components/SearchHistory'
import WeatherDisplay from './components/WeatherDisplay'

function App() {

  const [city,setCity]=useState("")
  const [weatherData,setWeatherData]=useState(mockWeatherData)
  const [error,setError]=useState(false)
  const [history,setHistory]=useState([])

const handleSearch = () => {
  const normalizedCity = city.trim();
  if (normalizedCity === "") {
    setError("City name cannot be empty");
    setWeatherData(null);
    return;
  }
  console.log(mockWeatherData)
  const cityKey = Object.keys(mockWeatherData).find(
    key => key.trim().toLowerCase() === normalizedCity.toLowerCase()
  );
  if (cityKey) {
    setCity(cityKey); // Ensure city state matches the found key
  }
  const data = cityKey ? mockWeatherData[cityKey] : undefined;
  if (data) {
    console.log("Weather data for", cityKey, ":", data);
    setWeatherData(data);
    setError("");
    if (!history.includes(cityKey)) {
      setHistory([...history, cityKey]);
    }
  } else {
    setWeatherData(null);
    setError("city not found");
  }
};

const handleSelectCity = (selectedCity) => {
  setCity(selectedCity);
  const cityKey = Object.keys(mockWeatherData).find(
    key => key.toLowerCase() === selectedCity.toLowerCase()
  );
  const data = cityKey ? mockWeatherData[cityKey] : undefined;
  if (data) {
    setWeatherData(data);
    setError("");
    if (!history.includes(cityKey)) {
      setHistory([...history, cityKey]);
    }
  } else {
    setWeatherData(null);
    setError("city not found");
  }
};

  return (
   <>
 <div>
  <h1>Weather App</h1>
  <SearchBar
    city={city}
    setCity={setCity}
    handleSearch={handleSearch}
  />
  <WeatherDisplay weatherData={weatherData} city={city} error={error} />
  <SearchHistory history={history} onSelectCity={handleSelectCity} />
 </div>
   </>
  )
}

export default App
