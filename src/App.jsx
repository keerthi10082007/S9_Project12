import { useState } from "react";
import "./App.css";

function App() {
  const [mode, setMode] = useState(null);

  return (
    <>
      <button onClick={() => setMode("login")}>open login</button>
      <button onClick={() => setMode("register")}>registration</button>

      {mode && (
        <div className="overlay" onClick={() => setMode(null)}>
          <div className="model" onClick={(e) => e.stopPropagation()}>
            <h2>{mode === "login" ? "Login" : "Registration"}</h2>

            <input type="text" placeholder="username" />
            <input type="password" placeholder="password" />

            {mode === "register" && (
              <input type="password" placeholder="confirm password" />
            )}

            <div className="actions">
              <button onClick={() => setMode(null)}>Cancel</button>
              <button>
                {mode === "login" ? "Login" : "Register"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
