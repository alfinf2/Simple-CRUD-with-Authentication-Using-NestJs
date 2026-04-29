import { useState } from "react";
import { api } from "../services/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();

    const res = await api.post("/auth/login", {
      username,
      password,
    });

    localStorage.setItem("token", res.data.access_token);
    window.location.href = "/dashboard";
  };

  return (
    <form
      onSubmit={handleLogin}
      className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow w-96"
    >
      <h1 className="text-xl font-bold mb-5 text-center">Login</h1>

      <input
        className="w-full mb-3 p-2 border rounded"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="w-full mb-5 p-2 border rounded"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="w-full bg-blue-600 text-white p-2 rounded">
        Login
      </button>
    </form>
  );
}