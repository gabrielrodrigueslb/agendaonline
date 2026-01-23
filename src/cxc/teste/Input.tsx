import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export default function Input({
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      className={`
        w-full
        px-2 py-3
        border-2 border-border/30
        rounded-xl
        bg-background
        outline-none
        focus:border-primary
        focus:ring-2
        focus:ring-primary
        focus:ring-offset-0
        text-foreground
        transition-all
        ${className}
      `}
    />
  );
}
