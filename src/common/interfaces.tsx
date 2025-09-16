import type { FormikHelpers } from "formik";

type SetFieldValue = FormikHelpers<any>["setFieldValue"];

export interface QuestionFieldProps {
  label?: string;
  name: string;
  isDisabled: boolean;
  setFieldValue: SetFieldValue;
  question: string;
  answer: string;
  options?: string[];
  touched?: any;
  errors?: any;
  status?: any;
  type?: string;
  us?: string;
}

export interface ButtonProps {
  onClick?: any;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
  className?: string;
  loading?: boolean;
  disabled?: boolean;
}

export interface EditableFieldProps {
  initialValue?: string;
  onSave?: (value: string) => void;
  fontSize : string;
  placeholder ?: string;
  onChange?: (value: string) => void;
  focus?: boolean;
  name: string;
  isDisabled?:boolean;
  isDivClick?:boolean;
  id?:string;
}

export interface QuestionField {
  id: number;
  question: string;
  answer?: string | null;
  component: string;
  type?: string | null;
  options?: string[];
}

export interface FormValues {
  title: { title: string };
  description: { description: string };
  isDisabled:{isDisabled:boolean};
  [key: string]: QuestionField | any;
}

export interface PopupProps {
  change: boolean;
  data?: string;
  onClick?: () => void;
}

export interface LogInputFieldProps {
  label: string;
  name: string;
  type: string;
  touched: any;
  errors: any;
  status?: any;
  placeholder:string;
}