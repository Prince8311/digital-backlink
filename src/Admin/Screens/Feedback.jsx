import { FeedbackDetails, FeedbackPageWrapper } from "../../Styles/Admin/FeedbackStyle";
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import ButtonLoader from '../Components/Loader/ButtonLoader';
import { Dialog, DialogActions, DialogContent, DialogTitle, Rating, Switch } from '@mui/material';
import { ModalForm } from '../../Styles/Admin/ModalStyle';
import { getApiEndpoints } from '../../Services/Api/ApiConfig';
import axiosInstance from '../../Services/Middleware/AxiosInstance';

const api = getApiEndpoints();
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function formatSubmittedAt(value) {
    const parts = /^(\d{4})-(0[1-9]|1[0-2])-(\d{2})[ T]([01]\d|2[0-3]):([0-5]\d):\d{2}$/.exec(value);
    if (!parts) return 'Time unavailable';
    const [, year, month, day, hour, minute] = parts;
    const clockHour = String(Number(hour) % 12 || 12).padStart(2, '0');
    return `${day} ${months[Number(month) - 1]}, ${year} - ${clockHour}:${minute} ${Number(hour) < 12 ? 'AM' : 'PM'}`;
}
const paths = {
    feedback: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l2-5a8.5 8.5 0 1 1 16-3.5ZM8 9h8M8 13h5',
    search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    view: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
const FeedbackRating = ({ value }) => <span className="feedback-rating"><Rating value={value} readOnly size="small" /></span>;

const FeedbackPage = () => {
    const [feedback, setFeedback] = useState([]);
    const [{ totalCount, averageRating, positiveCount }, setSummary] = useState({ totalCount: 0, averageRating: 0, positiveCount: 0 });
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [revision, setRevision] = useState(0);
    const refreshFeedback = () => setRevision(current => current + 1);

    useEffect(() => {
        const controller = new AbortController();
        const load = async () => {
            setLoading(true);
            setLoadError('');
            try {
                const rows = [];
                let summary;
                for (let page = 1; !controller.signal.aborted;) {
                    const { data } = await axiosInstance.get(api.feedbacks, {
                        params: { page }, signal: controller.signal,
                    });
                    if (data.status !== 200 || !Array.isArray(data.feedbacks)) {
                        throw new Error(data.message || 'Unable to load feedback.');
                    }
                    rows.push(...data.feedbacks);
                    summary = { totalCount: data.totalCount, averageRating: data.averageRating, positiveCount: data.positiveCount };
                    if (!data.feedbacks.length || rows.length >= data.totalCount) break;
                    const currentPage = Number(data.currentPage);
                    if (!Number.isSafeInteger(currentPage) || currentPage !== page) {
                        throw new Error('Unable to load the next page of feedback.');
                    }
                    page = currentPage + 1;
                }
                if (!controller.signal.aborted) {
                    setFeedback(rows.map(item => ({ ...item, rating: Number(item.rating), display: Number(item.display) === 1 })));
                    setSummary(summary);
                }
            } catch (error) {
                if (!controller.signal.aborted) setLoadError(error.response?.data?.message || error.message || 'Unable to load feedback.');
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };
        load();
        return () => controller.abort();
    }, [revision]);
    const [query, setQuery] = useState('');
    const [dialog, setDialog] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const deleteLock = useRef(false);
    const [updatingIds, setUpdatingIds] = useState(new Set());
    const updateLocks = useRef(new Set());
    const updateFeedbackStatus = async (id, status) => {
        if (updateLocks.current.has(id)) return;
        updateLocks.current.add(id);
        setUpdatingIds(new Set(updateLocks.current));
        try {
            const { data } = await axiosInstance.post(api.updateFeedbackStatus, { id, status });
            if (data.status !== 200) {
                throw new Error(data.message || 'Unable to update feedback status.');
            }
            setFeedback(current => current.map(item => item.id === id ? { ...item, display: status } : item));
            toast.success(data.message || 'Feedback status updated.');
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Unable to update feedback status.');
        } finally {
            updateLocks.current.delete(id);
            setUpdatingIds(new Set(updateLocks.current));
        }
    };
    const visible = feedback.filter(item => `${item.name} ${item.email} ${item.message}`.toLowerCase().includes(query.trim().toLowerCase()));
    const closeDialog = () => { if (!deleteLock.current) setDialog(null); };
    const deleteFeedback = async () => {
        if (deleteLock.current || dialog?.type !== 'delete') return;
        const { id } = dialog.item;
        if (!/^[1-9]\d*$/.test(String(id))) {
            toast.error('Select valid feedback to delete.');
            return;
        }
        deleteLock.current = true;
        setDeleting(true);
        try {
            const { data } = await axiosInstance.post(api.deleteFeedback, { id });
            if (data.status !== 200) {
                toast.error(data.message || 'Unable to delete feedback.');
                return;
            }
            toast.success(data.message || 'Feedback deleted.');
            setDialog(null);
            refreshFeedback();
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Unable to delete feedback.');
        } finally {
            deleteLock.current = false;
            setDeleting(false);
        }
    };
    return (
        <FeedbackPageWrapper>
            <header className="users-heading">
                <div><div className="users-eyebrow"><Icon name="feedback" /> CUSTOMER EXPERIENCE</div><h1>Customer feedback<span>.</span></h1><p>Review customer experiences, explore ratings, and manage feedback in one place.</p></div>
            </header>
            <div className="users-overview" aria-label="Feedback summary">
                <div className="users-overview-icon"><Icon name="feedback" /></div>
                <div><strong>{String(totalCount).padStart(2, '0')}</strong><span>Total reviews</span></div><i />
                <div><strong>{averageRating}<small> / 5</small></strong><span>Average rating</span></div><i />
                <div><strong>{String(positiveCount).padStart(2, '0')}</strong><span>Positive reviews (4–5 stars)</span></div>
                <span className="users-preview-label">Customer insights</span>
            </div>
            <section className="users-table-card" aria-labelledby="feedback-directory-title">
                <div className="users-toolbar">
                    <div className="users-directory-title"><h2 id="feedback-directory-title">Feedback overview</h2><span>{totalCount} reviews</span></div>
                    <label className="users-search"><Icon name="search" /><input aria-label="Search feedback" placeholder="Search name, email or feedback..." value={query} onChange={event => setQuery(event.target.value)} /></label>
                </div>
                <div className="users-table-scroll" tabIndex={0} role="region" aria-label="Customer feedback table">
                    <table className="feedback-table">
                        <colgroup><col className="feedback-name-col" /><col className="feedback-rating-col" /><col className="feedback-message-col" /><col className="feedback-display-col" /><col className="feedback-actions-col" /></colgroup>
                        <thead><tr><th scope="col">Customer name</th><th scope="col">Rating</th><th scope="col">Feedback message</th><th scope="col">Display</th><th scope="col" className="users-action-heading">Actions</th></tr></thead>
                        <tbody>{!loading && !loadError && visible.map(item => (
                            <tr key={item.id}>
                                <td><div className="users-name-cell"><span className={`users-avatar tone-${item.id % 4}`} aria-hidden="true">{item.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('')}</span><span className="users-name" title={item.name}>{item.name}</span></div></td>
                                <td><FeedbackRating value={item.rating} /></td>
                                <td><p className="feedback-message">{item.message}</p></td>
                                <td><Switch className="feedback-display-toggle" size="small" checked={item.display}
                                    disabled={updatingIds.has(item.id)}
                                    slotProps={{ input: { 'aria-label': `Display feedback from ${item.name}` } }}
                                    onChange={event => updateFeedbackStatus(item.id, event.target.checked)} /></td>
                                <td><div className="users-actions">
                                    <button type="button" title="View feedback" aria-label={`View feedback from ${item.name}`} onClick={() => setDialog({ type: 'view', item })}><Icon name="view" /></button>
                                    <button type="button" className="users-delete" title="Delete feedback" aria-label={`Delete feedback from ${item.name}`} onClick={() => setDialog({ type: 'delete', item })}><Icon name="delete" /></button>
                                </div></td>
                            </tr>
                        ))}</tbody>
                    </table>
                    {loading && <p role="status">Loading feedback...</p>}
                    {loadError && <p role="alert">{loadError} <button type="button" onClick={refreshFeedback}>Retry</button></p>}
                    {!loading && !loadError && !visible.length && <div className="users-empty"><Icon name="feedback" /><h3>{feedback.length ? 'No matching feedback' : 'No feedback yet'}</h3><p>{feedback.length ? 'Try a different name, email address, or keyword.' : 'Customer reviews will appear here when available.'}</p></div>}
                </div>
                <footer className="users-table-footer"><span>Showing <strong>{visible.length}</strong> of <strong>{totalCount}</strong> reviews</span><span><Icon name="feedback" />Every experience matters</span></footer>
            </section>
            <div className="users-bottom-note"><p>Use the display toggle to show or hide customer feedback.</p></div>
            {dialog && <Dialog open onClose={closeDialog} fullWidth maxWidth="sm" aria-labelledby="feedback-dialog-title" slotProps={{ paper: { sx: { borderRadius: 4 } } }}>
                <ModalForm as="div">
                    <DialogTitle id="feedback-dialog-title">{dialog.type === 'view' ? 'Feedback details' : 'Delete feedback?'}</DialogTitle>
                    <DialogContent className="delete-message" sx={{ pt: '12px !important' }}>
                        {dialog.type === 'view' ? <FeedbackDetails>
                            <header>
                                <span className="initials" aria-hidden="true">{dialog.item.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()}</span>
                                <div><h3>{dialog.item.name}</h3><span>{dialog.item.email}</span></div>
                            </header>
                            <dl>
                                <div><dt>Rating</dt><dd><FeedbackRating value={dialog.item.rating} /></dd></div>
                                <div><dt>Submitted on</dt><dd>{formatSubmittedAt(dialog.item.created_at)}</dd></div>
                            </dl>
                            <h4>Feedback message</h4>
                            <blockquote>{dialog.item.message}</blockquote>
                        </FeedbackDetails> : <p>Permanently delete the feedback from <strong>{dialog.item.name}</strong>? This cannot be undone.</p>}
                    </DialogContent>
                    <DialogActions className="editor-actions" sx={{ px: 3, pb: 3 }}>
                        <button type="button" className="editor-cancel" onClick={closeDialog} disabled={deleting}>{dialog.type === 'view' ? 'Close' : 'Cancel'}</button>
                        {dialog.type === 'delete' && <button type="button" className="editor-save editor-delete" onClick={deleteFeedback} disabled={deleting} aria-busy={deleting} aria-label="Delete feedback">
                            {deleting ? <ButtonLoader /> : 'Delete feedback'} <span aria-hidden="true">&#8599;</span>
                        </button>}
                    </DialogActions>
                </ModalForm>
            </Dialog>}
        </FeedbackPageWrapper>
    );
}

export default FeedbackPage;
