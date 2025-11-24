function App() {

  // Sample data for locations
  const data = [
    { id: 1, city: 'Herat', lat: 34.3529, lon: 62.2040 },
    { id: 2, city: 'Kabul', lat: 34.5553, lon: 69.2075 },
    { id: 3, city: 'Mazar-i-Sharif', lat: 36.7090, lon: 67.1109 },
    { id: 4, city: 'Kandahar', lat: 31.6289, lon: 65.7372 },
    { id: 5, city: 'Jalalabad', lat: 34.4344, lon: 70.4478 },
  ]

  return (
    <>
    <h1>Weather App</h1>

    <select>
      {
        data.map((location)=> (
          <option key={location.id} value={location.city}>
            {location.city}
          </option>
        ))
      }
    </select>
      
    </>
  )
}

export default App
//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
