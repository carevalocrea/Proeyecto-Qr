import { useState } from "react";
import { loginRequest } from "../api/authApi";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await loginRequest(email, password);
      localStorage.setItem("token", data.token); // guardar JWT
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en login");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
