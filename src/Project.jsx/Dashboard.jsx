function Dashboard() {
  return (
    <div className="dashboard-page">

      <aside className="sidebar">
        <div className="logo">NEXUS</div>

        <div className="menu">
          <div className="active">⌂ &nbsp; My NEXUS</div>
          <div>♡ &nbsp; My Courses</div>
          <div>↗ &nbsp; Progress</div>
          <div>✓ &nbsp; Certificates</div>
          <div>⚙ &nbsp; Settings</div>
        </div>

        <div className="logout">↪ &nbsp; Logout</div>
      </aside>


      <main className="dashboard">

        <div className="topbar">
          <div></div>
          <div className="user">U &nbsp; Username ▾</div>
        </div>

        <h1>Welcome Back!</h1>
        <p className="subtitle">Keep going! You're doing great.</p>


        <div className="stats">

          <div className="stat-card">
            <span>▣</span>
            <p>MY EVENTS</p>
            <h2>1</h2>
            <small>Upcoming</small>
          </div>

          <div className="stat-card">
            <span>♡</span>
            <p>FAVOURITES</p>
            <h2>3</h2>
            <small>Events</small>
          </div>

          <div className="stat-card">
            <span>▤</span>
            <p>MY BOOKINGS</p>
            <h2>2</h2>
            <small>Bookings</small>
          </div>

        </div>


        <div className="dashboard-grid">

          <div className="dashboard-card">
            <h3>Upcoming Event</h3>

            <div className="event">
              <div className="event-icon">▣</div>

              <div>
                <strong>TechFest</strong>
                <p>18 Oct 2026</p>
              </div>

              <span>→</span>
            </div>
          </div>


          <div className="dashboard-card">
            <h3>Quick Links</h3>

            <p>🟠 &nbsp; Browse Courses</p>
            <p>🟠 &nbsp; View Certificates</p>
            <p>🟠 &nbsp; Explore Events</p>
          </div>


          <div className="dashboard-card profile">
            <h3>Profile</h3>

            <div className="profile-info">
              <div className="avatar">U</div>

              <div>
                <strong>Username</strong>
                <p>username@email.com</p>
              </div>
            </div>

            <button>Edit Profile</button>
          </div>


          <div className="dashboard-card quote">
            <h3>Small steps</h3>
            <p>every day lead to</p>
            <strong>big results.</strong>
          </div>

        </div>

      </main>
    </div>
  );
}