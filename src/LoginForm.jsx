import React, { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
      ? setError("")
      : setError("Invalid email address");

  const isValid = email && !error && password.length >= 6;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) alert("Submitted!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto mt-20 p-4 border rounded-xl shadow"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          validateEmail(e.target.value);
        }}
        placeholder="Email"
        className="w-full border p-2 mb-1 rounded"
      />
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password (min 6 chars)"
        className="w-full border p-2 mb-3 rounded"
      />

      <button
        disabled={!isValid}
        className={`w-full p-2 rounded text-white ${
          isValid ? "bg-blue-500" : "bg-gray-400"
        }`}
      >
        Submit
      </button>
    </form>
  );
}
