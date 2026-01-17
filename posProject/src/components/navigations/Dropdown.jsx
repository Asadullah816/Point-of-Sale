import { useState } from "react";
function Dropdown({ children, icon, name, ...props }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    console.log(isOpen, "this is working ");
  };
  return (
    <>
      <div
        className={`w-full py-2 px-4 rounded-md font-semibold flex gap-2 hover:bg-[var(--bg-primary)] hover:text-[var(--primary-color)] transition duration-300 cursor-pointer `}
        onClick={toggleDropdown}
        {...props}
      >
        <i className={`text-xl ${icon}`}></i>
        <div className="flex justify-between items-center w-full">
          {name}
          <i
            className={`las la-angle-down ${
              isOpen ? "rotate-180" : ""
            } transition-all duration-300`}
          ></i>
        </div>
      </div>
      <div
        className={`${
          isOpen ? "flex flex-col gap-2" : "hidden"
        } w-full ps-2 bg-white`}
      >
        {children}
      </div>
    </>
  );
}
export default Dropdown;
