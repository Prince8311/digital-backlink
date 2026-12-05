import { AdminSidebarWrapper } from "../../Styles/Admin/LayoutStyle";
import { Link, NavLink, useNavigate } from 'react-router-dom';

const menuItems = [
    { id: 'dashboard', label: 'Dashboard', path: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' },
    { id: 'users', label: 'Users', path: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' },
    { id: 'members', label: 'Members', path: 'M16 21H3v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2ZM13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3 5 2 2 4-5' },
    { id: 'services', label: 'Services', path: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 7h18v14H3ZM3 12a20 20 0 0 0 18 0M12 11v4' },
    { id: 'feedback', label: 'Feedback', path: 'M21 11a8 8 0 0 1-8 8H7l-5 3 2-6a8 8 0 1 1 17-5ZM8 10h8M8 14h5' },
];

const SidebarIcon = ({ path }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;

// Static profile until the authentication service supplies the signed-in user.
const defaultUser = { name: 'Soumyajit Zac', role: 'Super admin', avatar: `${process.env.PUBLIC_URL}/images/admin-avatar.png` };

const AdminSidebar = ({ user = defaultUser, onLogout }) => {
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
                    {menuItems.map(item => <NavLink key={item.id} to={item.id === 'dashboard' ? '/admin' : `/admin/${item.id}`} end={item.id === 'dashboard'} className={({ isActive }) => `sidebar-menu-item${isActive ? ' is-active' : ''}`}>
                        {({ isActive }) => <>
                        <SidebarIcon path={item.path} /><span>{item.label}</span>
                        {isActive && <span className="sidebar-active-mark" aria-hidden="true" />}
                        </>}
                    </NavLink>)}
                </nav>
            </div>
            <div className="sidebar-profile">
                <img className="sidebar-avatar" src={user.avatar || defaultUser.avatar} alt="" width="44" height="44" />
                <div className="sidebar-user"><strong title={user.name}>{user.name}</strong><span title={user.role}>{user.role}</span></div>
                <button className="sidebar-logout" type="button" title="Log out" aria-label="Log out" onClick={() => onLogout ? onLogout() : navigate('/admin/auth', { replace: true })}>
                    <SidebarIcon path="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M14 8l4 4-4 4M8 12h13" />
                </button>
            </div>
        </AdminSidebarWrapper>
    );
}

export default AdminSidebar;
