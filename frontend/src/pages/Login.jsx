import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fillAdmin = () => {
  setFormData({
    email: "afrin@example.com",
    password: "1234",
  });
};

const fillUser = () => {
  setFormData({
    email: "test@test.com",
    password: "1234",
  });
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/auth/login",
        formData
      );

      login(res.data.user, res.data.token);

      alert("Login Successful");

      if (res.data.user.role === "admin") {
  navigate("/admin");
} else {
  navigate("/");
}
    } catch (error) {
      console.log(error);
      alert("Invalid Credentials");
    }
  };

  return (
  <div className="auth-container">
    <form
      className="auth-form"
      onSubmit={handleSubmit}
    >
      <h2>Welcome Back 💖</h2>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />

      <button type="submit">
        Login
      </button>

      <div className="quick-login">
  <p>Quick Login</p>

  <button
    type="button"
    onClick={fillUser}
  >
    Login as User
  </button>

  <button
    type="button"
    onClick={fillAdmin}
  >
    Login as Admin
  </button>
</div>
    </form>
  </div>
);
}

export default Login;