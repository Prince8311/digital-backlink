import { useRef, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Loader/ButtonLoader';

const DeleteUserModal = ({ user, refreshUsers, onClose }) => {
    const api = getApiEndpoints();
    const [isButtonLoading, setIsButtonLoading] = useState(false);
    const deleteLock = useRef(false);
    const handleClose = () => {
        if (!deleteLock.current) onClose();
    };
    const handleDelete = async () => {
        if (deleteLock.current) return;
        if (!Number.isSafeInteger(Number(user?.id)) || Number(user?.id) < 1) {
            toast.error('Select a valid user to delete.');
            return;
        }
        deleteLock.current = true;
        setIsButtonLoading(true);
        try {
            const { data } = await axiosInstance.post(api.deleteUsers, { id: Number(user.id) });
            if (data.status === 200) {
                toast.success(data.message || 'User deleted.');
                refreshUsers?.();
                onClose();
            } else {
                toast.error(data.message || 'Unable to delete user.');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Unable to delete user.');
        } finally {
            deleteLock.current = false;
            setIsButtonLoading(false);
        }
    };

    return (
        <Dialog open onClose={handleClose} fullWidth maxWidth="sm" aria-labelledby="user-delete-title" aria-describedby="user-delete-message" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
            <ModalForm as="div">
                <DialogTitle id="user-delete-title">Delete user?</DialogTitle>
                <DialogContent id="user-delete-message" className="delete-message" sx={{ pt: '12px !important' }}>
                    Remove <strong>{user?.name}</strong> from the user directory?
                </DialogContent>
                <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                    <button className="editor-cancel" type="button" onClick={handleClose} disabled={isButtonLoading}>Cancel</button>
                    <button className="editor-save editor-delete" type="button" onClick={handleDelete} disabled={isButtonLoading} aria-label="Delete user" aria-busy={isButtonLoading}>
                        {isButtonLoading ? <ButtonLoader /> : 'Delete user'}
                        <span aria-hidden="true">&#8599;</span>
                    </button>
                </DialogActions>
            </ModalForm>
        </Dialog>
    );
}

export default DeleteUserModal;
