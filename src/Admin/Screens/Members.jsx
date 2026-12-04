import { MembersPageWrapper } from "../../Styles/Admin/MembersStyle";
import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';

const imageRoot = `${process.env.PUBLIC_URL}/images/`;
const initialMembers = [
    { id: 1, name: 'Rahul Khan', role: 'CEO & Founder', specialty: 'Leadership', description: "Leads the company's vision, business strategy, growth initiatives, and client relationships.", image: `${imageRoot}rahul.jpeg` },
    { id: 2, name: 'Sachin Kundu', role: 'SEO Manager', specialty: 'Search operations', description: 'Oversees SEO operations, campaign management, keyword research, and on-page optimization.', image: `${imageRoot}sachin.jpeg` },
    { id: 3, name: 'Sandip Roy', role: 'Link Building & Outreach Manager', specialty: 'Connections', description: 'Manages guest posting, blogger outreach, publisher relationships, and link placement coordination.', image: '' },
    { id: 4, name: 'Suman Khan', role: 'Head of SEO', specialty: 'Search strategy', description: 'Leads SEO strategy, campaign direction, optimization initiatives, and departmental standards.', image: `${imageRoot}suman.jpeg` },
];
const blankMember = { name: '', role: '', specialty: '', description: '', image: '' };
const paths = {
    team: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    plus: 'M12 5v14M5 12h14', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    view: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    edit: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
const MemberPhoto = ({ member, ...props }) => <img {...props} src={member.image || `${imageRoot}admin-avatar.png`} alt={member.image ? '' : 'Placeholder portrait'} onError={event => { event.currentTarget.onerror = null; if (!event.currentTarget.src.endsWith('/admin-avatar.png')) event.currentTarget.src = `${imageRoot}admin-avatar.png`; }} />;

const MembersPage = () => {
    const [members, setMembers] = useState(initialMembers);
    const [query, setQuery] = useState('');
    const [dialog, setDialog] = useState(null);
    const [draft, setDraft] = useState(blankMember);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const visible = members.filter(member => `${member.name} ${member.role} ${member.specialty} ${member.description}`.toLowerCase().includes(query.trim().toLowerCase()));
    const openEditor = member => { setDraft(member ? { ...member } : { ...blankMember }); setError(''); setDialog({ type: 'edit', id: member?.id }); };
    const save = event => {
        event.preventDefault();
        const cleaned = { ...draft, ...Object.fromEntries(['name', 'role', 'specialty', 'description'].map(key => [key, draft[key].trim()])) };
        if (['name', 'role', 'specialty', 'description'].some(key => !cleaned[key])) { setError('Please complete all member details.'); return; }
        setMembers(current => dialog.id ? current.map(member => member.id === dialog.id ? { ...cleaned, id: member.id } : member) : [...current, { ...cleaned, id: Math.max(0, ...current.map(member => member.id)) + 1 }]);
        setNotice(`${cleaned.name} ${dialog.id ? 'updated' : 'added'} in this preview.`);
        setDialog(null);
    };
    return (
        <MembersPageWrapper>
            <header className="users-heading"><div><div className="users-eyebrow"><Icon name="team" /> THE PEOPLE BEHIND THE WORK</div><h1>Company members<span>.</span></h1><p>Meet your team. Manage their profiles, roles, and expertise in one place.</p></div><button className="users-add" onClick={() => openEditor()}><Icon name="plus" />Add new member</button></header>
            <div className="users-overview"><div className="users-overview-icon"><Icon name="team" /></div><div><strong>{String(members.length).padStart(2, '0')}</strong><span>Team members</span></div><i /><div><strong>{String(new Set(members.map(member => member.specialty.toLowerCase())).size).padStart(2, '0')}</strong><span>Areas of expertise</span></div><span className="users-preview-label">Our company directory</span></div>
            <section className="users-table-card" aria-labelledby="members-directory-title">
                <div className="users-toolbar"><div className="users-directory-title"><h2 id="members-directory-title">Member directory</h2><span>{members.length} members</span></div><label className="users-search"><Icon name="search" /><input aria-label="Search members" placeholder="Search name, role or specialty..." value={query} onChange={event => setQuery(event.target.value)} /></label></div>
                <div className="users-table-scroll" tabIndex={0} role="region" aria-label="Company members table">
                    <table className="members-table"><colgroup><col className="member-name-col" /><col className="member-role-col" /><col className="member-specialty-col" /><col className="member-description-col" /><col className="member-actions-col" /></colgroup><thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Specialty</th><th scope="col">Description</th><th scope="col" className="users-action-heading">Action</th></tr></thead>
                        <tbody>{visible.map(member => <tr key={member.id}><td><div className="users-name-cell"><MemberPhoto member={member} className="member-photo" width="42" height="42" /><span className="users-name" title={member.name}>{member.name}</span></div></td><td><span className="member-role">{member.role}</span></td><td><span className={`member-specialty specialty-${member.id % 4}`}>{member.specialty}</span></td><td><p className="member-description">{member.description}</p></td><td><div className="users-actions"><button type="button" title="View member" aria-label={`View ${member.name}`} onClick={() => setDialog({ type: 'view', member })}><Icon name="view" /></button><button type="button" title="Edit member" aria-label={`Edit ${member.name}`} onClick={() => openEditor(member)}><Icon name="edit" /></button><button type="button" className="users-delete" title="Delete member" aria-label={`Delete ${member.name}`} onClick={() => setDialog({ type: 'delete', member })}><Icon name="delete" /></button></div></td></tr>)}</tbody>
                    </table>
                    {!visible.length && <div className="users-empty"><Icon name="team" /><h3>{members.length ? 'No matching members' : 'Your team directory is empty'}</h3><p>{members.length ? 'Try a different name, role, or specialty.' : 'Add your first company member to get started.'}</p></div>}
                </div>
                <footer className="users-table-footer"><span>Showing <strong>{visible.length}</strong> of <strong>{members.length}</strong> members</span><span><Icon name="team" />People, expertise & collaboration</span></footer>
            </section>
            <div className="users-bottom-note"><p>Preview directory · Changes reset on refresh. Missing photos use a placeholder.</p><p role="status">{notice}</p></div>
            <Dialog open={dialog?.type === 'view'} onClose={() => setDialog(null)} fullWidth maxWidth="sm" aria-labelledby="member-view-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <DialogTitle id="member-view-title">Member profile</DialogTitle><DialogContent>
                    {dialog?.member && <><div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24 }}><MemberPhoto member={dialog.member} width="76" height="76" style={{ objectFit: 'cover', borderRadius: 18 }} /><div style={{ minWidth: 0, overflowWrap: 'anywhere' }}><h3 style={{ margin: '0 0 5px', color: '#253e60' }}>{dialog.member.name}</h3><p style={{ margin: 0, color: '#7b8ca3' }}>{dialog.member.role}</p></div></div><dl style={{ margin: 0, overflowWrap: 'anywhere' }}><dt style={{ color: '#758aa7', fontSize: 12 }}>SPECIALTY</dt><dd style={{ margin: '6px 0 22px', color: '#4269aa' }}>{dialog.member.specialty}</dd><dt style={{ color: '#758aa7', fontSize: 12 }}>ABOUT THIS MEMBER</dt><dd style={{ margin: '6px 0 0', color: '#5a708e', lineHeight: 1.9, whiteSpace: 'pre-wrap' }}>{dialog.member.description}</dd></dl></>}
                </DialogContent><DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Close</Button><Button variant="contained" disableElevation onClick={() => openEditor(dialog.member)}>Edit member</Button></DialogActions>
            </Dialog>
            <Dialog open={dialog?.type === 'edit'} onClose={() => setDialog(null)} fullWidth maxWidth="sm" aria-labelledby="member-editor-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <form onSubmit={save}><DialogTitle id="member-editor-title">{dialog?.id ? 'Edit member' : 'Add new member'}</DialogTitle><DialogContent sx={{ display: 'grid', gap: 2, pt: '12px !important' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><MemberPhoto member={draft} width="60" height="60" style={{ borderRadius: 14, objectFit: 'cover' }} /><div><label htmlFor="member-photo-upload" style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>Profile photo</label><input id="member-photo-upload" type="file" accept="image/jpeg,image/png,image/webp" style={{ width: '100%', maxWidth: 260 }} onChange={event => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) { setError('Choose a JPG, PNG, or WebP image under 5 MB.'); event.target.value = ''; return; }
                        const reader = new FileReader(); reader.onload = () => { setDraft(current => ({ ...current, image: reader.result })); setError(''); }; reader.onerror = () => setError('Could not read the image. Please try another file.'); reader.readAsDataURL(file);
                    }} /></div></div>
                    {['name', 'role', 'specialty'].map((field, index) => <TextField key={field} autoFocus={index === 0} label={{ name: 'Name', role: 'Role', specialty: 'Specialty' }[field]} required fullWidth value={draft[field]} onChange={event => setDraft({ ...draft, [field]: event.target.value })} slotProps={{ htmlInput: { maxLength: 100 } }} />)}
                    <TextField label="Description" required multiline minRows={4} fullWidth value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} slotProps={{ htmlInput: { maxLength: 2000 } }} helperText="The table shows up to three lines. View opens the full description." />
                    {error && <p role="alert" style={{ color: '#b63850', fontSize: 13, margin: 0 }}>{error}</p>}
                </DialogContent><DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Cancel</Button><Button variant="contained" type="submit" disableElevation>Save member</Button></DialogActions></form>
            </Dialog>
            <Dialog open={dialog?.type === 'delete'} onClose={() => setDialog(null)} fullWidth maxWidth="xs" aria-labelledby="member-delete-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}><DialogTitle id="member-delete-title">Delete member?</DialogTitle><DialogContent>Remove {dialog?.member?.name} from this preview directory?</DialogContent><DialogActions sx={{ px: 3, pb: 3 }}><Button onClick={() => setDialog(null)}>Cancel</Button><Button color="error" variant="contained" disableElevation onClick={() => { setMembers(current => current.filter(member => member.id !== dialog.member.id)); setNotice(`${dialog.member.name} removed from this preview.`); setDialog(null); }}>Delete member</Button></DialogActions></Dialog>
        </MembersPageWrapper>
    );
}

export default MembersPage;
