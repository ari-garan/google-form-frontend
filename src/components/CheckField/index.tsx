import {  Field } from "formik";
import type { QuestionFieldProps } from "../../common/interfaces";
import { useRef } from "react";
import EditableField from "../EditableField";

const CheckField:React.FC<QuestionFieldProps> = ({
  label,
  name,
  setFieldValue,
  answer,
  question,
  options = [],
  touched,
  errors,
  status,
  isDisabled = false,
}) => {
  const showError = errors && touched && errors[name] && touched[name];
  const fieldRef = useRef<HTMLInputElement>(null);
  const addOption = () => {
    const value = fieldRef.current?.value;
    if (value && !options?.includes(value)) {
      setFieldValue(`${name}.options`, [...(options), value]);
    }
    if (fieldRef.current) fieldRef.current.value = "";
  };
  return (
    <div className="mb-3">
      <label htmlFor={`${name}-question`} className="fw-bold">Question: </label>
      <div className="mt-3">
        <EditableField 
          id = {`${name}-question`}
          isDisabled={isDisabled} 
          fontSize={"14pt"} 
          placeholder={label} 
          initialValue={question} 
          name={`${name}.question`} 
          onChange={(newValue)=>setFieldValue(`${name}.question`, newValue)}
        />
      </div>
      <label htmlFor={`${name}-answer`} className="fw-bold mb-3">Answer: </label>
      {options.map((option) => (
      <div key={option} className="form-check d-flex align-items-start mb-2">
          <Field disabled={isDisabled}
            type="checkbox"
            value={option}
            checked={Array.isArray(answer) && answer.includes(option)}
            className="form-check-input mt-1"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const currentAnswers = Array.isArray(answer) ? answer : [];
              if (e.target.checked) {
                setFieldValue(`${name}.answer`, [...currentAnswers, option]);
              } else {
                setFieldValue(
                  `${name}.answer`,
                  currentAnswers.filter((a) => a !== option)
                );
              }
            }}
            id={`${name}-${option}`}
          />
          <label
            className="form-check-label ms-2 text-start"
            style={{wordBreak:"break-all"}}
            htmlFor={`${name}-${option}`}
          >
            {option}
          </label>
        </div>
      ))}

      {(showError || status) && (
        <div className="invalid-feedback d-block">
          {showError ? errors[name] : status}
        </div>
      )}
      
      {isDisabled && <div className="row g-2 mt-3 align-items-center justify-content-start">
        {/* <div className="col-auto">
          <label htmlFor="inputText" className="col-form-label">Add Option</label>
        </div> */}
        <div className="col-auto">
          <input ref={fieldRef} type="text" id="inputText" placeholder="Add option & Enter" className="form-control" onKeyDown={(e) => e.key === "Enter" && addOption()} aria-describedby="passwordHelpInline"/>
        </div>
        {/* <div className="col-auto">
          <Button className="mt-2" onClick={addOption}>+ Option</Button>
        </div> */}
      </div>}
    </div>
  );
};

export default CheckField;