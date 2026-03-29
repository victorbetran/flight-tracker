"use client";

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [airline, setAirline] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [flightData, setFlightData] = useState(null);
  const [error, setError] = useState(null);
  
  // Animation state for progress bar
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (flightData) {
      // Trigger animation smoothly after render
      const timer = setTimeout(() => {
        setProgress(flightData.progress);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setProgress(0);
    }
  }, [flightData]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!airline || !flightNumber) return;
    
    setLoading(true);
    setError(null);
    setFlightData(null);

    try {
      const res = await fetch(`/api/flight?airline=${encodeURIComponent(airline)}&flightNumber=${encodeURIComponent(flightNumber)}`);
      if (!res.ok) throw new Error("Failed to fetch flight data");
      const data = await res.json();
      setFlightData(data);
    } catch (err) {
      setError("Could not track flight. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>AntiGravity Tracker</h1>
      <p className={styles.subtitle}>Real-time global flight tracking experience</p>

      <form className={styles.searchForm} onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="Airline (e.g. Iberia)" 
          className={styles.inputField}
          value={airline}
          onChange={(e) => setAirline(e.target.value)}
          required
        />
        <div className={styles.divider}></div>
        <input 
          type="text" 
          placeholder="Flight No (e.g. IB3162)" 
          className={styles.inputField}
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
          required
        />
        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'Tracking...' : 'Track Flight'}
        </button>
      </form>

      {loading && <div className={styles.loadingSpinner}></div>}

      {error && <p style={{color: 'var(--status-delayed)', marginTop: '2rem'}}>{error}</p>}

      {flightData && (
        <div className={styles.flightCard}>
          <div className={styles.flightHeader}>
            <div className={styles.airlineInfo}>
              <span className={styles.flightNumber}>{flightData.flightNumber}</span>
              <span className={styles.airlineName}>{flightData.airline}</span>
            </div>
            <div className={`${styles.statusTag} ${flightData.status === 'On Time' ? styles.statusOnTime : styles.statusDelayed}`}>
              {flightData.status}
            </div>
          </div>

          <div className={styles.cities}>
            <div className={styles.cityBlock}>
              <span className={styles.airportCode}>{flightData.departure.airport}</span>
              <span className={styles.cityName}>{flightData.departure.city}</span>
            </div>
            
            <div className={`${styles.cityBlock} ${styles.cityBlockRight}`}>
              <span className={styles.airportCode}>{flightData.arrival.airport}</span>
              <span className={styles.cityName}>{flightData.arrival.city}</span>
            </div>
          </div>

          <div className={styles.progressSection}>
            <div className={styles.progressBarTrack}>
              <div 
                className={styles.progressBarFill} 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div 
              className={styles.airplaneIcon}
              style={{ left: `${progress}%` }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" fill="currentColor"/>
              </svg>
            </div>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Departure Time</span>
              <span className={styles.detailValue}>{flightData.departure.time}</span>
              <span className={styles.detailSub}>Terminal {flightData.departure.terminal} • Gate {flightData.departure.gate}</span>
            </div>
            <div className={`${styles.detailItem} ${styles.cityBlockRight}`}>
              <span className={styles.detailLabel}>Arrival Time</span>
              <span className={styles.detailValue}>{flightData.arrival.time}</span>
              <span className={styles.detailSub}>Terminal {flightData.arrival.terminal} • Gate {flightData.arrival.gate}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
