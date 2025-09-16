import {Route, Routes} from 'react-router-dom';
import GoogleForm from '../pages/GoogleForm';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/signup" element={< Signup/>} />
            <Route path="/google-form/get-form/:formId" element={<GoogleForm />} />
            <Route path="/google-form" element={<GoogleForm />} />
        </Routes>
    )
};