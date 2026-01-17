import { usePost } from "../../Context/PostContext";
import React, { useState, useRef, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router-dom";
const BikeDetails = () => {
  const { id } = useParams();
  const { bikeDetails } = usePost();
  const [bikeData, setBikeData] = useState("");

  useEffect(() => {
    const showData = async () => {
      const data = await bikeDetails(id);
      setBikeData(data);
      console.log(bikeData.category.name);
    };
    showData();
  }, []);
  return (
    <div className=" bg-[var(--bg-primary)] min-h-screen flex justify-center">
      <ToastContainer />
      <div className="w-full  p-10 bg-white rounded-md border border-gray-200 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-white pb-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-[var(--primary-color)] rounded-md flex items-center justify-center text-white text-2xl shadow-lg shadow-[#70e00044]">
              <i className="la la-motorcycle"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                Bike Details
              </h2>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                Inventory Management
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column: Image Upload */}
          <div className="w-full lg:w-1/3">
            <label className="text-xs font-bold text-gray-500 uppercase mb-3 block tracking-wider">
              Bike Appearance
            </label>
            <div className="relative group cursor-pointer border-2 border-dashed border-gray-200 rounded-md h-64 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 hover:border-[var(--primary-color)] transition-all overflow-hidden">
              <>
                <img
                  src={bikeData.image_url}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                  <i className="la la-camera text-3xl"></i>
                </div>
              </>
            </div>
          </div>

          {/* Right Column: Fields */}
          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Category Selector */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase flex items-center gap-2">
                Category
              </label>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Category
                </label>
                {bikeData.category && (
                  <input
                    name="chassis"
                    type="disabled"
                    value={bikeData.category.name}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                    placeholder="Enter Chassis"
                  />
                )}
              </div>
            </div>

            {/* Chassis Number */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Chassis No
              </label>
              <input
                name="chassis"
                type="disabled"
                value={bikeData.chassis_no}
                // onChange={(e) => {
                //   setChassisNo(e.target.value);
                // }}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                placeholder="Enter Chassis"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Engine No
              </label>
              <input
                name="engine"
                type="disabled"
                value={bikeData.engine_no}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none font-mono"
                placeholder="Enter Engine"
              />
            </div>

            <div className="space-y-1 ">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Model Name
              </label>
              <input
                name="name"
                type="disabled"
                value={bikeData.name}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                placeholder="e.g. CBR 650R"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-[var(--secondary-color)] font-bold ">
                  PKR
                </span>
                <input
                  name="price"
                  type="disabled"
                  value={bikeData.price}
                  className="w-full p-2.5 pl-12 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Sale Price{" "}
                <span className="text-green-700">(if Product have sale!)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-[var(--secondary-color)] font-bold">
                  PKR
                </span>
                <input
                  name="sale_price"
                  type="disabled"
                  value={bikeData.sale_price}
                  className="w-full p-2.5 pl-12 bg-white border border-[var(--secondary-color)] rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row Actions */}
      </div>
    </div>
  );
};

export default BikeDetails;
