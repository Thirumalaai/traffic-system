import React, { useState, useEffect, useCallback } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [traffic, setTraffic] = useState(null);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // 🕒 Live digital clock
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 🚗 Predict traffic - wrapped in useCallback to avoid warnings
  const predictTraffic = useCallback(() => {
    if (!city) {
      alert("Please enter a city name!");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const congestion = Math.floor(Math.random() * 100);
      const message =
        congestion > 70
          ? "🚨 Heavy Traffic! Please use alternate routes."
          : congestion > 40
          ? "⚠️ Moderate Traffic. Expect slight delays."
          : "✅ Roads are clear. Safe to travel!";

      const color =
        congestion > 70 ? "#ff4c4c" : congestion > 40 ? "#ffa500" : "#4caf50";

      setTraffic({
        city,
        congestion,
        message,
        color,
        time: new Date().toLocaleTimeString(),
      });

      setLoading(false);
    }, 1000);
  }, [city]);

  // 📍 Use device location
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported!");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCity(`Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`);
      },
      () => alert("Unable to access location.")
    );
  };

  // 🔄 Reset data
  const resetData = () => {
    setCity("");
    setTraffic(null);
  };

  // ♻️ Auto refresh every 10 seconds when traffic data is displayed
  useEffect(() => {
    if (!traffic) return;
    const interval = setInterval(() => {
      predictTraffic();
    }, 10000);
    return () => clearInterval(interval);
  }, [traffic, predictTraffic]);

  return (
    <div className="app">
      <h1>🚦 Real-Time Traffic Prediction & Alert System</h1>
      <p className="clock">🕒 {time}</p>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={useMyLocation}>📍 Use My Location</button>
      </div>

      <div className="button-row">
        <button onClick={predictTraffic} className="main-btn">
          {loading ? "Predicting..." : "Check Traffic"}
        </button>
        <button onClick={resetData} className="reset-btn">
          Reset
        </button>
      </div>

      {traffic && (
        <div
          className="result"
          style={{ borderLeft: `10px solid ${traffic.color}` }}
        >
          <h2>{traffic.city}</h2>
          <p>
            <strong>Congestion Level:</strong> {traffic.congestion}%
          </p>
          <p className="message" style={{ color: traffic.color }}>
            {traffic.message}
          </p>
          <small>Updated at: {traffic.time}</small>
        </div>
      )}

      <footer>© 2025 Real-Time Traffic Predictor | React Frontend</footer>
    </div>
  );
}

export default App;
