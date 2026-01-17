import Input from "./../inputs/Input";
import Button from "../Buttens/Button";
import { useState } from "react";
import { usePost } from "../../Context/PostContext";
const PartCategory = () => {
  const { addCategory } = usePost();
  const [name, setName] = useState("");
  const [brand_name, setBrandName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addCategory(name, brand_name);
    console.log("Saving Category:");
  };
  return (
    <div className=" bg-[var(--bg-primary)]  flex justify-center">
      <div className="w-full max-w-5xl bg-white rounded-md border border-gray-200 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-[var(--primary-color)] rounded-md flex items-center justify-center text-white text-2xl shadow-lg shadow-[#70e00044]">
              <i className="la la-motorcycle"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                Add New Category
              </h2>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                Inventory Management
              </p>
            </div>
          </div>
        </div>

        <form
          className="p-8 flex flex-col gap-5 justify-center items-center"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col lg:flex-row gap-10 w-full">
            <div className="space-y-1 w-1/2">
              <Input
                typ="text"
                placeholder="Category Name"
                label="Category Name"
                name="category"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1 w-1/2">
              <Input
                typ="text"
                placeholder="Brand Name"
                label="Brand Name"
                name="brand"
                onChange={(e) => setBrandName(e.target.value)}
                required
              />
            </div>
          </div>
          <Button type="submit">Add Category</Button>
        </form>
      </div>
    </div>
  );
};

export default PartCategory;
