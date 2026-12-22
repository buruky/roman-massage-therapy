import type { ComponentProps } from "react";

const styles = {
  primary: "bg-apricot text-ink hover:bg-white",
  dark: "bg-ink text-white hover:bg-accent",
  outline: "border border-current/35 hover:border-current",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center px-7 text-base font-medium transition-colors duration-300 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
