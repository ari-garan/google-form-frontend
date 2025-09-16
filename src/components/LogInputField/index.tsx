import React from "react";
import { Field } from "formik";
import type { LogInputFieldProps } from "../../common/interfaces";

const InputField: React.FC<LogInputFieldProps> = ({
  label,
  name,
  type,
  touched,
  errors,
  status,
  placeholder,
}) => {
  const showError = touched && !!errors;

  return (
    <div className="form-group mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>

      <Field
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        className={`form-control ${showError ? "is-invalid" : ""}`}
      />

      {(showError || status) && (
        <div className="invalid-feedback d-block">
          {showError ? errors : status}
        </div>
      )}
    </div>
  );
};

export default InputField;
