import "./App.css";
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  return (
    <div class="formulaire">
      <div class="titre">Create account</div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          /*if (password !== newPassword) {
      setError('Les mots de passe ne correspondent pas');
    } else {*/
          alert("Account create");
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
          <input
            type="password"
            value={newPassword}
            placeholder="Password"
            onChange={(event) => {
              setNewPassword(event.target.value);
            }}
          />
          <button type="submit">Register</button>;
        </div>
      </form>
    </div>
  );
}

export default App;
