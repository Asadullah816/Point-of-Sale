function Button({ children, onClick, className, type = "button", ...props }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer bg-[var(--primary-color)] text-white py-2 px-4 rounded-md font-semibold hover:text-gray-700 border border-[var(--primary-color)] hover:bg-[var(--bg-primary-)] transition duration-300 ${
        className || ""
      }`}
      {...props}
    >
      {children}
    </button>
  );
}
export default Button;
