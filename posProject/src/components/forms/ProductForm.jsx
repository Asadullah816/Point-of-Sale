import React, { useState, useRef, useEffect } from "react";
import Button from "./../Buttens/Button";
import api from "./../../Context/Axios";
import { usePost } from "../../Context/PostContext";
import { ToastContainer, toast } from "react-toastify";
const VehicleForm = () => {
  const fileInputRef = useRef(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [chassis_no, setChassisNo] = useState("");
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [engine_no, setEngine_no] = useState("");
  const [bikes_categories_id, setCateID] = useState("");
  const [price, setPrice] = useState("");
  const [sale_price, setSalePrice] = useState("");
  const [categories, setCategories] = useState([]);
  const { addBike } = usePost();
  const success = () => toast.success("Bike added successfully!");
  useEffect(() => {
    api.get("api/categories").then((res) => setCategories(res.data.categories));
  }, []);
  console.log(categories);
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(e.target.files[0]);
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(image.name);
    try {
      if (
        name === "" ||
        chassis_no === "" ||
        engine_no === "" ||
        bikes_categories_id === "" ||
        price === "" ||
        image === ""
      ) {
        toast.error("Please fill all required fields.");
        return;
      }
      const res = await addBike(
        name,
        chassis_no,
        image,
        engine_no,
        bikes_categories_id,
        price,
        sale_price,
        {
          headers: {
            "Content-Type": "multipart/form-data", // let Axios handle it
          },
        }
      );
      console.log();
      if (res && res.success) {
        setName("");
        setChassisNo("");
        setEngine_no("");
        setCateID("");
        setPrice("");
        setSalePrice("");
        setImage("");
        setPreviewImage(null);
        success();
      }
      if (res && !res.success) {
        toast.error(res.message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className=" bg-[var(--bg-primary)] min-h-screen flex justify-center">
      <ToastContainer />
      <div className="w-full max-w-5xl bg-white rounded-md border border-gray-200 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-[var(--primary-color)] rounded-md flex items-center justify-center text-white text-2xl shadow-lg shadow-[#70e00044]">
              <i className="la la-motorcycle"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                Add New Bike
              </h2>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                Inventory Management
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-8"
          encType="multipart/form-data"
        >
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Left Column: Image Upload */}
            <div className="w-full lg:w-1/3">
              <label className="text-xs font-bold text-gray-500 uppercase mb-3 block tracking-wider">
                Bike Appearance
              </label>
              <div
                onClick={() => fileInputRef.current.click()}
                className="relative group cursor-pointer border-2 border-dashed border-gray-200 rounded-md h-64 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 hover:border-[var(--primary-color)] transition-all overflow-hidden"
              >
                {previewImage ? (
                  <>
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                      <i className="la la-camera text-3xl"></i>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <i className="la la-cloud-upload-alt text-5xl text-gray-300 group-hover:text-[var(--primary-color)] transition-colors"></i>
                    <p className="mt-2 text-sm text-gray-500 font-medium">
                      Click to upload bike image
                    </p>
                    <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
                  </div>
                )}
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
                accept="image/*"
              />
            </div>

            {/* Right Column: Fields */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              {/* Category Selector */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase flex items-center gap-2">
                  Category
                </label>
                <select
                  name="category"
                  onChange={(e) => {
                    setCateID(e.target.value);
                  }}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none transition-all"
                >
                  <option value="" selected>
                    Select Category
                  </option>
                  {categories.map((data) => (
                    <option key={data.id} value={data.id}>
                      {data.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Chassis Number */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Chassis No
                </label>
                <input
                  name="chassis"
                  type="text"
                  value={chassis_no}
                  onChange={(e) => {
                    setChassisNo(e.target.value);
                  }}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                  placeholder="Enter Chassis"
                />
              </div>

              {/* Engine Number */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Engine No
                </label>
                <input
                  name="engine"
                  type="text"
                  value={engine_no}
                  onChange={(e) => {
                    setEngine_no(e.target.value);
                  }}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none font-mono"
                  placeholder="Enter Engine"
                />
              </div>

              {/* Name */}
              <div className="space-y-1 ">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Model Name
                </label>
                <input
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                  placeholder="e.g. CBR 650R"
                />
              </div>

              {/* Prices */}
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
                    type="number"
                    value={price}
                    onChange={(e) => {
                      setPrice(e.target.value);
                    }}
                    className="w-full p-2.5 pl-12 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Sale Price{" "}
                  <span className="text-green-700">
                    (if Product have sale!)
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-[var(--secondary-color)] font-bold">
                    PKR
                  </span>
                  <input
                    name="sale_price"
                    type="number"
                    value={sale_price}
                    onChange={(e) => {
                      setSalePrice(e.target.value);
                    }}
                    className="w-full p-2.5 pl-12 bg-white border border-[var(--secondary-color)] rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row Actions */}
          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end gap-3">
            {/* <button
              type="button"
              className="px-6 py-2 rounded-md text-sm font-bold text-gray-400 hover:text-red-500 transition-colors cursor"
            >
              DISCARD
            </button> */}
            <Button type="submit">Save Bike</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VehicleForm;
