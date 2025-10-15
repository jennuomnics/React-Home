import Select from "react-select";

type Option = { value: string; label: string };

interface CustomSelectProps {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  placeholder?: string;
}

const customStyles = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: (base: any, state: any) => ({
    ...base,
    padding: "6px",
    borderColor: state.isFocused ? "#27272a" : "#d1d5db", 
    boxShadow: state.isFocused ? "0 0 0 1px #27272a" : "none",
    "&:hover": {
      borderColor: "#27272a",
    },
    borderRadius: "0.5rem", // rounded-lg
  }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#27272a"
      : state.isFocused
      ? "#f3f4f6"
      : "white",
    color: state.isSelected ? "white" : "#111827",
    padding: 10,
  }),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  placeholder: (base: any) => ({
    ...base,
    color: "#6b7280",
  }),
};

const CustomSelect = ({
  label,
  value,
  options,
  onChange,
  placeholder = "Select...",
}: CustomSelectProps) => {
  // console.log(value)
  const selectedOption = options.find((opt) => opt.value === value) || null;

  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1 text-gray-800">{label}</label>
      <Select
        options={options}
        value={selectedOption}
        onChange={(opt) => onChange(opt?.value || "")}
        styles={customStyles}
        placeholder={placeholder}
        isClearable
      />
    </div>
  );
};

export default CustomSelect;
