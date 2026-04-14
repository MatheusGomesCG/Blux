import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
}

export default function Input({ label, icon, error, ...props }: InputProps) {
  return (
    <label className="field">
      {label ? <span className="field-label">{label}</span> : null}
      <span className={`field-control ${error ? "field-error" : ""}`}>
        {icon ? <span className="field-icon">{icon}</span> : null}
        <input {...props} />
      </span>
      {error ? <span className="field-error-message">{error}</span> : null}
    </label>
  );
}
