import Input from "../inputs/Input";
import Button from "../Buttens/Button";
import { useState } from "react";
import Select from "../inputs/Select";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
const LoginForm = () => {
  const [error, setError] = useState("");
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const Navigate = useNavigate();
  const handleSubmit = async (e) => {
    if (email === "" || password === "") {
      e.preventDefault();
      alert("Please fill in all required fields.");
    }
    e.preventDefault();
    try {
      e.preventDefault;
      await login(email, password);
      console.log("login from react login");
      Navigate("/");
    } catch (err) {
      console.log("error from react", err.response.data.message);
      setError(err.response.data.message);
      console.log(setError);
    }
  };
  return (
    <div className="flex justify-center items-center md:mt-30 lg:mt-0 h-screen bg-[var(--bg-primary)]">
      <div className="w-full max-w-5xl bg-white p-10 rounded-md border border-gray-200 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-[var(--primary-color)] rounded-md flex items-center justify-center text-white text-2xl shadow-lg shadow-[#70e00044]">
              <i className="la la-user"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                Login
              </h2>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                Accounts Management
              </p>
            </div>
          </div>
        </div>

        <form
          className="p-8 flex flex-col gap-5 justify-center items-center"
          onSubmit={handleSubmit}
        >
          <div className="grid md:grid-cols-1 grid-cols-1 gap-5 w-full">
            <div className="space-y-1">
              <Input
                typ="email"
                placeholder="Enter your email"
                label="Email"
                name="email"
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                required
              />
            </div>
            <div className="space-y-1 ">
              <Input
                type="password"
                placeholder="Enter your password"
                label="Password"
                name="password"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                required
              />
            </div>
            <Link to="/register" className="text-[var(--primary-color)]">
              {" "}
              Don't have accunt?
            </Link>
          </div>

          <Button type="submit">Login</Button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
