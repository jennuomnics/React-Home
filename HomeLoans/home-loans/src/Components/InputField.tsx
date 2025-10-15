import { Field, ErrorMessage, useField } from "formik";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  showToggle?: boolean;
  required?: boolean;
  className?: string;
  value?: string; 
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; 
}

const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  showToggle = false,
  required = false,
  className = "",
  value,
  onChange,
}: InputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let field: any = {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let meta: any = {};
  let isFormik = false;

  try {
    [field, meta] = useField(name);
    isFormik = true;
  } catch {
    isFormik = false;
  }

  const isPassword = type === "password";

  return (
    <div className={`flex flex-col mb-3 relative ${className}`}>
      <label htmlFor={name} className="font-semibold mb-1 text-gray-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {isFormik ? (
        <Field
          id={name}
          {...field}
          type={
            isPassword && showToggle
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-1 transition
            ${
              meta.touched && meta.error
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:border-stone-800 focus:ring-stone-800"
            }`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={
            isPassword && showToggle
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 transition border-gray-300 focus:border-stone-800 focus:ring-stone-800"
        />
      )}

      {isPassword && showToggle && (
        <span
          className="absolute right-3 top-11 cursor-pointer text-gray-600"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      )}

      {isFormik && (
        <ErrorMessage
          name={name}
          component="p"
          className="text-red-500 text-sm mt-1"
        />
      )}
    </div>
  );
};

export default InputField;
