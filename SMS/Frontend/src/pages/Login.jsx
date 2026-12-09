import { useState } from "react";
import { loginStudent } from "../services/StudentAPI.jsx";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginStudent({
        email: email,
        password: password
      });

      alert(response.message || "Login successful!");

      // Clear the form after successful login
      setEmail("");
      setPassword("");

    } catch (error) {
      alert(
        error.response?.data?.message || error.message || "Login failed"
      );
    }
  };

  return (
    <div className="flex flex-1 justify-center items-center">
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 w-80 p-6 border rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-bold text-center">
          Student Login
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;