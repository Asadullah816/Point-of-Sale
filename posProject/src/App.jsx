import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { use } from "react";
import "./App.css";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import { Outlet } from "react-router-dom";
import Layout from "./layout/Layout";
import { useAuth } from "./Context/AuthContext";
import Main from "./layout/Main";

function App() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    console.log(isOpen ? "open" : "closed");
  };
  return user ? (
    <>
      <div className="flex bg-[var(--bg-primary)]">
        <Sidebar toggleSidebar={toggleSidebar} isOpen={isOpen} />

        <div
          className={`flex h-full flex-1 flex-col px-10 ${
            isOpen ? "ms-64" : "ms-20"
          } transition-all duration-300 bg-[var(--bg-primary)]`}
        >
          <Header />
          <Outlet />
        </div>
      </div>
    </>
  ) : (
    <div className="flex justify-center items-center md:mt-30 lg:mt-0 h-screen bg-[var(--bg-primary)] ">
      <Outlet />
    </div>
  );
}

export default App;
