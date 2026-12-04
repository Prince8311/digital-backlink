import { Outlet } from "react-router-dom";
import { AdminLayoutWrapper } from "../Styles/Admin/LayoutStyle";
import AdminSidebar from "./Components/Sidebar";

const AdminLayoutPage = () => {
    return (
        <AdminLayoutWrapper>
            <div className="panel_left">
                <AdminSidebar />
            </div>
            <div className="panel_right">
                <Outlet />
            </div>
        </AdminLayoutWrapper>
    );
}

export default AdminLayoutPage;