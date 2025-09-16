import * as Yup from 'yup';
import { EMAIL_REGEX, PASSWORD_REGEX } from '../common/constants';

export const signupvalidationSchema = Yup.object({
    firstName: Yup.string()
        .required('First name is required'),
    lastName: Yup.string()
        .required('Last name is required'),
    email: Yup.string()
        .email('Invalid email address')
        .matches(EMAIL_REGEX, 'Invalid email address')/*'Email must be at least 8 characters before the "@" and follow the valid format'*/
        .required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .matches(PASSWORD_REGEX, 'Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character') 
        .required('Password is required')
});

export const loginvalidationSchema = Yup.object({
    email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    password: Yup.string()
        .required('Password is required')
});