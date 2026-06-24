function PasswordOptions({
  length,
  setLength,
  upper,
  setUpper,
  lower,
  setLower,
  numbers,
  setNumbers,
  special,
  setSpecial,
}) {
  return (
    <div className="options">
      <h3>Options</h3>

      <label>
        Password Length : {length}
      </label>

      <input
        type="range"
        min="4"
        max="64"
        value={length}
        onChange={(e) =>
          setLength(Number(e.target.value))
        }
      />

<div className="length-row">
  <span>Password Length</span>
  <span>{length}</span>
</div>



      <label>
        <input
          type="checkbox"
          checked={upper}
          onChange={() => setUpper(!upper)}
        />
        Uppercase Letters
      </label>

      <label>
        <input
          type="checkbox"
          checked={lower}
          onChange={() => setLower(!lower)}
        />
        Lowercase Letters
      </label>

      <label>
        <input
          type="checkbox"
          checked={numbers}
          onChange={() =>
            setNumbers(!numbers)
          }
        />
        Numbers
      </label>

      <label>
        <input
          type="checkbox"
          checked={special}
          onChange={() =>
            setSpecial(!special)
          }
        />
        Special Characters
      </label>
    </div>
  );
}

export default PasswordOptions;