import { Outlet } from "react-router-dom";
import { AdminLayoutWrapper } from "../Styles/Admin/LayoutStyle";
import AdminSidebar from "./Components/Sidebar";
import { UserProvider } from "./Context/PageContext";

const AdminLayoutPage = () => {
    return (
        <UserProvider>
            <AdminLayoutWrapper>
                <div className="panel_left">
                    <AdminSidebar />
                </div>
                <div className="panel_right">
                    <Outlet />
                </div>
            </AdminLayoutWrapper>
        </UserProvider>
    );
}

export default AdminLayoutPage;