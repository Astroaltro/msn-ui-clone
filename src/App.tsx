import React from 'react';
import { 
  Search, Menu, Bell, Settings, User, 
  Sun, TrendingUp, ChevronRight, MoreHorizontal 
} from 'lucide-react';
import './App.css';

const MsnDashboard = () => {
  return (
    <div className="msn-app">
      {/* Top Header */}
      <header className="msn-header">
        <div className="header-left">
          <Menu className="icon-button" />
          <div className="brand-logo">
            <div className="ms-logo">
              <div className="ms-square bg-red"></div>
              <div className="ms-square bg-green"></div>
              <div className="ms-square bg-blue"></div>
              <div className="ms-square bg-yellow"></div>
            </div>
            <span className="brand-text">msn</span>
          </div>
        </div>

        <div className="header-center">
          <div className="search-bar">
            <input type="text" placeholder="Search the web..." />
            <Search className="search-icon" size={20} />
          </div>
        </div>

        <div className="header-right">
          <Bell className="icon-button" />
          <Settings className="icon-button" />
          <div className="profile-btn">
            <User size={18} />
            <span>Sign in</span>
          </div>
        </div>
      </header>

      {/* Sub Navigation */}
      <nav className="msn-nav">
        <ul className="nav-links">
          <li className="active">My Feed</li>
          <li>News</li>
          <li>Entertainment</li>
          <li>Sports</li>
          <li>Money</li>
          <li>Lifestyle</li>
          <li>Health</li>
          <li>Travel</li>
          <li>Autos</li>
          <li>Video</li>
        </ul>
      </nav>

      {/* Quick Widgets Bar */}
      <div className="msn-widgets-bar">
        <div className="widget-chip weather-chip">
          <Sun size={20} color="#eab308" />
          <div className="chip-data">
            <span className="chip-value">72°F</span>
            <span className="chip-label">Dinajpur</span>
          </div>
          <ChevronRight size={16} color="#64748b" />
        </div>
        <div className="widget-chip stocks-chip">
          <TrendingUp size={20} color="#22c55e" />
          <div className="chip-data">
            <span className="chip-value">S&P 500</span>
            <span className="chip-label text-green">+1.12%</span>
          </div>
          <ChevronRight size={16} color="#64748b" />
        </div>
        <div className="widget-chip stocks-chip">
          <TrendingUp size={20} color="#22c55e" />
          <div className="chip-data">
            <span className="chip-value">AAPL</span>
            <span className="chip-label text-green">+2.34%</span>
          </div>
          <ChevronRight size={16} color="#64748b" />
        </div>
      </div>

      <main className="msn-main-content">
        
        {/* Hero Section (Magazine Layout) */}
        <section className="hero-grid">
          {/* Main Hero Article */}
          <article className="hero-card main-hero">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Finance" />
            </div>
            <div className="card-content overlay-content">
              <span className="publisher">Global Finance • 2h ago</span>
              <h2>Global Markets Rally as Tech Sector Shows Unprecedented Growth in Q3</h2>
            </div>
          </article>

          {/* Secondary Articles */}
          <article className="hero-card sub-hero">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Sports" />
            </div>
            <div className="card-content">
              <span className="publisher">Sports Network • 4h ago</span>
              <h3>Championship Finals Set After Thrilling Overtime Victory</h3>
            </div>
          </article>

          <article className="hero-card sub-hero">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Lifestyle" />
            </div>
            <div className="card-content">
              <span className="publisher">Lifestyle Daily • 5h ago</span>
              <h3>10 Hidden Gem Destinations You Need to Visit This Summer</h3>
            </div>
          </article>
        </section>

        {/* Standard News Feed */}
        <section className="news-feed">
          {[
            { img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80", pub: "Tech Insider", time: "1h", title: "New AI Models Break Processing Speed Records" },
            { img: "https://images.unsplash.com/photo-1447015237013-0e80b2786ddc?w=400&q=80", pub: "Business Week", time: "3h", title: "Real Estate Markets Cool Down in Major Metros" },
            { img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80", pub: "Health Plus", time: "6h", title: "Study: Daily Walking Cuts Health Risks by 40%" },
            { img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&q=80", pub: "Auto World", time: "7h", title: "Next-Gen Electric Vehicles Promise 500-Mile Range" },
            { img: "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&q=80", pub: "Food & Wine", time: "8h", title: "The Ultimate Guide to Perfect Summer Grilling" },
            { img: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&q=80", pub: "Entertainment", time: "10h", title: "Streaming Services Announce Fall Lineup Changes" },
          ].map((item, idx) => (
            <article key={idx} className="feed-card">
              <div className="image-wrapper">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="card-content">
                <div className="card-meta">
                  <span className="publisher">{item.pub} • {item.time} ago</span>
                  <MoreHorizontal size={16} className="more-icon" />
                </div>
                <h4>{item.title}</h4>
              </div>
            </article>
          ))}
        </section>

      </main>
    </div>
  );
};

export default MsnDashboard;