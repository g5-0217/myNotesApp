function Register() {
  return (
    <div className="page">
      <Navbar />

      <div className="form-page">
        <div className="form-card">
          <h1>Register</h1>
          <p>Create your account to get started.</p>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />

          <button>Create Account →</button>

          <div className="small-text">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>
        </div>
      </div>

      <div className="orange-circle"></div>
    </div>
  );
}