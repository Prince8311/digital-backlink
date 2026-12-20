import { useRef, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Loader/ButtonLoader';

const DeleteServiceModal = ({ open, service, refreshServices, onClose }) => {
    const api = getApiEndpoints();
    const [isButtonLoading, setIsButtonLoading] = useState(false);
    const deleteLock = useRef(false);
    const handleClose = () => {
        if (!deleteLock.current) onClose();
    };
    const handleDelete = async () => {
        if (deleteLock.current) return;
        if (service?.id == null || service.id === '') {
            toast.error('Select a service to delete.');
            return;
        }
        deleteLock.current = true;
        setIsButtonLoading(true);
        try {
            const { data } = await axiosInstance.post(api.deleteService, { id: service.id });
            if (data.status === 200) {
                toast.success(data.message || 'Service deleted.');
                refreshServices?.();
                onClose();
            } else {
                toast.error(data.message || 'Unable to delete service.');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Unable to delete service.');
        } finally {
            deleteLock.current = false;
            setIsButtonLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" aria-labelledby="service-delete-title" aria-describedby="service-delete-message" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
            <ModalForm as="div">
                <DialogTitle id="service-delete-title">Delete service?</DialogTitle>
                <DialogContent id="service-delete-message" className="delete-message" sx={{ pt: '12px !important' }}>
                    Remove <strong>{service?.name}</strong> from this collection?
                </DialogContent>
                <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                    <button className="editor-cancel" type="button" onClick={handleClose} disabled={isButtonLoading}>Cancel</button>
                    <button className="editor-save editor-delete" type="button" onClick={handleDelete} disabled={isButtonLoading} aria-label="Delete service" aria-busy={isButtonLoading}>
                        {isButtonLoading ? <ButtonLoader /> : 'Delete service'}
                        <span aria-hidden="true">↗</span>
                    </button>
                </DialogActions>
            </ModalForm>
        </Dialog>
    );
}

export default DeleteServiceModal;
