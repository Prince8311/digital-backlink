import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';

const DeleteMemberModal = ({ member, onConfirm, onClose }) => (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="member-delete-title" aria-describedby="member-delete-message" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
        <ModalForm as="div">
            <DialogTitle id="member-delete-title">Delete member?</DialogTitle>
            <DialogContent id="member-delete-message" className="delete-message" sx={{ pt: '12px !important' }}>
                Remove <strong>{member?.name}</strong> from this preview directory?
            </DialogContent>
            <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                <button className="editor-cancel" type="button" onClick={onClose}>Cancel</button>
                <button className="editor-save" type="button" onClick={onConfirm}>
                    Delete member
                    <span aria-hidden="true">↗</span>
                </button>
            </DialogActions>
        </ModalForm>
    </Dialog>
);

export default DeleteMemberModal;
