import { useRef, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Loader/ButtonLoader';

const DeleteMemberModal = ({ member, refreshMembers, onClose }) => {
    const api = getApiEndpoints();
    const [isButtonLoading, setIsButtonLoading] = useState(false);
    const deleteLock = useRef(false);
    const handleClose = () => {
        if (!deleteLock.current) onClose();
    };
    const handleDelete = async () => {
        if (deleteLock.current) return;
        if (member?.id == null || member.id === '') {
            toast.error('Select a member to delete.');
            return;
        }
        deleteLock.current = true;
        setIsButtonLoading(true);
        try {
            const { data } = await axiosInstance.post(api.deleteMember, { id: member.id });
            if (data.status === 200) {
                toast.success(data.message || 'Member deleted.');
                refreshMembers?.();
                onClose();
            } else {
                toast.error(data.message || 'Unable to delete member.');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Unable to delete member.');
        } finally {
            deleteLock.current = false;
            setIsButtonLoading(false);
        }
    };

    return (
        <Dialog open onClose={handleClose} fullWidth maxWidth="sm" aria-labelledby="member-delete-title" aria-describedby="member-delete-message" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
            <ModalForm as="div">
                <DialogTitle id="member-delete-title">Delete member?</DialogTitle>
                <DialogContent id="member-delete-message" className="delete-message" sx={{ pt: '12px !important' }}>
                    Remove <strong>{member?.name}</strong> from the company directory?
                </DialogContent>
                <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                    <button className="editor-cancel" type="button" onClick={handleClose} disabled={isButtonLoading}>Cancel</button>
                    <button className="editor-save editor-delete" type="button" onClick={handleDelete} disabled={isButtonLoading} aria-label="Delete member" aria-busy={isButtonLoading}>
                        {isButtonLoading ? <ButtonLoader /> : 'Delete member'}
                        <span aria-hidden="true">↗</span>
                    </button>
                </DialogActions>
            </ModalForm>
        </Dialog>
    );
}

export default DeleteMemberModal;
