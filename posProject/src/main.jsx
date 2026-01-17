import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import Card from "./components/cards/analytics.jsx";
import VehicleForm from "./components/forms/ProductForm.jsx";
import Addcategory from "./components/forms/AddCategory.jsx";
import Dailyexpenses from "./components/forms/Dailyexpenses.jsx";
import Warranty from "./components/tables/Warranty.jsx";
import Bikes from "./components/tables/Bikes.jsx";
import Batteries from "./components/tables/Batteries.jsx";
import Parts from "./components/tables/Parts.jsx";
import Payments from "./components/tables/Payments.jsx";
import Dues from "./components/tables/Dues.jsx";
import NotFound from "./components/pages/404.jsx";
import BatteryCategory from "./components/pages/BatteryCategory.jsx";
import PartCategory from "./components/pages/PartCategory.jsx";
import LoginForm from "./components/pages/LoginForm.jsx";
import Register from "./components/pages/Register.jsx";
import { AuthProvider } from "./Context/AuthContext.jsx";
import ProtectedRoute from "./Route/ProtectedRoutes.jsx";
import { PostProvider } from "./Context/PostContext";
import BikeDetails from "./components/pages/Bikedetails.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/",
        element: <Card />,
      },
      {
        path: "/addbike",
        element: <VehicleForm />,
      },
      {
        path: "/addcategory",
        element: <Addcategory />,
      },
      {
        path: "expenses",
        element: <Dailyexpenses />,
      },
      {
        path: "warranty",
        element: <Warranty />,
      },
      {
        path: "bikes",
        element: <Bikes />,
      },
      {
        path: "batteries",
        element: <Batteries />,
      },
      {
        path: "parts",
        element: <Parts />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
      {
        path: "payments",
        element: <Payments />,
      },
      {
        path: "dues",
        element: <Dues />,
      },
      {
        path: "bikecategories",
        element: <Addcategory />,
      },
      {
        path: "batterycategories",
        element: <BatteryCategory />,
      },
      {
        path: "partcategories",
        element: <PartCategory />,
      },
      {
        path: "bike/:id",
        element: <BikeDetails />,
      },
    ],
  },
  {
    path: "login",
    element: <LoginForm />,
  },
  {
    path: "register",
    element: <Register />,
  },
]);
createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <PostProvider>
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    </PostProvider>
  </AuthProvider>
);
