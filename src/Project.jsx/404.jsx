function NotFound() {
  return (
    <div className="page not-found">

      <Navbar />

      <div className="error-content">

        <span className="error-number">404</span>

        <h1>
          YOU'VE LEFT<br />
          <span>THE NEXUS.</span>
        </h1>

        <p>
          The page you're looking for<br />
          doesn't exist.
        </p>

        <Link to="/" className="home-btn">
          Return Home →
        </Link>

      </div>

      <div className="error-shape">
        ✦
      </div>

    </div>
  );
}