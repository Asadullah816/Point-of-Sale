import Input from "./../inputs/Input";
import Button from "../Buttens/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../Context/AuthContext";
const Register = () => {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setConformpassword] = useState("");

  const handleSubmit = (e) => {
    if (password !== password_confirmation) {
      e.preventDefault();
      alert("Password does not match!");
    }
    if (email === "" || password === "") {
      e.preventDefault();
      alert("Please fill in all required fields.");
    }
    e.preventDefault();
    register(name, email, password, password_confirmation);
  };
  return (
    <div className="flex justify-center items-center md:mt-30 lg:mt-0 h-screen bg-[var(--bg-primary)]">
      <div className="w-full max-w-5xl bg-white p-10 lg:py-5 rounded-md border border-gray-200 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-[var(--primary-color)] rounded-md flex items-center justify-center text-white text-2xl shadow-lg shadow-[#70e00044]">
              <i className="la la-user"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                Register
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
                typ="text"
                placeholder="Enter your name"
                label="Name"
                name="name"
                onChange={(e) => {
                  setName(e.target.value);
                }}
                required
              />
            </div>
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
                autoComplete="passsord"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                required
              />
            </div>
            <div className="space-y-1 ">
              <Input
                type="password"
                placeholder="Confirm your password"
                label="Comfirm Password"
                name="password_confirmation"
                onChange={(e) => {
                  setConformpassword(e.target.value);
                }}
                autoComplete="password_confirmation"
                required
              />
            </div>
            <Link to="/login" className="text-[var(--primary-color)]">
              Already have account!
            </Link>
          </div>
          <Button type="submit">Register</Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
