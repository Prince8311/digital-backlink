import { useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Loader/ButtonLoader';

const ServiceEditorModal = ({ open, mode, service, onClose, refreshServices }) => {
    const api = getApiEndpoints();
    const serviceId = service?.id;
    const initialName = service?.name ?? '';
    const initialDescription = service?.description ?? '';
    const [draft, setDraft] = useState({ name: initialName, description: initialDescription });
    const [error, setError] = useState('');
    const [isButtonLoading, setIsButtonLoading] = useState(false);
    const isEditing = mode === 'edit';
    const isUnchanged = isEditing && draft.name === initialName && draft.description === initialDescription;
    const isSaveDisabled = isButtonLoading || isUnchanged || !draft.name.trim() || !draft.description.trim();
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (isSaveDisabled) return;
        if (isEditing && (serviceId == null || serviceId === '')) {
            setError('Select a service to edit.');
            return;
        }
        setError('');
        setIsButtonLoading(true);
        try {
            const payload = isEditing ? { ...draft, id: serviceId } : { ...draft };
            const { data } = await axiosInstance.post(api.insertService, payload, {
                params: {
                    intent: isEditing ? 'update' : 'add',
                }
            });
            if (data.status === 200 || data.status === 201) {
                toast.success(data.message || (isEditing ? 'Service updated.' : 'Service added.'));
                refreshServices?.();
                onClose();
            } else {
                setError(data.message || 'Unable to save service.');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setIsButtonLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="service-editor-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
            <ModalForm onSubmit={handleSubmit}>
                <DialogTitle id="service-editor-title">{isEditing ? 'Edit service' : 'Add service'}</DialogTitle>
                <DialogContent sx={{ display: 'grid', gap: '19px', pt: '12px !important' }}>
                    <label htmlFor="service-name">Service name <span>*</span>
                        <input id="service-name" name="name" autoFocus required placeholder="Enter service name" value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} maxLength={100} />
                    </label>
                    <div>
                        <label htmlFor="service-description">Description <span>*</span>
                            <textarea id="service-description" name="description" required rows={5} placeholder="Tell us about this service..." value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} maxLength={2000} aria-describedby="service-description-help" />
                        </label>
                        <p className="field-help" id="service-description-help">Explain what this service offers and how it helps your clients.</p>
                    </div>
                    {error && <p role="alert" style={{ margin: 0, color: '#b63850' }}>{error}</p>}
                </DialogContent>
                <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                    <button className="editor-cancel" type="button" onClick={onClose}>Cancel</button>
                    <button className="editor-save" type="submit" disabled={isSaveDisabled}>
                        {isButtonLoading ? <ButtonLoader /> : 'Save service'}
                        <span aria-hidden="true">↗</span>
                    </button>
                </DialogActions>
            </ModalForm>
        </Dialog>
    );
}

export default ServiceEditorModal;
