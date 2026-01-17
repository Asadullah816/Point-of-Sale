import { NavLink } from "react-router-dom";

function LinkTo({ to, children, icon, ...props }) {
  return (
    <NavLink
      className={({ isActive }) =>
        ` w-full py-2 px-4 rounded-md font-semibold flex items-center gap-2 hover:bg-[var(--bg-primary)] hover:text-[var(--primary-color)] transition duration-300 text-gary-700 
      ${isActive ? "bg-[var(--bg-primary)] text-[var(--primary-color)]" : ""}`
      }
      to={to}
      {...props}
    >
      <i className={`text-xl ${icon}`}></i>

      {children}
    </NavLink>
  );
}
export default LinkTo;
