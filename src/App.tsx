import React, { useState } from 'react';
import { 
  Search, MapPin, Sun, Cloud, CloudRain, 
  Wind, Droplets, ThermometerSun, Sunrise, Sunset, 
  ChevronDown, Activity, AlertCircle
} from 'lucide-react';
import './App.css';

const WeatherDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCelsius, setIsCelsius] = useState(false);
  const [expandedDay, setExpandedDay] = useState(null);

  // Helper function to handle live temperature conversions
  const t = (fahrenheit) => {
    if (isCelsius) return Math.round((fahrenheit - 32) * 5/9);
    return fahrenheit;
  };

  const toggleDay = (index) => {
    setExpandedDay(expandedDay === index ? null : index);
  };

  return (
    <div className="weather-dashboard fade-in">
      
      {/* Global Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="brand">
            <Sun className="icon-sun spin-slow" />
            <span className="brand-text">WeatherNow</span>
          </div>
          
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Search City or Zip Code" 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="search-icon" />
          </div>

          <div className="nav-controls">
            <div className="unit-toggle" onClick={() => setIsCelsius(!isCelsius)}>
              <span className={!isCelsius ? 'active-unit' : 'inactive-unit'}>°F</span>
              <span className="divider">|</span>
              <span className={isCelsius ? 'active-unit' : 'inactive-unit'}>°C</span>
            </div>
            <div className="location-btn hover-pulse">
              <MapPin size={18} />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        
        {/* Left Column */}
        <div className="left-column">
          
          {/* Animated Hero Card */}
          <section className="hero-card slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="hero-content">
              <h1 className="location-title">
                Dinajpur, Bangladesh <MapPin size={16} className="location-icon" />
              </h1>
              <p className="timestamp">As of 11:45 PM BDT</p>
              
              <div className="weather-primary">
                <div className="temp-info">
                  <div className="current-temp">{t(72)}°</div>
                  <div className="condition">Clear Skies</div>
                  <div className="high-low">Day {t(84)}° • Night {t(68)}°</div>
                </div>
                <div className="float-animation">
                  <Sun className="hero-icon" />
                </div>
              </div>
            </div>
            <div className="hero-decoration"></div>
          </section>

          {/* Expanded Weather Details Grid */}
          <section className="dashboard-card slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="card-header">
              <h2>Current Details</h2>
            </div>
            <div className="details-grid">
              
              <div className="detail-item interactive-hover">
                <div className="detail-label"><ThermometerSun size={18} /> Feels Like</div>
                <div className="detail-value">{t(74)}°</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '70%' }}></div></div>
              </div>

              <div className="detail-item interactive-hover border-left">
                <div className="detail-label"><Droplets size={18} /> Humidity</div>
                <div className="detail-value">65%</div>
                <div className="detail-sub text-blue">Dew Point: {t(60)}°</div>
              </div>

              <div className="detail-item interactive-hover border-top">
                <div className="detail-label"><Sun size={18} /> UV Index</div>
                <div className="detail-value text-orange">6 of 11</div>
                <div className="detail-sub">High - Protect skin</div>
              </div>

              <div className="detail-item interactive-hover border-top border-left">
                <div className="detail-label"><Activity size={18} /> Air Quality</div>
                <div className="detail-value text-green">42</div>
                <div className="detail-sub">Good (AQI)</div>
              </div>

            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="right-column">
          
          {/* Animated Radar Map Placeholder */}
          <section className="dashboard-card slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="card-header"><h2>Live Radar</h2></div>
            <div className="map-placeholder">
              <div className="radar-ping"></div>
              <button className="map-button">Open Interactive Map</button>
            </div>
          </section>

          {/* Interactive Accordion Forecast */}
          <section className="dashboard-card slide-up" style={{ animationDelay: '0.4s' }}>
             <div className="card-header"><h2>10-Day Forecast</h2></div>
             <div className="daily-list">
               {[
                 { day: 'Today', high: 84, low: 68, icon: <Sun size={24} color="#eab308" />, desc: 'Clear', humidity: '45%' },
                 { day: 'Tue 26', high: 86, low: 69, icon: <Sun size={24} color="#eab308" />, desc: 'Sunny', humidity: '50%' },
                 { day: 'Wed 27', high: 82, low: 68, icon: <CloudRain size={24} color="#3b82f6" />, desc: 'Showers', humidity: '85%' },
                 { day: 'Thu 28', high: 80, low: 66, icon: <Cloud size={24} color="#94a3b8" />, desc: 'Cloudy', humidity: '70%' },
               ].map((day, idx) => (
                 <div key={idx} className={`daily-wrapper ${expandedDay === idx ? 'expanded' : ''}`}>
                   <div className="daily-item" onClick={() => toggleDay(idx)}>
                     <div className="daily-day">{day.day}</div>
                     <div className="daily-condition">
                       {day.icon} <span>{day.desc}</span>
                     </div>
                     <div className="daily-temps">
                       <span className="high">{t(day.high)}°</span>
                       <span className="low">{t(day.low)}°</span>
                     </div>
                     <ChevronDown size={16} className={`chevron ${expandedDay === idx ? 'rotate' : ''}`} />
                   </div>
                   
                   {/* Expandable Details Section */}
                   <div className="daily-details">
                     <div className="detail-row">
                       <span><Droplets size={14}/> Humidity: {day.humidity}</span>
                       <span><Wind size={14}/> Wind: 10 mph</span>
                     </div>
                     <p className="detail-desc">Expect {day.desc.toLowerCase()} conditions throughout the day with highs near {t(day.high)}°.</p>
                   </div>
                 </div>
               ))}
             </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default WeatherDashboard;