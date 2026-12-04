import { UsersPageWrapper } from "../../Styles/Admin/UsersStyle";
import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';

const initialUsers = [
    { id: 1, name: 'Aarav Sharma', email: 'aarav.sharma@example.com', contact: '+91 98765 43210', status: 'Active' },
    { id: 2, name: 'Ananya Roy', email: 'ananya.roy@example.com', contact: '+91 98765 43211', status: 'Active' },
    { id: 3, name: 'Rohan Mehta', email: 'rohan.mehta@example.com', contact: '+91 98765 43212', status: 'Inactive' },
    { id: 4, name: 'Priya Kapoor', email: 'priya.kapoor@example.com', contact: '+91 98765 43213', status: 'Active' },
    { id: 5, name: 'Kabir Das', email: 'kabir.das@example.com', contact: '+91 98765 43214', status: 'Active' },
    { id: 6, name: 'Meera Sen', email: 'meera.sen@example.com', contact: '+91 98765 43215', status: 'Inactive' },
];
const blankUser = { name: '', email: '', contact: '', status: 'Active' };
const paths = {
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    plus: 'M12 5v14M5 12h14', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    edit: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
    shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6ZM8 12l3 3 5-6',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;

const UsersPage = () => {
    const [users, setUsers] = useState(initialUsers);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('All');
    const [dialog, setDialog] = useState(null);
    const [draft, setDraft] = useState(blankUser);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const activeCount = users.filter(user => user.status === 'Active').length;
    const visibleUsers = users.filter(user => (status === 'All' || user.status === status) && `${user.name} ${user.email} ${user.contact}`.toLowerCase().includes(query.trim().toLowerCase()));
    const openEditor = user => {
        setDraft(user ? { ...user } : { ...blankUser });
        setError('');
        setDialog({ type: 'edit', id: user?.id });
    };
    const saveUser = event => {
        event.preventDefault();
        const cleaned = { ...draft, name: draft.name.trim(), email: draft.email.trim(), contact: draft.contact.trim() };
        if (!cleaned.name || !cleaned.contact) { setError('Enter a name and contact number.'); return; }
        if (users.some(user => user.id !== dialog.id && user.email.toLowerCase() === cleaned.email.toLowerCase())) { setError('A user with this email already exists.'); return; }
        setUsers(current => dialog.id ? current.map(user => user.id === dialog.id ? { ...cleaned, id: user.id } : user) : [...current, { ...cleaned, id: Math.max(0, ...current.map(user => user.id)) + 1 }]);
        setNotice(`${cleaned.name} ${dialog.id ? 'updated' : 'added'} in this preview.`);
        setDialog(null);
    };
    return (
        <UsersPageWrapper>
            <header className="users-heading">
                <div><div className="users-eyebrow"><Icon name="shield" /> WORKSPACE ACCESS</div><h1>Portal users<span>.</span></h1><p>Manage the people who can access your admin workspace.</p></div>
                <button className="users-add" onClick={() => openEditor()}><Icon name="plus" />Add new user</button>
            </header>
            <div className="users-overview" aria-label="User summary">
                <div className="users-overview-icon"><Icon name="users" /></div>
                <div><strong>{users.length.toString().padStart(2, '0')}</strong><span>Total users</span></div>
                <i />
                <div><strong>{activeCount.toString().padStart(2, '0')}</strong><span><b className="summary-dot active" />Active accounts</span></div>
                <i />
                <div><strong>{(users.length - activeCount).toString().padStart(2, '0')}</strong><span><b className="summary-dot inactive" />Inactive accounts</span></div>
                <span className="users-preview-label">Demo workspace</span>
            </div>
            <section className="users-table-card" aria-labelledby="users-directory-title">
                <div className="users-toolbar">
                    <div className="users-directory-title"><h2 id="users-directory-title">User directory</h2><span>{users.length} users</span></div>
                    <div className="users-tools">
                        <label className="users-search"><Icon name="search" /><input aria-label="Search users" placeholder="Search name, email or phone..." value={query} onChange={event => setQuery(event.target.value)} /></label>
                        <select aria-label="Filter users by status" value={status} onChange={event => setStatus(event.target.value)}><option value="All">All statuses</option><option>Active</option><option>Inactive</option></select>
                    </div>
                </div>
                <div className="users-table-scroll" tabIndex={0} role="region" aria-label="Portal users table">
                    <table>
                        <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Contact No.</th><th scope="col">Status</th><th scope="col" className="users-action-heading">Action</th></tr></thead>
                        <tbody>{visibleUsers.map(user => <tr key={user.id}>
                            <td><div className="users-name-cell"><span className={`users-avatar tone-${user.id % 4}`} aria-hidden="true">{user.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('')}</span><span className="users-name" title={user.name}>{user.name}</span></div></td>
                            <td><span className="users-email" title={user.email}>{user.email}</span></td>
                            <td className="users-contact">{user.contact}</td>
                            <td><span className={`users-status ${user.status.toLowerCase()}`}><i />{user.status}</span></td>
                            <td><div className="users-actions"><button type="button" aria-label={`Edit ${user.name}`} title="Edit user" onClick={() => openEditor(user)}><Icon name="edit" /></button><button type="button" className="users-delete" aria-label={`Delete ${user.name}`} title="Delete user" onClick={() => setDialog({ type: 'delete', user })}><Icon name="delete" /></button></div></td>
                        </tr>)}</tbody>
                    </table>
                    {visibleUsers.length === 0 && <div className="users-empty"><Icon name="search" /><h3>{users.length ? 'No matching users' : 'Your directory is empty'}</h3><p>{users.length ? 'Try another search or status filter.' : 'Add your first portal user to get started.'}</p></div>}
                </div>
                <footer className="users-table-footer"><span>Showing <strong>{visibleUsers.length}</strong> of <strong>{users.length}</strong> users</span><span><Icon name="shield" />Admin portal access</span></footer>
            </section>
            <div className="users-bottom-note"><p>Sample data · Changes stay in this preview and reset on refresh.</p><p role="status">{notice}</p></div>
            <Dialog open={dialog?.type === 'edit'} onClose={() => setDialog(null)} fullWidth maxWidth="xs" aria-labelledby="user-editor-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <form onSubmit={saveUser}>
                    <DialogTitle id="user-editor-title">{dialog?.id ? 'Edit user' : 'Add new user'}</DialogTitle>
                    <DialogContent sx={{ display: 'grid', gap: 2, pt: '12px !important' }}>
                        <TextField autoFocus label="Name" value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} required fullWidth slotProps={{ htmlInput: { maxLength: 100 } }} />
                        <TextField label="Email" type="email" value={draft.email} onChange={event => { setDraft({ ...draft, email: event.target.value }); setError(''); }} required fullWidth slotProps={{ htmlInput: { maxLength: 254 } }} />
                        <TextField label="Contact No." type="tel" value={draft.contact} onChange={event => setDraft({ ...draft, contact: event.target.value })} required fullWidth slotProps={{ htmlInput: { maxLength: 25, pattern: '[+0-9() .-]{7,25}' } }} />
                        <TextField select label="Status" value={draft.status} onChange={event => setDraft({ ...draft, status: event.target.value })}><MenuItem value="Active">Active</MenuItem><MenuItem value="Inactive">Inactive</MenuItem></TextField>
                        {error && <p role="alert" style={{ color: '#b63850', fontSize: 13, margin: 0 }}>{error}</p>}
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Cancel</Button><Button variant="contained" type="submit" disableElevation>Save user</Button></DialogActions>
                </form>
            </Dialog>
            <Dialog open={dialog?.type === 'delete'} onClose={() => setDialog(null)} fullWidth maxWidth="xs" aria-labelledby="user-delete-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <DialogTitle id="user-delete-title">Delete user?</DialogTitle><DialogContent>Remove {dialog?.user?.name} from this preview directory?</DialogContent><DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Cancel</Button><Button color="error" variant="contained" disableElevation onClick={() => { setUsers(current => current.filter(user => user.id !== dialog.user.id)); setNotice(`${dialog.user.name} removed from this preview.`); setDialog(null); }}>Delete user</Button></DialogActions>
            </Dialog>
        </UsersPageWrapper>
    );
}

export default UsersPage;
