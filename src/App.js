import { useState } from "react";
import Form from "./components/Form";
import Weather from "./components/Weather";
const API_KEY = "888dff0617edf3decbabeaffba21e293";
const App = () => {
  const [data, setData] = useState({
    temperature: "",
    city: "",
    country: "",
    humidity: "",
    description: "",
    error: "",
  });

  const getWeather = async (e) => {
    e.preventDefault();
    const city = e.target.elements.city.value;
    const country = e.target.elements.country.value;
    const api = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}%2C${country}&appid=e36ed364400282e43250b6c4c0274d44`,
    );
    const res = await api.json();
    if (city && country) {
      setData({
        temperature: res.main.temp,
        city: res.name,
        country: res.sys.country,
        humidity: res.main.humidity,
        description: res.weather[0].description,
        error: "",
      });
    } else {
      setData({
        temperature: "",
        city: "",
        country: "",
        humidity: "",
        description: "",
        error: "Please Enter Data...",
      });
    }
  };
  return (
    <div className="wrapper">
      <div className="form-container">
        <Form getWeather={getWeather} />
        <Weather data={data} />
      </div>
    </div>
  );
};

export default App;
