import type { ChangeEvent, InputHTMLAttributes } from "react";
import "./Input.css";

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label: string;
  error?: string;
  helperText?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function Input({
  label,
  error,
  helperText,
  type = "text",
  value,
  onChange,
  placeholder,
  id,
  ...props
}: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="input-wrapper">
      <label className="input-label" htmlFor={inputId}>
        {label}
      </label>

      <input
        id={inputId}
        className={`input-field ${error ? "input-error" : ""}`}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        {...props}
      />

      {error ? (
        <p className="input-error-text">{error}</p>
      ) : helperText ? (
        <p className="input-helper-text">{helperText}</p>
      ) : null}
    </div>
  );
}

export default Input;