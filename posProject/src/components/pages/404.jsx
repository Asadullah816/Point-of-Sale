import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center  bg-gray-100 px-4 text-center">
      <div className="max-w-lg">
        <h1 className="text-9xl font-extrabold text-gray-300">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mt-4">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-600 mt-2">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg font-semibold shadow-lg hover:bg-[var(--secondary-color)] transition-colors"
        >
          Go Back Home
        </button>
      </div>
      {/* Optional illustration */}
      <div className="mt-10">
        <img
          src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
          alt="404 illustration"
          className="w-72 mx-auto"
        />
      </div>
    </div>
  );
};

export default NotFound;
