import React, { useState } from 'react';
import axios from 'axios';
import './Weather.css';
import { Link } from 'react-router-dom';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) {
      setError('Vui lòng nhập tên thành phố!');
      return;
    }
    setLoading(true);
    setWeather(null);
    setError('');
    try {
      const response = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(response.data);
    } catch (err) {
      setError('Không tìm thấy thành phố. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Link to="/" className="back-to-home-btn">
        &#8592;
      </Link>
      <div className="container">
        <h1>Thời tiết</h1>
        <form onSubmit={fetchWeather} className="weather-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Nhập tên thành phố..."
          />
          <button type="submit">Xem</button>
        </form>

        {loading && <p>Đang tải dữ liệu...</p>}
        {error && <p className="error">{error}</p>}
        {weather && (
          <div className="weather-info">
            <h2>Thời tiết tại {weather.nearest_area[0].areaName[0].value}</h2>
            <p>Nhiệt độ: {weather.current_condition[0].temp_C}°C</p>
            <p>Tình trạng: {weather.current_condition[0].weatherDesc[0].value}</p>
            <p>Độ ẩm: {weather.current_condition[0].humidity}%</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Weather;