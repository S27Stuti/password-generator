function PasswordStrength({ strength }) {

  let active = 1;
  let color = "#ff4d4d";

  if (strength === "Medium") {
    active = 2;
    color = "#facc15";
  }

  if (strength === "Strong") {
    active = 3;
    color = "#22c55e";
  }

  if (strength === "Very Strong") {
    active = 4;
    color = "#00ff88";
  }

  return (
    <div className="strength-box">

      <h3>{strength}</h3>

      <div className="strength-circles">
        {[1,2,3,4].map((item) => (
          <span
            key={item}
            className="circle"
            style={{
              background:
                item <= active
                ? color
                : "#ddd"
            }}
          />
        ))}
      </div>

    </div>
  );
}

export default PasswordStrength;