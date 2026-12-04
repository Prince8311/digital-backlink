import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import MotionExperience from "../Components/MotionExperience";
import { PageWrapper } from "../Styles/LayoutStyle";

const PageLayout = () => {
    return (
        <PageWrapper>
            <MotionExperience />
            <div className="top_section"><Navbar /></div>
            <div className="body_section"><Outlet /></div>
            <div className="bottom_section"><Footer /></div>
        </PageWrapper>
    );
}

export default PageLayout;
