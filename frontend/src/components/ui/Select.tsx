import React from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export default function Select({ label, error, children, ...props }: SelectProps) {
  return (
    <label className="field">
      {label ? <span className="field-label">{label}</span> : null}
      <span className={`field-control ${error ? "field-error" : ""}`}>
        <select {...props}>{children}</select>
      </span>
      {error ? <span className="field-error-message">{error}</span> : null}
    </label>
  );
}
