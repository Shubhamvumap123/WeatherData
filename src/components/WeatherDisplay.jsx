

const WeatherDisplay = ({weatherData, city , error })=>(
    <div>
    {
        error?(
            <p>City not found</p>
        ):(
            <div>
                <h2>Weather in {city}</h2>
                <p>Temperature: {weatherData.temperature}°C</p>
                <p>Humidity: {weatherData.humidity}%</p>
                <p>Wind Speed: {weatherData.windSpeed} km/h</p>
            </div>
        )
    }
    </div>
)
export default WeatherDisplay