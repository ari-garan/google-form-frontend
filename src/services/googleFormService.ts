import { API_URI } from "../common/constants";
import axios from "axios";
import type { FormValues } from "../common/interfaces";

export const apiService = axios.create({
    baseURL: API_URI,
});

export const createForm = async ({ datas }: { datas: FormValues | any }) => {
  try{
const questionKeys = Object.keys(datas).filter((key) =>
  key.startsWith("question-")
);

const questionsResponse = questionKeys.map((key) => {
  const q = datas[key];
  return {
    id: q.id,
    name: q.name,
    question: q.question,
    component: q.component,
    ...(q.type && { type: q.type }),       // add type if exists
    ...(q.options && { options: q.options }), // add options if exists
    ...(q.answer && { answer: q.answer })  // add answer if exists
  };
});

const payLoad = {
  title: datas.title?.title || "",
  description: datas.description?.description || "",
  isDisabled: datas.isDisabled?.isDisabled ?? false,
  questions: questionsResponse
};
    console.log(payLoad);
    const response = await apiService.post("google-form/create", payLoad);
    return response.data;
  } catch(error) {
    console.log(error);
    throw error;
  }
}

export const getForm = async (id: string) => {
  try {
    const response = await apiService.get(`/google-form/get-form/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const submitForm = async ({ datas, formId }: { datas: FormValues | any, formId:string }) => {
  try{
const questionKeys = Object.keys(datas).filter((key) =>
  key.startsWith("question-")
);

const questionsResponse = questionKeys.map((key) => {
  const q = datas[key];
  return {
    id: q.id,
    name: q.name,
    question: q.question,
    component: q.component,
    ...(q.type && { type: q.type }),       // add type if exists
    ...(q.options && { options: q.options }), // add options if exists
    ...(q.answer && { answer: q.answer })  // add answer if exists
  };
});

const payLoad = {
  title: datas.title?.title || "",
  description: datas.description?.description || "",
  isDisabled: datas.isDisabled?.isDisabled ?? false,
  questions: questionsResponse
};
    console.log(payLoad);
    const response = await apiService.post(`google-form/submit/${formId}`, payLoad);
    return response.data;
  } catch(error) {
    console.log(error);
    throw error;
  }
}