import React from 'react';
import './App.css';

function App() {
  return (
    <div className="linkedin-clone">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="logo">in</div>
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search" />
            </div>
          </div>
          
          <div className="nav-right">
            <ul className="nav-icons">
              <li className="active">
                <span className="icon">🏠</span>
                <span className="label">Home</span>
              </li>
              <li>
                <span className="icon">👥</span>
                <span className="label">My Network</span>
              </li>
              <li>
                <span className="icon">💼</span>
                <span className="label">Jobs</span>
              </li>
              <li>
                <span className="icon">💬</span>
                <span className="label">Messaging</span>
              </li>
              <li>
                <span className="icon">🔔</span>
                <span className="label">Notifications</span>
              </li>
              <li className="profile-menu">
                <div className="avatar-small"></div>
                <span className="label">Me ▾</span>
              </li>
            </ul>
            <div className="nav-divider"></div>
            <div className="business-links">
              <div className="link-item">
                <span className="icon">🔲</span>
                <span className="label">For Business ▾</span>
              </div>
              <div className="premium-link">Try Premium for $0</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="main-layout">
        
        {/* Left Sidebar */}
        <aside className="left-sidebar">
          {/* Identity Card */}
          <div className="card identity-card">
            <div className="cover-photo"></div>
            <div className="profile-photo"></div>
            <div className="profile-info">
              <h2>MAGDALENA SOR...</h2>
              <p>Registered Nurse at Anowara Group - Fully integrated textile...</p>
              <p className="location">Dhaka, Dhaka</p>
            </div>
            <div className="company-info">
              <span className="company-logo">A</span>
              <span>Anowara Group - Fully integrated textile company</span>
            </div>
            <div className="premium-promo">
              <p>Access exclusive tools & insights</p>
              <strong>🟧 Try Premium for $0</strong>
            </div>
            <div className="analytics">
              <p>View all analytics</p>
            </div>
            <div className="connections">
              <div>
                <span>Connections</span>
                <span className="count">0</span>
              </div>
              <p>Grow your network</p>
            </div>
            <div className="saved-items">
              <ul>
                <li>🔖 Saved items</li>
                <li>👥 Groups</li>
                <li>📰 Newsletters</li>
                <li>📅 Events</li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Center Feed */}
        <section className="center-feed">
          
          {/* Onboarding / Job Search Card */}
          <div className="card promo-card">
            <div className="promo-header">
              <h2>Prepare for your job search</h2>
              <div className="close-btn">✕</div>
            </div>
            <p className="progress">0/3 complete</p>
            <div className="promo-banner">
              <div className="promo-illustration"></div>
            </div>
            <div className="promo-content">
              <p>Add your work experience and skills to show your strengths to recruiters</p>
              <button className="btn-primary">Update profile</button>
            </div>
            <div className="carousel-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>

          {/* Create Post Box */}
          <div className="card create-post-card">
            <div className="post-input-area">
              <div className="avatar-small"></div>
              <input type="text" placeholder="Start a post" className="post-input" />
            </div>
            <div className="post-actions">
              <button><span>▶️</span> Video</button>
              <button><span>🖼️</span> Photo</button>
              <button><span>📝</span> Write article</button>
            </div>
          </div>

          <div className="feed-sort">
            <hr />
            <span>Sort by: Top ▾</span>
          </div>

          {/* Recommended Section */}
          <div className="card recommendations-card">
            <h2>Recommended for you</h2>
            
            <div className="recommendation-item">
              <div className="rec-logo silom">S</div>
              <div className="rec-info">
                <h3>Siloam Training Center ✔️</h3>
                <p>Healthcare Training Center by Siloam Hospitals Group</p>
                <p className="social-proof">📈 People skilled in Nursing also follow these people</p>
              </div>
              <button className="btn-follow">+ Follow</button>
            </div>

            <div className="recommendation-item">
              <div className="rec-logo yunus"></div>
              <div className="rec-info">
                <h3>Muhammad Yunus</h3>
                <p>2006 Nobel Peace Prize Laureate & Former Chief Adviser of the Interim Government...</p>
                <p className="social-proof">📈 People who are in the industry also follow these people</p>
              </div>
              <button className="btn-follow">+ Follow</button>
            </div>

             <div className="recommendation-item">
              <div className="rec-logo jara"></div>
              <div className="rec-info">
                <h3>Dr Tasnim Jara ✔️</h3>
                <p>Teacher, Physician-Entrepreneur, and Science Communicator with 12 million followers</p>
                <p className="social-proof">📈 People who are in the industry also follow these people</p>
              </div>
              <button className="btn-follow">+ Follow</button>
            </div>
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="right-sidebar">
          
          {/* Puzzles Card */}
          <div className="card puzzles-card">
            <h2>Today's puzzles</h2>
            <ul className="puzzle-list">
              <li>
                <div className="puzzle-icon blue"></div>
                <div className="puzzle-details">
                  <h4>Patches #67</h4>
                  <p>Piece it together</p>
                </div>
                <span className="arrow">›</span>
              </li>
              <li>
                <div className="puzzle-icon orange"></div>
                <div className="puzzle-details">
                  <h4>Zip #432</h4>
                  <p>Complete the path</p>
                </div>
                <span className="arrow">›</span>
              </li>
              <li>
                <div className="puzzle-icon green"></div>
                <div className="puzzle-details">
                  <h4>Mini Sudoku #285</h4>
                  <p>The classic game, made mini</p>
                </div>
                <span className="arrow">›</span>
              </li>
              <li>
                <div className="puzzle-icon yellow"></div>
                <div className="puzzle-details">
                  <h4>Tango #593</h4>
                  <p>Harmonize the grid</p>
                </div>
                <span className="arrow">›</span>
              </li>
            </ul>
            <button className="show-more">Show more ▾</button>
          </div>

          {/* Add to feed Card */}
          <div className="card add-to-feed-card">
            <h2>Add to your feed</h2>
            
            <div className="feed-suggestion">
              <div className="suggestion-logo job">J</div>
              <div className="suggestion-info">
                <h3>Job Circular</h3>
                <p>Company • Information Services</p>
                <button className="btn-follow-small">+ Follow</button>
              </div>
            </div>

            <div className="feed-suggestion">
              <div className="suggestion-logo silom">S</div>
              <div className="suggestion-info">
                <h3>Siloam Training Center</h3>
                <p>Healthcare Training Center by Siloam...</p>
                <button className="btn-follow-small">+ Follow</button>
              </div>
            </div>
            
            <button className="view-all">View all recommendations →</button>
          </div>

          {/* Ad Card */}
          <div className="card ad-card">
             <div className="ad-content">
                <p className="ad-logo">LinkedIn</p>
                <h3>Your job search powered by your network</h3>
             </div>
          </div>

        </aside>
      </main>

      {/* Floating Messaging Tab */}
      <div className="messaging-tab">
        <div className="avatar-micro"></div>
        <span>Messaging</span>
        <div className="messaging-controls">
          <span>⋯</span>
          <span>📝</span>
          <span>^</span>
        </div>
      </div>
    </div>
  );
}

export default App;