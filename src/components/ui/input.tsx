import Checkbox, { type CheckboxProps } from "./checkbox";

type InputProps = {
  placeholder?: string;
  variant?: "primary" | "secondary" | "outline-primary" | "outline-secondary";
  showCheckbox?: boolean;
  checkboxProps?: CheckboxProps;
};

export default function Input({
  placeholder,
  variant = "primary",
  showCheckbox = false,
  checkboxProps,
}: InputProps) {
  const variantStyles = {
    primary: "bg-white",
    secondary: "bg-gray-50 border border-gray-300",
    "outline-primary": "bg-white border border-[#2469F6]",
    "outline-secondary": "bg-white border border-[#5087F8]",
  };

  return (
    <div
      className={`flex items-center justify-between w-full h-[42px] px-4 rounded-md ${variantStyles[variant]}`}
    >
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-gray-600"
      />
      {showCheckbox && <Checkbox {...checkboxProps} />}
    </div>
  );
}
