import { useRef, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import UserStatusDropdown from './UserStatusDropdown';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Loader/ButtonLoader';

const blankUser = { name: '', email: '', contact: '', status: 'Active' };

const UserEditorModal = ({ user, onClose, refreshUsers }) => {
    const api = getApiEndpoints();
    const [draft, setDraft] = useState({ ...blankUser, ...user });
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    const saveLock = useRef(false);
    const handleClose = () => { if (!saveLock.current) onClose(); };
    const details = { ...draft, name: draft.name.trim(), email: draft.email.trim(), contact: draft.contact.trim() };
    const unchanged = user && Object.keys(blankUser).every(key => details[key] === user[key]);
    const disabled = saving || unchanged || !details.name || !details.email || !details.contact;
    const updateField = ({ target }) => {
        setDraft(current => ({ ...current, [target.name]: target.value }));
        setError('');
    };
    const submit = async event => {
        event.preventDefault();
        if (disabled || saveLock.current) return;
        if (user && (!Number.isSafeInteger(Number(user.id)) || Number(user.id) < 1)) {
            setError('Select a valid user to edit.');
            return;
        }
        const payload = {
            name: details.name,
            email: details.email,
            phone: details.contact,
            status: details.status === 'Active' ? 1 : 0,
        };
        if (user) payload.id = Number(user.id);
        setError('');
        saveLock.current = true;
        setSaving(true);
        try {
            const { data } = await axiosInstance.post(api.insertUsers, payload, {
                params: { intent: user ? 'update' : 'add' },
            });
            if (data.status !== 200 && data.status !== 201) {
                setError(data.message || 'Unable to save user.');
                return;
            }
            toast.success(data.message || (user ? 'User updated.' : 'User added.'));
            refreshUsers?.();
            onClose();
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            saveLock.current = false;
            setSaving(false);
        }
    };

    return (
        <Dialog open onClose={handleClose} fullWidth maxWidth="sm" aria-labelledby="user-editor-title" slotProps={{ paper: { sx: { borderRadius: 4, overflow: 'visible' } } }}>
            <ModalForm onSubmit={submit} aria-busy={saving} aria-label="User details">
                <DialogTitle id="user-editor-title">{user ? 'Edit user' : 'Add new user'}</DialogTitle>
                <DialogContent component="fieldset" disabled={saving} sx={{
                    border: 0, margin: 0, minWidth: 0, overflow: 'visible',
                    display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                    gap: '14px 16px', pt: '6px !important',
                }}>
                    {error && <p role="alert" style={{ gridColumn: '1 / -1', margin: 0, color: '#b63850' }}>{error}</p>}
                    <label>Name <span>*</span>
                        <input disabled={saving} name="name" autoFocus required maxLength={100} autoComplete="name" placeholder="Enter user name" value={draft.name} onChange={updateField} />
                    </label>
                    <label>Email <span>*</span>
                        <input disabled={saving} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Enter email address" value={draft.email} onChange={updateField} />
                    </label>
                    <label>Contact number <span>*</span>
                        <input disabled={saving} name="contact" type="tel" required maxLength={25} pattern="[+0-9\(\) .\-]{7,25}" autoComplete="tel" placeholder="Enter contact number" value={draft.contact} onChange={updateField} />
                    </label>
                    <UserStatusDropdown disabled={saving} value={draft.status} onChange={value => updateField({ target: { name: 'status', value } })} />
                </DialogContent>
                <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                    <button className="editor-cancel" type="button" disabled={saving} onClick={handleClose}>Cancel</button>
                    <button className="editor-save" type="submit" disabled={disabled} aria-label="Save user">{saving ? <ButtonLoader /> : 'Save user'} <span aria-hidden="true">↗</span></button>
                </DialogActions>
            </ModalForm>
        </Dialog>
    );
};

export default UserEditorModal;
