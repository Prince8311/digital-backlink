import { MembersPageWrapper } from "../../Styles/Admin/MembersStyle";
import { baseURL, getApiEndpoints } from '../../Services/Api/ApiConfig';
import axiosInstance from '../../Services/Middleware/AxiosInstance';
import { useEffect, useState } from 'react';
import MemberPhoto from '../Components/MemberPhoto';
import MemberEditorModal from '../Components/Modals/MemberEditorModal';
import ViewMemberModal from '../Components/Modals/ViewMemberModal';
import DeleteMemberModal from '../Components/Modals/DeleteMemberModal';

const api = getApiEndpoints();
const imageRoot = baseURL + '/api/member/images/';
const formatMember = row => ({
    id: row.id,
    name: row.name,
    role: row.role,
    specialty: row.specialty,
    description: row.description,
    email: row.email ?? '',
    contactNo: row.phone ?? '',
    linkedin: row.linkedin ?? '',
    image: row.profile_image ? imageRoot + 'profile/' + row.profile_image : '',
    coverImage: row.background_image ? imageRoot + 'background/' + row.background_image : '',
});

const paths = {
    team: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    plus: 'M12 5v14M5 12h14', search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    view: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    edit: 'm15 4 5 5M3 21l5-1L21 7a2 2 0 0 0-5-5L3 15v6ZM12 21h9',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;


const MembersPage = () => {
    const [members, setMembers] = useState([]);
    const [revision, setRevision] = useState(0);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const refreshMembers = () => setRevision(current => current + 1);

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            setLoading(true);
            setLoadError('');
            try {
                const rows = [];
                // Keep local search and counts across all pages of the admin directory.
                for (let page = 1; !controller.signal.aborted; page++) {
                    const { data } = await axiosInstance.get(api.members, {
                        params: { page }, signal: controller.signal,
                    });
                    if (data.status !== 200 || !Array.isArray(data.members)) {
                        throw new Error(data.message || 'Unable to load members.');
                    }
                    rows.push(...data.members);
                    if (!data.members.length || rows.length >= (data.totalCount ?? 0)) break;
                }
                if (!controller.signal.aborted) setMembers(rows.map(formatMember));
            } catch (error) {
                if (!controller.signal.aborted) setLoadError(error.response?.data?.message || error.message);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };
        load();
        return () => controller.abort();
    }, [revision]);
    const [query, setQuery] = useState('');
    const [dialog, setDialog] = useState(null);
    const [notice, setNotice] = useState('');
    const visible = members.filter(member => `${member.name} ${member.role} ${member.specialty} ${member.description}`.toLowerCase().includes(query.trim().toLowerCase()));
    const closeDialog = () => setDialog(null);
    const openEditor = member => setDialog({ type: 'edit', member });
    const deleteMember = () => {
        setMembers(current => current.filter(member => member.id !== dialog.member.id));
        setNotice(`${dialog.member.name} removed from this preview.`);
        closeDialog();
    };
    return (
        <MembersPageWrapper>
            <header className="users-heading"><div><div className="users-eyebrow"><Icon name="team" /> THE PEOPLE BEHIND THE WORK</div><h1>Company members<span>.</span></h1><p>Meet your team. Manage their profiles, roles, and expertise in one place.</p></div><button className="users-add" onClick={() => openEditor()}><Icon name="plus" />Add new member</button></header>
            <div className="users-overview"><div className="users-overview-icon"><Icon name="team" /></div><div><strong>{String(members.length).padStart(2, '0')}</strong><span>Team members</span></div><i /><div><strong>{String(new Set(members.map(member => member.specialty.toLowerCase())).size).padStart(2, '0')}</strong><span>Areas of expertise</span></div><span className="users-preview-label">Our company directory</span></div>
            <section className="users-table-card" aria-labelledby="members-directory-title">
                <div className="users-toolbar"><div className="users-directory-title"><h2 id="members-directory-title">Member directory</h2><span>{members.length} members</span></div><label className="users-search"><Icon name="search" /><input aria-label="Search members" placeholder="Search name, role or specialty..." value={query} onChange={event => setQuery(event.target.value)} /></label></div>
                <div className="users-table-scroll" tabIndex={0} role="region" aria-label="Company members table">
                    <table className="members-table"><colgroup><col className="member-name-col" /><col className="member-role-col" /><col className="member-specialty-col" /><col className="member-description-col" /><col className="member-actions-col" /></colgroup><thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Specialty</th><th scope="col">Description</th><th scope="col" className="users-action-heading">Action</th></tr></thead>
                        <tbody>{!loading && !loadError && visible.map(member => <tr key={member.id}><td><div className="users-name-cell"><MemberPhoto member={member} className="member-photo" width="42" height="42" /><span className="users-name" title={member.name}>{member.name}</span></div></td><td><span className="member-role">{member.role}</span></td><td><span className={`member-specialty specialty-${member.id % 4}`}>{member.specialty}</span></td><td><p className="member-description">{member.description}</p></td><td><div className="users-actions"><button type="button" title="View member" aria-label={`View ${member.name}`} onClick={() => setDialog({ type: 'view', member })}><Icon name="view" /></button><button type="button" title="Edit member" aria-label={`Edit ${member.name}`} onClick={() => openEditor(member)}><Icon name="edit" /></button><button type="button" className="users-delete" title="Delete member" aria-label={`Delete ${member.name}`} onClick={() => setDialog({ type: 'delete', member })}><Icon name="delete" /></button></div></td></tr>)}</tbody>
                    </table>
                    {loading && <p role="status">Loading members?</p>}
                    {loadError && <p role="alert">{loadError} <button onClick={refreshMembers}>Retry</button></p>}
                    {!loading && !loadError && !visible.length && <div className="users-empty"><Icon name="team" /><h3>{members.length ? 'No matching members' : 'Your team directory is empty'}</h3><p>{members.length ? 'Try a different name, role, or specialty.' : 'Add your first company member to get started.'}</p></div>}
                </div>
                <footer className="users-table-footer"><span>Showing <strong>{visible.length}</strong> of <strong>{members.length}</strong> members</span><span><Icon name="team" />People, expertise & collaboration</span></footer>
            </section>
            <div className="users-bottom-note"><p>Preview directory · Changes reset on refresh. Missing photos use a placeholder.</p><p role="status">{notice}</p></div>
            {dialog?.type === 'view' && (
                <ViewMemberModal member={dialog.member} onClose={closeDialog} onEdit={openEditor} />
            )}
            {dialog?.type === 'edit' && (
                <MemberEditorModal member={dialog.member} onClose={closeDialog} refreshMembers={refreshMembers} />
            )}
            {dialog?.type === 'delete' && (
                <DeleteMemberModal member={dialog.member} onClose={closeDialog} onConfirm={deleteMember} />
            )}
        </MembersPageWrapper>
    );
}

export default MembersPage;
