import Sidebar from "./Sidebar";
import Main from "./Main";
import { useState } from "react";
import { Outlet } from "react-router-dom";

function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    console.log(isOpen ? "open" : "closed");
  };

  return (
    <div className="flex bg-[var(--bg-primary)]">
      <Sidebar toggleSidebar={toggleSidebar} isOpen={isOpen} />
      <Main isOpen={isOpen} />
    </div>
  );
}
export default Layout;
