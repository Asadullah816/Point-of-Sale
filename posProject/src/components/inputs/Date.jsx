function Dateinput({ props }) {
  return (
    <div className="relative group w-full max-w-xs">
      <input
        type="date"
        className="w-full p-2.5 bg-white border border-gray-200 rounded-md text-sm text-gray-700 outline-none transition-all focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent hover:border-gray-300 cursor-pointer appearance-none"
        style={{ colorScheme: "light" }}
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-[var(--secondary-color)] transition-colors">
        <i className="la la-calendar-alt text-xl"></i>
      </div>
    </div>
  );
}
export default Dateinput;
    