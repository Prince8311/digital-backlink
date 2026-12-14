import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { ModalForm } from '../../../Styles/Admin/ModalStyle';
import MemberPhoto from '../MemberPhoto';

const ViewMemberModal = ({ member, onClose, onEdit }) => (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="member-view-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
        <ModalForm as="div">
            <DialogTitle id="member-view-title">Member profile</DialogTitle>
            <DialogContent sx={{
                pt: '4px !important', overflowWrap: 'anywhere', color: '#354c6b', fontSize: 13,
                '& .member-cover': { height: { xs: 90, sm: 126 }, background: 'linear-gradient(115deg, #d8f7fa, #dce6ff)', borderRadius: '14px', overflow: 'hidden' },
                '& .member-cover img': { width: '100%', height: '100%', objectFit: 'cover' },
                '& .member-identity': { display: 'flex', alignItems: 'flex-start', gap: 2, px: 1.5 },
                '& .member-identity img': { mt: '-32px', borderRadius: '50%', border: '4px solid white', background: 'white', objectFit: 'cover' },
                '& h3': { m: '9px 0 2px', color: '#19314f', fontSize: 18, fontWeight: 600 },
                '& dl': { display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '3fr 2fr' }, gap: 2, mt: 2.5, mb: 0, pt: 2, borderTop: '1px solid #e1eaf4' },
                '& dl > div': { minWidth: 0 },
                '& dt': { fontWeight: 600, color: '#19314f', fontSize: 12 },
                '& dd': { m: '4px 0 0', lineHeight: 1.65 },
                '& a': { color: '#086e9c', textUnderlineOffset: '3px' },
            }}>
                <div className="member-cover">
                    {member.coverImage && <img src={member.coverImage} alt="" onError={event => { event.currentTarget.hidden = true; }} />}
                </div>
                <div className="member-identity">
                    <MemberPhoto member={member} width="88" height="88" />
                    <div>
                        <h3>{member.name}</h3>
                        {member.role}
                    </div>
                </div>
                <dl>
                    <div><dt>Specialty</dt><dd>{member.specialty}</dd></div>
                    <div><dt>Member ID</dt><dd>{member.id}</dd></div>
                    <div>
                        <dt>Email</dt>
                        <dd>{member.email ? <a href={'mailto:' + member.email}>{member.email}</a> : 'Not provided'}</dd>
                    </div>
                    <div>
                        <dt>Contact number</dt>
                        <dd>{member.contactNo ? <a href={'tel:' + member.contactNo}>{member.contactNo}</a> : 'Not provided'}</dd>
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <dt>LinkedIn</dt>
                        <dd>{/^https:\/\/([a-z0-9-]+\.)*linkedin\.com\/in\//i.test(member.linkedin)
                            ? <a href={member.linkedin} target="_blank" rel="noopener noreferrer">{member.linkedin}</a>
                            : member.linkedin || 'Not provided'}</dd>
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <dt>Description</dt>
                        <dd style={{ whiteSpace: 'pre-wrap' }}>{member.description}</dd>
                    </div>
                </dl>
            </DialogContent>
            <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                <button className="editor-cancel" type="button" onClick={onClose}>Close</button>
                <button className="editor-save" type="button" onClick={() => onEdit(member)}>Edit member <span aria-hidden="true">↗</span></button>
            </DialogActions>
        </ModalForm>
    </Dialog>
);

export default ViewMemberModal;
