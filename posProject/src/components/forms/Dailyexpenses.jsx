import Input from "./../inputs/Input";
import Button from "../Buttens/Button";
import { useState } from "react";
import Select from "../inputs/Select";
const Dailyexpenses = () => {
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    reference: "",
    payment_method: "",
    expenses_type: "",
    notes: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(formData);
  };

  const handleSubmit = (e) => {
    if (formData.category === "" || formData.amount === "") {
      e.preventDefault();
      alert("Please fill in all required fields.");
    }
    e.preventDefault();
    console.log("Saving Category:", formData);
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
                Add Daily Expenses
              </h2>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                Finance Management
              </p>
            </div>
          </div>
        </div>

        <form
          className="p-8 flex flex-col gap-5 justify-center items-center"
          onSubmit={handleSubmit}
        >
          <div className="grid md:grid-cols-2 grid-cols-1 gap-10 w-full">
            <div className="space-y-1">
              <Input
                type="number"
                placeholder="Total Amount"
                label="Total Amount"
                name="amount"
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-1">
              <Input
                typ="text"
                placeholder="Category Name"
                label="Category Name"
                name="category"
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-1 ">
              <Input
                typ="text"
                placeholder="Payment Method"
                label="Payment Method"
                name="payment_method"
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-1">
              <Input
                typ="text"
                placeholder="Reference Number"
                label="Reference Number"
                name="reference"
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-1 col-span-2 w-full">
              <textarea
                name="notes"
                rows="4"
                typ="text"
                placeholder="Description / Notes"
                label="Description / Notes"
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <Button type="submit">Add Expenses</Button>
        </form>
      </div>
    </div>
  );
};

export default Dailyexpenses;
