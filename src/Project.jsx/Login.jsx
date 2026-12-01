function Login() {
  return (
    <div className="page">
      <Navbar />

      <div className="form-page">
        <div className="form-card">
          <h1>Login</h1>
          <p>Enter your details to access your account.</p>

          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <div className="remember">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <span>Forgot password?</span>
          </div>

          <button>Login →</button>

          <div className="or">OR</div>

          <button className="social">G &nbsp; Continue with Google</button>
          <button className="social">● &nbsp; Continue with GitHub</button>
        </div>
      </div>

      <div className="orange-circle"></div>
    </div>
  );
}