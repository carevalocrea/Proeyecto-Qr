import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    console.log("LoginPage ~ handleSubmit ~ success:", success);
    if (!success) navigate("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-white-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md p-6 rounded w-80 border border-gray-300"
      >
        <h2 className="text-2xl font-bold text-blue-600 mb-6">Login</h2>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <Button text={loading ? "Cargando..." : "Ingresar"} type="submit" disabled={loading} />
      </form>
    </div>
  );
}
