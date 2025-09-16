import { Field } from "formik";
import type { QuestionFieldProps } from "../../common/interfaces";
import { INPUT_TYPE } from "../../common/constants";
import Button from "../Button";

import EditableField from "../EditableField";

const InputField: React.FC<QuestionFieldProps> = ({
  name,
  label,
  answer,
  question,
  setFieldValue,
  type,
  touched,
  errors,
  status,
  isDisabled
}) => {
  const showError = touched && !!errors;
  return (
    <div className="form-group mb-3">
      <label htmlFor={`${name}-$question`} className="fw-bold">Question: </label>
      <div className="mt-3">
        <EditableField 
          id = {`${name}-$question`}
          isDisabled={isDisabled} 
          fontSize={"14pt"} 
          placeholder={label} 
          initialValue={question} 
          name={`${name}.question`}
          onChange={(newValue)=>setFieldValue(`${name}.question`, newValue)
          }
          />
      </div>
      <label htmlFor={`${name}-$answer`} className="fw-bold">Answer: </label>
      <div className="d-flex align-items-center mt-3">
        <Field
          id = {`${name}-$answer`}
          type={type}
          name={`${name}.answer`}
          value={answer}
          onChange = {(e: React.ChangeEvent<HTMLSelectElement>)=>setFieldValue(`${name}.answer`,e.target.value)}
          className={`form-control ${showError ? "is-invalid" : ""}`}
          disabled={isDisabled}
          placeholder = {`Enter the ${type}`}
        />
        {isDisabled && 
            <div className="btn-group ms-2">
          <Button
            type="button"
            className="btn btn-primary dropdown-toggle"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          > <span className="text-capitalize">{type}</span>
          </Button>
          <ul className="dropdown-menu dropdown-menu-end">
            {INPUT_TYPE.map((type) => (
              <li key={type}>
                <Button
                  type="button"
                  className="dropdown-item text-capitalize"
                  onClick={() => setFieldValue(`${name}.type`, type)}
                >
                  {type}
                </Button>
              </li>
            ))}
          </ul>
        </div>
        }
      </div>

      {/* error message */}
      {(showError || status) && (
        <div className="invalid-feedback d-block">
          {showError ? errors : status}
        </div>
      )}
    </div>
  );
};

export default InputField;
