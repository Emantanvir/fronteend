import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "destructive"
  | "outline";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: ReactNode;
  onClick?: () => void;
}

function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      className={`button button-${variant} button-${size}`}
      disabled={isDisabled}
      onClick={isDisabled ? undefined : onClick}
      {...props}
    >
      {isLoading && <span className="button-spinner" aria-hidden="true" />}
      {isLoading ? "Loading..." : children}
    </button>
  );
}

export default Button;