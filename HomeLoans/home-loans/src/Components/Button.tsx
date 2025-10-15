interface ButtonProps {
  type?: "button" | "submit";
  label: string;
  onClick?: () => void;
  className?: string; 
  disabled?:boolean;
}

const Button = ({ type = "button", label, onClick, className = "",disabled}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={
        disabled
          ? { pointerEvents: "none", backgroundColor: "grey" }
          : undefined
      }
      className={`py-2 px-6 rounded-xl bg-stone-800 text-white font-bold cursor-pointer  hover:bg-stone-700 transition ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
