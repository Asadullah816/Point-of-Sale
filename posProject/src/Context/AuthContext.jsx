import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:8000",
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
  withCredentials: true,
});
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saveUser = localStorage.getItem("user_session");
    return saveUser ? JSON.parse(saveUser) : null;
  });
  const [loading, setLoading] = useState(false);

  //   useEffect(() => {
  //     const checkUser = async () => {
  //       try {
  //         const res = await axios.get("/api/");
  //         setUser(res);
  //       } catch (err) {
  //         setUser(null);
  //       } finally {
  //         setLoading(false);
  //       }
  //     };
  //     checkUser();
  //   }, []);
  // Helper to extract the XSRF-TOKEN cookie manually
  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2)
      return decodeURIComponent(parts.pop().split(";").shift());
    return null;
  };

  const login = async (email, password) => {
    try {
      await api.get("/sanctum/csrf-cookie");
      const res = await api.post("/api/login", {
        email: email,
        password: password,
      });

      console.log("Login ");
      setUser(() => {
        localStorage.setItem("user_session", JSON.stringify(res.data.user));
      });
      console.log(user, "User LOGIN:::::", res.data.user);
      console.log(res);
      return res.data;
    } catch (err) {
      if (err.response?.status === 500) {
        console.error(err.response.data.message);
      }
      console.error("Login Error:", err.response?.data || err.message);
      throw err;
    }
  };
  const register = async (name, email, password, password_confirmation) => {
    try {
      await api.get("/sanctum/csrf-cookie");
      const res = await api.post("api/register", {
        name: name,
        email: email,
        password: password,
        password_confirmation: password_confirmation,
      });
      console.log(res);
    } catch (err) {
      console.log(err);
      if (err.response?.status === 419) {
        console.error(
          "CSRF Fix Failed: Check if Laravel SESSION_DOMAIN matches your React URL.",
          err
        );
      }
    }
  };
  const logout = async () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
  };
  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
