

const WeatherDisplay = ({weatherData, city , error })=>(
    <div>
    {
        error?(
            <p>{typeof error === 'string' ? error : "City not found"}</p>
        ): weatherData ? (
            <div>
                <h2>Weather in {city}</h2>
                <p>Temperature: {weatherData.temperature}°C</p>
                <p>Humidity: {weatherData.humidity}%</p>
                <p>Wind Speed: {weatherData.windSpeed} km/h</p>
            </div>
        ) : null
    }
    </div>
)
export default WeatherDisplay