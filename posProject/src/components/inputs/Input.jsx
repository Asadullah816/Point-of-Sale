function Input({
  type = "text",
  name,
  label,
  placeholder,
  onChange,
  ...props
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-[11px] font-bold text-gray-600 uppercase">
          {label}
        </label>
      )}
      <input
        name={name}
        type={type}
        onChange={onChange}
        className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
}
export default Input;
