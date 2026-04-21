import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (values) => {
    setErrorMessage("");

    try {
      await login(values);
      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Login failed. Please check your details."
      );
    }
  };

  return (
    <AuthForm
      title="Welcome back"
      submitLabel="Login"
      onSubmit={handleSubmit}
      errorMessage={errorMessage}
      helperText="Use the email and password from your registered account."
    />
  );
}

export default LoginPage;
