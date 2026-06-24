function PasswordDisplay({
  password,
  showPassword,
  setShowPassword,
  copyPassword,
  generatePassword,
  copied,
}) {
  return (
    <div className="password-box">
      <input
        type={showPassword ? "text" : "password"}
        value={password}
        readOnly
      />

      <div className="btn-group">
        <button
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide" : "Show"}
        </button>

        <button onClick={copyPassword}>
          Copy
        </button>

        <button onClick={generatePassword}>
          Generate
        </button>
      </div>

      {copied && (
        <p className="success">
          Password Copied Successfully!
        </p>
      )}
    </div>
  );
}

export default PasswordDisplay;