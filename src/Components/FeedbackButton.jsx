import { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../Services/Api/ApiConfig';
import axiosInstance from '../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Admin/Components/Loader/ButtonLoader';

const ratings = ['Poor', 'Fair', 'Good', 'Great', 'Excellent'];

export default function FeedbackButton() {
    const api = getApiEndpoints();
    const dialog = useRef(null);
    const saveLock = useRef(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [rating, setRating] = useState(0);
    const [preview, setPreview] = useState(0);
    const [celebrating, setCelebrating] = useState(false);
    const active = preview || rating;

    async function submitFeedback(event) {
        event.preventDefault();
        if (saveLock.current) return;
        const form = event.currentTarget;
        const fields = new FormData(form);
        const payload = {
            name: String(fields.get('name') || '').trim(),
            email: String(fields.get('email') || '').trim(),
            message: String(fields.get('message') || '').trim(),
            rating,
        };
        if (!payload.name || !payload.email || !payload.message || !Number.isInteger(rating) || rating < 1 || rating > 5) {
            setError('Please enter your name, email, feedback, and a rating from 1 to 5.');
            return;
        }
        setError('');
        saveLock.current = true;
        setSaving(true);
        try {
            const { data } = await axiosInstance.post(api.addFeedback, payload);
            if (data.status !== 200 || data.feedback_saved !== true) {
                setError(data.message || 'Unable to send feedback. Please try again.');
                return;
            }
            toast.success(data.message || 'Thank you! Your feedback has been saved.');
            form.reset();
            setRating(0);
            setPreview(0);
            setCelebrating(false);
            dialog.current.close();
        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Unable to send feedback. Please try again.');
        } finally {
            saveLock.current = false;
            setSaving(false);
        }
    }

    return (
        <>
            <button className="feedback-launch" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H9l-6 3V6a3 3 0 0 1 2-3Z M8 12q4 5 8 0 M9 8v1 M15 8v1" />
                </svg>
                Feedback
            </button>
            <dialog ref={dialog} className="feedback-dialog" aria-labelledby="feedback-title" onCancel={event => { if (saveLock.current) event.preventDefault(); }} onClose={() => { setPreview(0); setCelebrating(false); }}>
                <button className="feedback-close" type="button" aria-label="Close feedback" disabled={saving} onClick={() => { if (!saveLock.current) dialog.current.close(); }}>&times;</button>
                <h2 id="feedback-title">Share your feedback</h2>
                <form onSubmit={submitFeedback} aria-label="Customer feedback" aria-busy={saving}>
                    {error && <p role="alert" style={{ color: '#b63850' }}>{error}</p>}
                    <fieldset disabled={saving}>
                        <legend>How was your experience?</legend>
                        <div className="feedback-stars" data-celebrating={celebrating} onMouseLeave={() => setPreview(0)}>
                            {ratings.map((label, index) => (
                                <label key={label} data-lit={index < active} onMouseEnter={() => setPreview(index + 1)}
                                    style={{ '--pop-delay': `${index * 60}ms` }}>
                                    <input type="radio" name="rating" required value={index + 1}
                                        aria-label={`${index + 1} out of 5, ${label}`}
                                        checked={rating === index + 1}
                                        onChange={() => {
                                            setRating(index + 1);
                                            setPreview(0);
                                            setCelebrating(index === 4 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
                                        }} />
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="m12 2 3 6.3 7 1-5 5 .95 7L12 18l-6 3.3 1-7-5-5 7-1Z" />
                                    </svg>
                                    {celebrating && <span className="rating-sparkles" aria-hidden="true"
                                        onAnimationEnd={index === 4 ? () => setCelebrating(false) : undefined} />}
                                </label>
                            ))}
                        </div>
                        <strong>{active ? ratings[active - 1] + '  ' + active + '/5' : 'Choose a star'}</strong>
                    </fieldset>
                    <div className="contact-fields">
                        <label>Name <span>*</span><input disabled={saving} name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
                        <label>Email Address <span>*</span><input disabled={saving} name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
                        <label className="contact-message">Your Feedback <span>*</span><textarea disabled={saving} name="message" rows={4} placeholder="What worked well? What could we improve?" required maxLength={1000} /></label>
                    </div>
                    <button className="contact-submit" type="submit" disabled={saving} aria-label="Send feedback">{saving ? <ButtonLoader /> : 'Send Feedback'} <span aria-hidden="true">&#8599;</span></button>
                </form>
            </dialog>
        </>
    );
}
