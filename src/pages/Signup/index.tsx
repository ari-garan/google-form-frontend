import Button from "../../components/Button";
import type{ FormikValues } from 'formik';
import { Formik, Form } from 'formik';
import * as vaidation from "../../Validations/emailValidation";
import InputField from "../../components/LogInputField";
import { signup } from "../../services/userService";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { Col, Container, Row } from "react-bootstrap";
const Signup: React.FC = () => {
    const navigate = useNavigate();
    return (
        <>
        {!localStorage.getItem("token") ? (
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <Row className="justify-content-center w-100">
                <Col xs={12} sm={10} md={8} lg={6} xl={5}>
                <div className="card shadow-sm p-4">
                    <h3 className="text-center mb-4 bold">Signup</h3>
                        <Formik<FormikValues>
                            initialValues={{ firstName: "", lastName: "", email: "", password: "" }}
                            validationSchema = {vaidation.signupvalidationSchema}
                            onSubmit={async (values, { setSubmitting, setErrors, setStatus }) => {
                            try {

                                const response = await signup(values.firstName.trim(), values.lastName.trim(), values.email.trim(), values.password.trim());

                                if (response.status === "success") {
                                    const token = response.data._id;
                                    localStorage.setItem("token", token);
                                    navigate("/");
                                } else {
                                    setErrors({ email: response.message });
                                }
                                } catch (error) {
                                    if (error instanceof AxiosError) {
                                        if (error.response) {
                                        
                                        if (error.response.status === 400) {
                                            setErrors(error.response.data.errors || {});
                                            setStatus(error.response.data.message || "Something went wrong");
                                        }
                                        } else {
                                        setStatus("Network or server error");
                                        }
                                    }
                                } finally {
                                setSubmitting(false);
                                }
                        }}
                        >
                            {({ touched, errors, submitForm, isSubmitting, status }) => (
                                <Form>
                                    <InputField
                                        label="First Name"
                                        name="firstName"
                                        type="text"
                                        touched={touched.firstName}
                                        errors={errors.firstName}
                                        status={status} placeholder={"Enter the first name"}
                                    />
                                    <InputField
                                        label="Last Name"
                                        name="lastName"
                                        type="text"
                                        touched={touched.lastName}
                                        errors={errors.lastName}
                                        status={status} placeholder={"Enter the last name"}
                                    />
                                    <InputField
                                        label="Email"
                                        name="email"
                                        type="email"
                                        touched={touched.email}
                                        errors={errors.email}
                                        status={status} placeholder={"Enter the email"}
                                    />
                                    <InputField
                                        label="Password"
                                        name="password"
                                        type="password"
                                        touched={touched.password}
                                        errors={errors.password} placeholder={"Enter the password"}
                                    />
                                    <div className="d-flex justify-content-center" style={{ marginTop: '20px' }}>
                                    <Button 
                                        onClick={submitForm} 
                                        className="w-100" 
                                        style={{ maxWidth: '150px' }} 
                                        loading={isSubmitting}
                                    >
                                        Signup
                                    </Button>
                                </div>
                                </Form>
                            )}
                        </Formik>
                        <div className="text-center mt-3">
                        <p>
                            Don't have an account? <Link to="/auth/login">login</Link>
                        </p>
                    </div>
                </div>
                </Col>
            </Row>
        </Container>
        ):(
            <Navigate to="/" />
            )
        }
    </>
    )
}

export default Signup;