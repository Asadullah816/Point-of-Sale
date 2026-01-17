import { Outlet } from "react-router-dom";
import DataTable from "../components/allComponents/Table";
import VehicleForm from "../components/forms/ProductForm";
import Card from "./../components/cards/analytics";
import Header from "./Header";

function Main({ isOpen }) {
  return (
    <div
      className={`flex h-full flex-1 flex-col px-10 ${
        isOpen ? "ms-64" : "ms-20"
      } transition-all duration-300 bg-[var(--bg-primary)]`}
    >
      <Header />
      <Outlet />
    </div>
  );
}
export default Main;
