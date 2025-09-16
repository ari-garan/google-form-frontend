import {Route, Routes} from 'react-router-dom';
import GoogleForm from '../pages/GoogleForm';

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/google-form/get-form/:formId" element={<GoogleForm />} />
            <Route path="/" element={<GoogleForm />} />
        </Routes>
    )
};