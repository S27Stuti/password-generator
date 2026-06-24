import { useState, useEffect } from "react";
import "./App.css";
import PasswordDisplay from "./components/PasswordDisplay";
import PasswordOptions from "./components/PasswordOptions";
import PasswordStrength from "./components/PasswordStrength";
import PasswordHistory from "./components/PasswordHistory";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [special, setSpecial] = useState(true);
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let chars = "";

    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (special) chars += "!@#$%^&*";

    if (!chars) {
      alert("Select at least one option");
      return;
    }

    let newPassword = "";

    for (let i = 0; i < length; i++) {
      newPassword += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setPassword(newPassword);

    setHistory((prev) => {
      const updated = [newPassword, ...prev];
      return updated.slice(0, 10);
    });
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const exportHistory = () => {
    const blob = new Blob([history.join("\n")], {
      type: "text/plain",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "password-history.txt";
    link.click();
  };

  const getStrength = () => {
    let score = 0;

    if (length >= 8) score++;
    if (length >= 12) score++;
    if (upper && lower) score++;
    if (numbers) score++;
    if (special) score++;

    if (score <= 2) return "Weak";
    if (score === 3) return "Medium";
    if (score === 4) return "Strong";
    return "Very Strong";
  };

  useEffect(() => {
    generatePassword();
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key === "Enter") {
        generatePassword();
      }

      if (e.ctrlKey && e.key === "c") {
        copyPassword();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, [password]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1>Password Generator</h1>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
<br/>
        <PasswordDisplay
          password={password}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          copyPassword={copyPassword}
          generatePassword={generatePassword}
          copied={copied}
        />

        <PasswordOptions
          length={length}
          setLength={setLength}
          upper={upper}
          setUpper={setUpper}
          lower={lower}
          setLower={setLower}
          numbers={numbers}
          setNumbers={setNumbers}
          special={special}
          setSpecial={setSpecial}
        />

        <PasswordStrength strength={getStrength()} />

        <PasswordHistory
          history={history}
          setPassword={setPassword}
        />

        <button className="export-btn" onClick={exportHistory}>
          Export History
        </button>
      </div>
    </div>
  );
}

export default App;