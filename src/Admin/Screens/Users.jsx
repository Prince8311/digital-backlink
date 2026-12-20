import { UsersPageWrapper } from "../../Styles/Admin/UsersStyle";
import { useEffect, useState } from 'react';
import UserEditorModal from '../Components/Modals/UserEditorModal';
import UserStatusDropdown from '../Components/Modals/UserStatusDropdown';
import DeleteUserModal from '../Components/Modals/DeleteUserModal';
import { getApiEndpoints } from '../../Services/Api/ApiConfig';
import axiosInstance from '../../Services/Middleware/AxiosInstance';

const api = getApiEndpoints();
const formatUser = user => ({
    ...user,
    contact: user.phone ?? '',
    status: Number(user.status) === 1 ? 'Active' : 'Inactive',
});
const paths = {
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    plus: 'M12 5v14M5 12h14', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    edit: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
    shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6ZM8 12l3 3 5-6',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [{ totalCount, activeCount, inactiveCount }, setCounts] = useState({
        totalCount: 0, activeCount: 0, inactiveCount: 0,
    });
    const [revision, setRevision] = useState(0);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const refreshUsers = () => setRevision(current => current + 1);

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            setLoading(true);
            setLoadError('');
            try {
                const rows = [];
                let counts;
                for (let page = 1; !controller.signal.aborted;) {
                    const { data } = await axiosInstance.get(api.users, {
                        params: { page }, signal: controller.signal,
                    });
                    if (data.status !== 200 || !Array.isArray(data.users)) {
                        throw new Error(data.message || 'Unable to load users.');
                    }
                    rows.push(...data.users);
                    counts = {
                        totalCount: data.totalCount,
                        activeCount: data.activeCount,
                        inactiveCount: data.inactiveCount,
                    };
                    if (!data.users.length || rows.length >= data.totalCount) break;
                    page = Number(data.currentPage) + 1;
                }
                if (!controller.signal.aborted) {
                    setUsers(rows.map(formatUser));
                    setCounts(counts);
                }
            } catch (error) {
                if (!controller.signal.aborted) setLoadError(error.response?.data?.message || error.message || 'Unable to load users.');
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };
        load();
        return () => controller.abort();
    }, [revision]);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('All');
    const [dialog, setDialog] = useState(null);
    const visibleUsers = users.filter(user => (status === 'All' || user.status === status) && `${user.name} ${user.email} ${user.contact}`.toLowerCase().includes(query.trim().toLowerCase()));
    const closeDialog = () => setDialog(null);
    const openEditor = user => setDialog({ type: 'edit', user });
    return (
        <UsersPageWrapper>
            <header className="users-heading">
                <div><div className="users-eyebrow"><Icon name="shield" /> WORKSPACE ACCESS</div><h1>Portal users<span>.</span></h1><p>Manage the people who can access your admin workspace.</p></div>
                <button className="users-add" onClick={() => openEditor()}><Icon name="plus" />Add new user</button>
            </header>
            <div className="users-overview" aria-label="User summary">
                <div className="users-overview-icon"><Icon name="users" /></div>
                <div><strong>{totalCount.toString().padStart(2, '0')}</strong><span>Total users</span></div>
                <i />
                <div><strong>{activeCount.toString().padStart(2, '0')}</strong><span><b className="summary-dot active" />Active accounts</span></div>
                <i />
                <div><strong>{inactiveCount.toString().padStart(2, '0')}</strong><span><b className="summary-dot inactive" />Inactive accounts</span></div>
                <span className="users-preview-label">Workspace accounts</span>
            </div>
            <section className="users-table-card" aria-labelledby="users-directory-title">
                <div className="users-toolbar">
                    <div className="users-directory-title"><h2 id="users-directory-title">User directory</h2><span>{totalCount} users</span></div>
                    <div className="users-tools">
                        <label className="users-search"><Icon name="search" /><input aria-label="Search users" placeholder="Search name, email or phone..." value={query} onChange={event => setQuery(event.target.value)} /></label>
                        <UserStatusDropdown filter value={status} onChange={setStatus} />
                    </div>
                </div>
                <div className="users-table-scroll" tabIndex={0} role="region" aria-label="Portal users table">
                    <table>
                        <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Contact No.</th><th scope="col">Status</th><th scope="col" className="users-action-heading">Action</th></tr></thead>
                        <tbody>{!loading && !loadError && visibleUsers.map(user => <tr key={user.id}>
                            <td><div className="users-name-cell"><span className={`users-avatar tone-${user.id % 4}`} aria-hidden="true">{user.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('')}</span><span className="users-name" title={user.name}>{user.name}</span></div></td>
                            <td><span className="users-email" title={user.email}>{user.email}</span></td>
                            <td className="users-contact">{user.contact}</td>
                            <td><span className={`users-status ${user.status.toLowerCase()}`}><i />{user.status}</span></td>
                            <td><div className="users-actions"><button type="button" aria-label={`Edit ${user.name}`} title={user.type === 'employee' ? 'Edit user' : 'Only employee accounts can be edited'} disabled={user.type !== 'employee'} onClick={() => openEditor(user)}><Icon name="edit" /></button><button type="button" className="users-delete" aria-label={`Delete ${user.name}`} title="Delete user" onClick={() => setDialog({ type: 'delete', user })}><Icon name="delete" /></button></div></td>
                        </tr>)}</tbody>
                    </table>
                    {loading && <p role="status">Loading users...</p>}
                    {loadError && <p role="alert">{loadError} <button type="button" onClick={refreshUsers}>Retry</button></p>}
                    {!loading && !loadError && visibleUsers.length === 0 && <div className="users-empty"><Icon name="search" /><h3>{users.length ? 'No matching users' : 'Your directory is empty'}</h3><p>{users.length ? 'Try another search or status filter.' : 'Add your first portal user to get started.'}</p></div>}
                </div>
                <footer className="users-table-footer"><span>Showing <strong>{visibleUsers.length}</strong> of <strong>{totalCount}</strong> users</span><span><Icon name="shield" />Admin portal access</span></footer>
            </section>
            {dialog?.type === 'edit' && (
                <UserEditorModal user={dialog.user} onClose={closeDialog} refreshUsers={refreshUsers} />
            )}
            {dialog?.type === 'delete' && (
                <DeleteUserModal user={dialog.user} onClose={closeDialog} refreshUsers={refreshUsers} />
            )}
        </UsersPageWrapper>
    );
}

export default UsersPage;
