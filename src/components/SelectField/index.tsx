import { Field } from "formik";
import type { QuestionFieldProps } from "../../common/interfaces";
import { useRef } from "react";
import EditableField from "../EditableField";

const SelectField:React.FC<QuestionFieldProps> = ({
  name,
  label,
  answer,
  question,
  setFieldValue,
  options = [],
  errors,
  touched,
  status,
  isDisabled
}) => {
  const showError = touched?.[name] && !!errors?.[name];
  const fieldRef = useRef<HTMLInputElement>(null);
  const addOption = () => {
    const value = fieldRef.current?.value;
    if (value && !options.includes(value)) {
      setFieldValue(`${name}.options`,[...options,value])
    }
    if (fieldRef.current) fieldRef.current.value = "";
  };
  return (
    <div className="form-group mb-3">
      <label htmlFor={`${name}-question`} className="fw-bold">Question: </label>
      <div className="mt-3">
        <EditableField 
          id={`${name}-question`}
          isDisabled={isDisabled} 
          fontSize={"14pt"} 
          placeholder={label} 
          initialValue={question}
          name={`${name}.question`}
          onChange = {(newValue)=>setFieldValue(`${name}.question`, newValue)}
        />
      </div>
      <label htmlFor={`${name}-`} className="fw-bold">Answer: </label>
      <Field
        id = {`${name}-answer`}
        as="select"
        name={`${name}.answer`}
        className={`mt-3 form-select ${showError ? "is-invalid" : ""}`}
        value={answer || ""}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setFieldValue(`${name}.answer`, e.target.value)
        }
      >
        <option  value="" disabled>
            {"Select"}
        </option>
        {options.map((value, index) => (
          <option disabled={isDisabled} key={index} value={String(value)}>
            {String(value)} 
          </option>
        ))}
      </Field>
      {(showError || status) && (
        <div className="invalid-feedback d-block">
          {showError ? errors[name] : status}
        </div>
      )}
      { isDisabled &&
      <div className="row g-3 mt-2  align-items-center justify-content-start">
        {/* <div className="col-auto">
          <label htmlFor="inputText" className="col-form-label">Add Option</label>
        </div> */}
        <div className="col-auto">
          <input ref={fieldRef} type="text" id="inputText" placeholder="Add option & Enter" onKeyDown={(e) => e.key === "Enter" && addOption()} className="form-control" aria-describedby="passwordHelpInline"/>
        </div>
        {/* <div className="col-auto">
          <Button onClick={addOption}>+ Option</Button>
        </div> */}
      </div>
      }
    </div>
  );
};

export default SelectField;
