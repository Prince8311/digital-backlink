import { AdminSidebarWrapper } from "../../Styles/Admin/LayoutStyle";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UserData } from '../Context/PageContext';

export const menuItems = [
    { id: 'dashboard', label: 'Dashboard', path: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' },
    { id: 'users', label: 'Users', path: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' },
    { id: 'members', label: 'Members', path: 'M16 21H3v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2ZM13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3 5 2 2 4-5' },
    { id: 'services', label: 'Services', path: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 7h18v14H3ZM3 12a20 20 0 0 0 18 0M12 11v4' },
    { id: 'feedback', label: 'Feedback', path: 'M21 11a8 8 0 0 1-8 8H7l-5 3 2-6a8 8 0 1 1 17-5ZM8 10h8M8 14h5' },
];

const navigationItems = [
    ...menuItems,
    { id: 'account', label: 'My account', path: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM15.5 9a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM5 19a7.5 7.5 0 0 1 14 0' },
];

export const SidebarIcon = ({ path }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;

const AdminSidebar = ({ onLogout }) => {
    const { userDetails } = UserData();
    const navigate = useNavigate();
    return (
        <AdminSidebarWrapper>
            <Link className="brand sidebar-brand" to="/admin" aria-label="Digital Backlink admin home">
                <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="" />
                <strong className="brand-wordmark"><span className="brand-digital">DIGITAL</span><span className="brand-backlink">Backlink<span className="brand-accent" aria-hidden="true">.</span></span></strong>
            </Link>
            <div className="sidebar-navigation">
                <p className="sidebar-menu-label">WORKSPACE</p>
                <nav aria-label="Admin navigation">
                    {navigationItems.map(item => <NavLink key={item.id} aria-label={item.label} to={item.id === 'dashboard' ? '/admin' : `/admin/${item.id}`} end={item.id === 'dashboard'} className={({ isActive }) => `sidebar-menu-item${isActive ? ' is-active' : ''}`}>
                        {({ isActive }) => <>
                        <SidebarIcon path={item.path} /><span>{item.label}</span>
                        {isActive && <span className="sidebar-active-mark" aria-hidden="true" />}
                        </>}
                    </NavLink>)}
                </nav>
            </div>
            <div className="sidebar-profile">
                <img className="sidebar-avatar" src={`${process.env.PUBLIC_URL}/images/admin-avatar.png`} alt="" width="44" height="44" />
                <div className="sidebar-user"><strong title={userDetails?.name}>{userDetails?.name || 'Loading...'}</strong><span title={userDetails?.type}>{userDetails?.type || ''}</span></div>
                <button className="sidebar-logout" type="button" title="Log out" aria-label="Log out" onClick={() => onLogout ? onLogout() : navigate('/admin/auth', { replace: true })}>
                    <SidebarIcon path="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M14 8l4 4-4 4M8 12h13" />
                </button>
            </div>
        </AdminSidebarWrapper>
    );
}

export default AdminSidebar;
