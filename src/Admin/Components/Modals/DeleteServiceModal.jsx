import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';

const DeleteServiceModal = ({ open, service, onConfirm, onClose }) => (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="service-delete-title" aria-describedby="service-delete-message" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
        <ModalForm as="div">
            <DialogTitle id="service-delete-title">Delete service?</DialogTitle>
            <DialogContent id="service-delete-message" className="delete-message" sx={{ pt: '12px !important' }}>
                Remove <strong>{service?.name}</strong> from this collection?
            </DialogContent>
            <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                <button className="editor-cancel" type="button" onClick={onClose}>Cancel</button>
                <button className="editor-save" type="button" onClick={onConfirm}>
                    Delete service
                    <span aria-hidden="true">↗</span>
                </button>
            </DialogActions>
        </ModalForm>
    </Dialog>
);

export default DeleteServiceModal;
