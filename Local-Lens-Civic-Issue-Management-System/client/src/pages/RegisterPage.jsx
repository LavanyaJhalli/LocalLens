import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (values) => {
    setErrorMessage("");

    try {
      await register(values);
      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Registration failed. Please try again."
      );
    }
  };

  return (
    <AuthForm
      title="Create an account"
      submitLabel="Register"
      includeName
      onSubmit={handleSubmit}
      errorMessage={errorMessage}
      helperText="Create an account first, then use the same credentials on the login page."
    />
  );
}

export default RegisterPage;
