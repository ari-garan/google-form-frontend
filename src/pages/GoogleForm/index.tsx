import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import SelectField from "../../components/SelectField";
import InputField from "../../components/InputField";
import CheckField from "../../components/CheckField";
import { Formik, Form, type FormikProps } from "formik";
import { COMPONENT_LIST } from "../../common/constants";
import EditableField from "../../components/EditableField";
import type { FormValues } from "../../common/interfaces";
import { createForm, getForm, submitForm } from "../../services/googleFormService";
import { useNavigate, useParams } from "react-router-dom";

const getComponentByName = (name: string) => {
  switch (name) {
    case "SelectField":
      return SelectField;
    case "InputField":
      return InputField;
    case "CheckField":
      return CheckField;
    default:
      return null;
  }
};

function GoogleForm() {
  const navigate = useNavigate();
  const { formId } = useParams<{ formId: string }>();
  const [selectState, setSelectState] = useState(COMPONENT_LIST[1]);
  const [isFocus, setIsFocus] = useState(false);
  const divRef = useRef<HTMLInputElement>(null);
  const formikRef = useRef<FormikProps<FormValues>>(null);

  const [initialValues, setInitialValues] = useState<FormValues>({
    isDisabled: { isDisabled: true },
    title: { title: "Untitled form" },
    description: { description: "" },
  });

  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    if (!formId) return;

    const fetchForm = async () => {
      try {
        const response = await getForm(formId);
        if (response.statusCode === 200) {
          const data = response.data;

          const questionsObj = data.questions.reduce((acc: any, q: any) => {
            acc[q.name] = {
              id: q.id,
              name: q.name,
              question: q.question,
              component: q.component,
              type: q.type,
              options: q.options || [],
              answer: "",
            };
            return acc;
          }, {});

          const updatedInitialValues = {
            title: { title: data.title || "Untitled form" },
            description: { description: data.description || "" },
            isDisabled: { isDisabled: data.isDisabled ?? true },
            ...questionsObj,
          };

          setInitialValues(updatedInitialValues);
          setList(Object.keys(updatedInitialValues));
        }
      } catch (error) {
        console.error("Error fetching form:", error);
      }
    };

    fetchForm();
  }, [formId]);

  const addList = () => {
    if (!formikRef.current) return;
    const questionCount = list.filter((item) =>
      item.startsWith("question-")
    ).length;
    const newQuestion = `question-${questionCount + 1}`;
    setList((prev) => [...prev, newQuestion]);

    formikRef.current.setFieldValue(newQuestion, {
      id: questionCount + 1,
      name: newQuestion,
      question: "",
      answer: "",
      component: selectState || "SelectField",
      ...(selectState === "InputField"
        ? { type: "text" }
        : { options: [] }),
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (divRef.current && !divRef.current.contains(event.target as Node)) {
        setIsFocus(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectState(event.target.value);
  };

  const handleCreate = () => {
    if (formikRef.current) {
      formikRef.current.setFieldValue("isDisabled.isDisabled", false);
    }
  };

  return (
    <div
      className="container-fluid py-1"
      style={{ backgroundColor: "#e9e2f7ff", minHeight: "100vh" }}
    >
      <div
        className="container rounded"
        style={{ maxWidth: "700px", minHeight: "auto" }}
      >
        <Formik<FormValues>
          innerRef={formikRef}
          initialValues={initialValues}
          enableReinitialize={true}
          onSubmit={async (values) => {
            if (!formId){
              try {
                const response = await createForm({ datas: values });
                if (response?.status === "success") {
                  const formId = response.data.formId;
                  alert(response.message)
                  navigate(`/google-form/get-form/${formId}`);
                }
              } catch (error) {
                console.log(error);
              }
            } 
            else{
              try {
                const response = await submitForm({ datas: values, formId });
                if (response?.status === "success") {
                   alert(response.message)
                }
              } catch (error) {
                console.log(error);
              }
            }
          }}
        >
          {({ values, setFieldValue }) => (
            <Form autoComplete="off">
              <div
                className="container-fluid my-2 rounded p-4"
                style={{ backgroundColor: "white" }}
              >
                <div ref={divRef} onClick={() => setIsFocus(true)}>
                  <EditableField
                    fontSize={"24pt"}
                    placeholder={"Form title"}
                    focus={false}
                    isDisabled={values.isDisabled.isDisabled}
                    initialValue={values.title.title}
                    name="title.title"
                    isDivClick={isFocus}
                    onChange={(newValue) =>
                      setFieldValue("title.title", newValue)
                    }
                  />
                  <EditableField
                    fontSize={"11pt"}
                    placeholder={"Form description"}
                    focus={false}
                    isDisabled={values.isDisabled.isDisabled}
                    name="description.description"
                    initialValue={values.description.description}
                    isDivClick={isFocus}
                    onChange={(newValue) =>
                      setFieldValue("description.description", newValue)
                    }
                  />
                </div>

                <div className="container-fluid d-flex justify-content-end mt-4">
                  {values.isDisabled.isDisabled && (
                    <div className="d-flex justify-content-end gap-3 container-fluid p-0">
                      <select
                        className="form-select w-auto form-select-sm"
                        style={{ cursor: "pointer" }}
                        value={selectState}
                        onChange={handleChange}
                      >
                        {COMPONENT_LIST.map((data, index) => (
                          <option
                            className="text-capitalize"
                            key={index}
                            value={data}
                          >
                            {data}
                          </option>
                        ))}
                      </select>
                      <Button onClick={addList}>+ Click</Button>
                    </div>
                  )}
                </div>
              </div>

              <div className="container-fluid my-2 px-0 rounded">
                {Object.keys(values).map((key) => {
                  if (
                    key === "isDisabled" ||
                    key === "title" ||
                    key === "description"
                  ) {
                    return null;
                  }

                  const fieldValue = values[key];
                  const Component = getComponentByName(fieldValue?.component);

                  return Component ? (
                    <div
                      key={key}
                      className="container-fluid mt-2 rounded p-4"
                      style={{ backgroundColor: "white" }}
                    >
                      <Component
                        label="Question"
                        name={key}
                        isDisabled={values.isDisabled.isDisabled}
                        setFieldValue={setFieldValue}
                        question={fieldValue.question}
                        answer={fieldValue.answer}
                        {...(fieldValue.component === "InputField"
                          ? { type: fieldValue.type || "text" }
                          : { options: fieldValue.options })}
                      />
                    </div>
                  ) : null;
                })}

                {list.length > 0 && (
                  <div
                    className="container-fluid mb-2 rounded-bottom p-4 d-flex justify-content-center"
                    style={{ backgroundColor: "white" }}
                  >
                    {!values.isDisabled.isDisabled ? (
                      <Button type="submit" className="btn btn-primary">
                        Submit
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        onClick={handleCreate}
                        className="btn btn-primary"
                      >
                        Create
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default GoogleForm;
