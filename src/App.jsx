import "./App.css";
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = userState("");

  return (
    <div class="formulaire">
      <div class="titre">Create account</div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name && email && password) {
            alert("Account create");
          } else {
            setErrorMessage("Not correctly filled out");
          }
        }}
      >
        <div class="input-boxes">
          <input
            type="text"
            value={name}
            placeholder="Name"
            onChange={(event) => {
              // console.log(event.target.value);
              setName(event.target.value);
            }}
          />
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
          <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
          <button type="submit">Register</button>;
        </div>
      </form>
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
    </div>
  );
}

export default App;
