import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { loginUser }
from "../../services/auth.service";

import { useAuth }
from "../../context/AuthContext";

const LoginPage = () => {

  const navigate = useNavigate();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    setError("");

    try {

      const data = await loginUser({
        identifier,
        password
      });

      // save auth data
      login(data);

      // redirect by role
      if (data.user.role === "STUDENT") {
        navigate("/student");
      }

      if (data.user.role === "HOD") {
        navigate("/hod");
      }

      if (data.user.role === "DEAN") {
        navigate("/dean");
      }

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Login failed"
      );
      console.log(error);
      

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-100"
      >

        <h1 className="text-3xl font-bold mb-2 text-center">
          University Portal
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Login with your matric or staff number
        </p>

        {/* ERROR */}
        {
          error && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
              {error}
            </div>
          )
        }

        {/* IDENTIFIER */}
        <input
          type="text"
          placeholder="Matric No / Staff No"
          className="border w-full p-3 rounded mb-4"
          value={identifier}
          onChange={(e) =>
            setIdentifier(e.target.value)
          }
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          className="border w-full p-3 rounded mb-6"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white w-full p-3 rounded-lg hover:opacity-90 cursor-pointer transition"
        >

          {
            loading
              ? "Logging in..."
              : "Login"
          }

        </button>

      </form>

    </div>
  );
};

export default LoginPage;