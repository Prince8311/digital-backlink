import { useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import MemberPhoto from '../MemberPhoto';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Loader/ButtonLoader';
 
const blankMember = { name: '', role: '', specialty: '', description: '', image: '', coverImage: '', linkedin: '', email: '', contactNo: '' };
const photos = { image: 'Profile photo', coverImage: 'Background image' };
const fields = { name: 'Name', role: 'Role', specialty: 'Specialty' };

const MemberEditorModal = ({ member, onClose, refreshMembers }) => {
    const api = getApiEndpoints();
    const [draft, setDraft] = useState({ ...blankMember, ...member });
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    const [uploads, setUploads] = useState({});
    const [reading, setReading] = useState(false);
    const details = { ...draft };
    const required = [...Object.keys(fields), 'description', 'email', 'linkedin', 'contactNo'];
    required.forEach(key => { details[key] = draft[key].trim(); });
    const unchanged = member && Object.keys(blankMember).every(key => details[key] === (member[key] ?? ''));
    const validLink = !details.linkedin || /^https:\/\/(?:[a-z0-9-]+\.)*linkedin\.com\/in\/[^/?#\s]+(?:[/?#]\S*)?$/i.test(details.linkedin);
    const disabled = saving || !validLink || reading || unchanged || required.some(key => !details[key]);

    const updateField = ({ target }) => setDraft(current => ({ ...current, [target.name]: target.value }));
    const uploadPhoto = event => {
        const key = event.target.name;
        const file = event.target.files?.[0];
        if (!file) return;
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
            setError('Choose a JPG, PNG, or WebP image up to 5 MB.');
            event.target.value = '';
            return;
        }
        setError('');
        setReading(true);
        const reader = new FileReader();
        reader.onload = () => {
            setUploads(current => ({ ...current, [key]: file }));
            setDraft(current => ({ ...current, [key]: reader.result }));
        };
        reader.onerror = () => setError('Could not read the image. Please try another file.');
        reader.onloadend = () => setReading(false);
        reader.readAsDataURL(file);
    };
    const submit = async event => {
        event.preventDefault();
        if (disabled) return;
        if (member && (!Number.isInteger(Number(member.id)) || Number(member.id) < 1)) {
            setError('Select a valid member to edit.');
            return;
        }
        const payload = new FormData();
        if (member) payload.append('id', member.id);
        for (const key of required) payload.append(key === 'contactNo' ? 'phone' : key, details[key]);
        if (uploads.image) payload.append('profile', uploads.image);
        if (uploads.coverImage) payload.append('background', uploads.coverImage);

        setError('');
        setSaving(true);
        try {
            const { data } = await axiosInstance.post(api.insertMember, payload, {
                params: { intent: member ? 'update' : 'add' },
            });
            if (data.status !== 200 && data.status !== 201) {
                setError(data.message || 'Unable to save member.');
                return;
            }
            toast.success(data.message || (member ? 'Member updated.' : 'Member added.'));
            refreshMembers?.();
            onClose();
        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Unable to save member.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="member-editor-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
            <ModalForm onSubmit={submit} aria-busy={saving} aria-label="Member details">
                <DialogTitle id="member-editor-title">{member ? 'Edit member' : 'Add new member'}</DialogTitle>
                <DialogContent component="fieldset" disabled={saving} sx={{
                    border: 0, margin: 0, minWidth: 0,
                    display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                    gap: '14px 16px', pt: '6px !important',
                    '& input[type=file]': { padding: '8px', textOverflow: 'ellipsis' },
                    '& input::file-selector-button': { border: 0, borderRadius: '6px', padding: '5px 8px', background: '#eaf8fc', color: '#087bb5', font: 'inherit', cursor: 'pointer' },
                    '&& textarea': { height: 80, minHeight: 0, resize: 'none' },
                }}>
                    {Object.entries(photos).map(([key, label]) => (
                        <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                            {key === 'image'
                                ? <MemberPhoto member={draft} width="50" height="50" style={{ borderRadius: '50%', objectFit: 'cover' }} />
                                : draft.coverImage && <img src={draft.coverImage} alt="Background preview" width="68" height="50" style={{ borderRadius: 9, objectFit: 'cover' }} />}
                            <label style={{ flex: 1 }}>{label}
                                <input name={key} type="file" accept="image/jpeg,image/png,image/webp" disabled={reading} onChange={uploadPhoto} />
                            </label>
                        </div>
                    ))}
                    {error && <p role="alert" style={{ gridColumn: '1 / -1', margin: 0, color: '#b63850' }}>{error}</p>}
                    {Object.entries(fields).map(([key, label]) => (
                        <label key={key}>{label} <span>*</span>
                            <input name={key} autoFocus={key === 'name'} required maxLength={100} placeholder={`Enter member ${key}`} value={draft[key]} onChange={updateField} />
                        </label>
                    ))}
                    <label>LinkedIn URL <span>*</span>
                        <input name="linkedin" type="url" required placeholder="https://www.linkedin.com/in/username" value={draft.linkedin} onChange={updateField} aria-invalid={!validLink} />
                        {!validLink && <small role="alert">Use a profile link starting with https://www.linkedin.com/in/</small>}
                    </label>
                    <label>Email <span>*</span>
                        <input name="email" type="email" required autoComplete="email" placeholder="Enter email address" value={draft.email} onChange={updateField} />
                    </label>
                    <label>Contact number <span>*</span>
                        <input name="contactNo" type="tel" required autoComplete="tel" placeholder="Enter contact number" value={draft.contactNo} onChange={updateField} />
                    </label>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <label>Description <span>*</span>
                            <textarea name="description" required rows={3} maxLength={2000} placeholder="Tell us about this member..." value={draft.description} onChange={updateField} aria-describedby="member-description-help" />
                        </label>
                    </div>
                </DialogContent>
                <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                    <button className="editor-cancel" type="button" disabled={saving} onClick={onClose}>Cancel</button>
                    <button className="editor-save" type="submit" disabled={disabled}>{saving ? <ButtonLoader /> : 'Save member'} <span aria-hidden="true">↗</span></button>
                </DialogActions>
            </ModalForm>
        </Dialog>
    );
};

export default MemberEditorModal;
