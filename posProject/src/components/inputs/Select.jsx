function Select({
  children,
  name,
  value,
  onChange,
  label,
  placeholder,
  ...props
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-[11px] font-bold text-gray-600 uppercase flex items-center gap-2">
          {label}
        </label>
      )}
      <select onChange={onChange} value={value} name={name} {...props}>
        {children}
      </select>
    </div>
  );
}
export default Select;
