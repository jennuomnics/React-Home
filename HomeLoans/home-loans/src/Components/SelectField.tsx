import { useField } from "formik";

interface SelectFieldProps {
  label: string;
  name: string;
  options: { label: string; value: string | number | boolean }[];
  required?: boolean;
  placeholder?: string;
  className?: string;
}

const SelectField = ({
  label,
  name,
  options,
  required = false,
  placeholder = `Select ${label}`,
  className = "",
}: SelectFieldProps) => {
  const [field, meta] = useField(name);

  return (
    <div className={`flex flex-col mb-3 ${className}`}>
      <label className="font-semibold mb-1 text-gray-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        {...field}
        id={name}
        className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-1 transition
          ${
            meta.touched && meta.error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:border-stone-800 focus:ring-stone-800"
          }`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={String(opt.value)} value={String(opt.value)}>
            {opt.label}
          </option>
        ))}
      </select>
      {meta.touched && meta.error && (
        <p className="text-red-500 text-sm mt-1">{meta.error}</p>
      )}
    </div>
  );
};

export default SelectField;
