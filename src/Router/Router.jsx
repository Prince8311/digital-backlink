import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "../Components/ScrollToTop";

import PageLayout from "../Layouts/PageLayout";

import HomePage from "../Pages/Home";
import TermsConditionsPage from "../Pages/TermsCondition";
import PrivacyPolicyPage from "../Pages/PrivacyPolicy";

import AdminIndex from "../Admin/Index";
import AuthPage from "../Admin/Auth/Auth";

import AdminLayoutPage from "../Admin/Layout";
import DashboardPage from "../Admin/Screens/Dashboard";
import UsersPage from "../Admin/Screens/Users";
import MembersPage from "../Admin/Screens/Members";
import FeedbackPage from "../Admin/Screens/Feedback";
import ServicePage from "../Admin/Screens/Services";
import AccountPage from "../Admin/Screens/Account";
import RouteGuard from "../Services/Security/RouteGuard";

const Routers = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<PageLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="terms-and-conditions" element={<TermsConditionsPage />} />
                    <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                </Route>
                <Route path="admin" element={<AdminIndex />}>
                    <Route path="auth" element={<AuthPage />} />
                    <Route path="" element={<RouteGuard><AdminLayoutPage /></RouteGuard>}>
                        <Route index element={<DashboardPage />} />
                        <Route path="users" element={<UsersPage />} />
                        <Route path="members" element={<MembersPage />} />
                        <Route path="services" element={<ServicePage />} />
                        <Route path="feedback" element={<FeedbackPage />} />
                        <Route path="account" element={<AccountPage />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default Routers;
