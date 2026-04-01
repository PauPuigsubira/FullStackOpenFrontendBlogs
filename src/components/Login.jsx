const Login = ({
  username,
  setUsername,
  password,
  setPassword,
  handleSubmit
}) => {
  return (
    <section>
      <h2>Log in to application</h2>
      <form onSubmit={handleSubmit} aria-label="login" className="user-card">
      <label>
        Username:
        <input
          type="text"
          placeholder="testuser"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </label>
      <label>
        Password:
        <input
          type="password"
          placeholder="Test@123"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
      </label>
      <input
        type="submit"
        value="Login"
      />
    </form>
  </section>
  )
}

export default Login