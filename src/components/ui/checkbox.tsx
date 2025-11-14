import { useState } from "react";

export type CheckboxProps = {
  variant?: "primary" | "secondary" | "outline-primary" | "outline-secondary";
  label?: string;
  checked?: boolean;       // controlled
  defaultChecked?: boolean; // uncontrolled
  onChange?: (checked: boolean) => void;
};

export default function Checkbox({
  variant = "primary",
  label,
  checked,
  defaultChecked = false,
  onChange,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isChecked = checked !== undefined ? checked : internalChecked;

  const bgColor = {
    primary: "#2469F6",
    secondary: "#5087F8",
    "outline-primary": "#FFFFFF",
    "outline-secondary": "#FFFFFF",
  }[variant];

  const tickColor = {
    primary: "#FFFFFF",
    secondary: "#FFFFFF",
    "outline-primary": "#878787",
    "outline-secondary": "#E3E3E3",
  }[variant];

  const borderColor =
    isChecked && (variant === "primary" || variant === "secondary")
      ? "transparent"
      : "#ccc";

  const handleClick = () => {
    if (checked === undefined) {
      setInternalChecked(!internalChecked);
    }
    onChange?.(!isChecked);
  };

  return (
    <label className="flex items-center cursor-pointer space-x-2">
      <div
        onClick={handleClick}
        className="relative w-[25px] h-[25px] rounded-[6px] shadow-md flex items-center justify-center transition-colors"
        style={{
          backgroundColor: isChecked ? bgColor : "#FFFFFF",
          border: `1px solid ${borderColor}`,
        }}
      >
        <svg
          className={`w-4 h-4 transform transition-all duration-200 ${
            isChecked ? "scale-100" : "scale-0 rotate-45"
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke={tickColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      {label && <span className="select-none">{label}</span>}
    </label>
  );
}
