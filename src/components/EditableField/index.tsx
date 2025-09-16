import React, { useState, useRef, useEffect } from "react";
import type { EditableFieldProps } from "../../common/interfaces";

const EditableField: React.FC<EditableFieldProps> = ({
  id,
  initialValue = "",
  fontSize = "16pt",
  placeholder = "Question",
  isDisabled = false,
  isDivClick = true,
  onChange,
  name,
}: any) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const textarea = inputRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [value]);

  useEffect(() => {
    
    let timer: number;
    if (name === "title" && value.trim() === " ") {

      timer = window.setTimeout(() => {
        if (value.trim() === " ") {
          setValue("Untitled form");
          onChange("Untitled form");
        }
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [name, value, onChange]);

  return (
    <div className="mb-3 d-flex justify-content-start">
      {isDisabled ? (
        <textarea
          id={id}
          ref={inputRef}
          name={name}
          rows={1}
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            onChange(e.target.value);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            border: "none",
            borderBottom: isDivClick
              ? `1px solid ${isFocused ? "#9900ff" : "#c4c4c4ff"}`
              : "none",
            outline: "none",
            backgroundColor: "#fff",
            cursor: "text",
            width: "100%",
            paddingBottom: "2px",
            fontSize,
            fontWeight: "400",
            lineHeight: "1.5",
            resize: "none",
            overflow: "hidden",
            whiteSpace: "pre-wrap",
            wordWrap: "break-word",
          }}
        />
      ) : (
        <>
          <span
            className="text-start"
            style={{
              wordBreak: "break-word",
              whiteSpace: "pre-wrap",
              cursor: "text",
              fontSize,
              fontWeight: "400",
              width: "100%",
              lineHeight: "1.5",
            }}
          >
            {value}
          </span>
          <hr className="mt-4 mb-2" />
        </>
      )}
    </div>
  );
};

export default EditableField;
