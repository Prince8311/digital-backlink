import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from 'react-toastify';
import axiosInstance from '../Services/Middleware/AxiosInstance';
import FeedbackButton from './FeedbackButton';

jest.mock('../Services/Api/ApiConfig', () => ({ getApiEndpoints: () => ({ addFeedback: '/feedback/create' }) }));
jest.mock('../Services/Middleware/AxiosInstance', () => ({ post: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { success: jest.fn() } }));

beforeEach(() => {
    jest.clearAllMocks();
    HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
    HTMLDialogElement.prototype.close = jest.fn(function () { this.removeAttribute('open'); });
});

function fillFeedback() {
    render(<FeedbackButton />);
    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));
    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: ' Alex ' } });
    fireEvent.change(screen.getByPlaceholderText('you@company.com'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('What worked well? What could we improve?'), { target: { value: ' Very helpful. ' } });
    fireEvent.click(screen.getByRole('radio', { name: '4 out of 5, Great' }));
    return screen.getByRole('form', { name: 'Customer feedback' });
}

test('sends trimmed JSON once and resets after saved feedback even when notification email fails', async () => {
    let resolve;
    axiosInstance.post.mockReturnValue(new Promise(done => { resolve = done; }));
    const form = fillFeedback();
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(axiosInstance.post).toHaveBeenCalledTimes(1);
    expect(axiosInstance.post).toHaveBeenCalledWith('/feedback/create', { name: 'Alex', email: 'alex@example.com', message: 'Very helpful.', rating: 4 });
    expect(screen.getByRole('button', { name: 'Send feedback' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Close feedback' })).toBeDisabled();
    const cancel = new Event('cancel', { cancelable: true });
    fireEvent(screen.getByRole('dialog'), cancel);
    expect(cancel.defaultPrevented).toBe(true);
    resolve({ data: { status: 200, feedback_saved: true, confirmation_sent: false, message: 'Saved; email unavailable.' } });
    await waitFor(() => expect(toast.success).toHaveBeenCalledWith('Saved; email unavailable.'));
    expect(HTMLDialogElement.prototype.close).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Feedback' }));
    expect(screen.getByPlaceholderText('Your name')).toHaveValue('');
    expect(screen.getByRole('radio', { name: '4 out of 5, Great' })).not.toBeChecked();
});

test.each(['api', 'network'])('preserves feedback and enables retry after %s failure', async failure => {
    if (failure === 'api') axiosInstance.post.mockResolvedValue({ data: { status: 400, message: 'Unable to save.' } });
    else axiosInstance.post.mockRejectedValue({ response: { data: { message: 'Unable to save.' } } });
    fireEvent.submit(fillFeedback());
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to save.');
    expect(screen.getByPlaceholderText('Your name')).toHaveValue(' Alex ');
    expect(screen.getByRole('radio', { name: '4 out of 5, Great' })).toBeChecked();
    expect(screen.getByRole('button', { name: 'Send feedback' })).toBeEnabled();
    expect(HTMLDialogElement.prototype.close).not.toHaveBeenCalled();
});
