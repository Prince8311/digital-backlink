import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import axiosInstance from '../../Services/Middleware/AxiosInstance';
import FeedbackPage from './Feedback';

// jsdom cannot evaluate the page's :focus-within selector during dialog scroll locking.
jest.mock('../../Styles/Admin/FeedbackStyle', () => ({
    ...jest.requireActual('../../Styles/Admin/FeedbackStyle'),
    FeedbackPageWrapper: 'div',
}));
jest.mock('../../Services/Api/ApiConfig', () => ({ getApiEndpoints: () => ({ feedbacks: '/feedback/list', deleteFeedback: '/feedback/delete' }) }));
jest.mock('../../Services/Middleware/AxiosInstance', () => ({ get: jest.fn(), post: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { success: jest.fn(), error: jest.fn() } }));
beforeEach(() => jest.clearAllMocks());

test('retains feedback on failure and refreshes only after a confirmed deletion', async () => {
    const review = { id: '2', name: 'Alex', rating: '4', display: '0', message: 'Helpful' };
    axiosInstance.get.mockResolvedValueOnce({ data: { status: 200, totalCount: 1, averageRating: 4, positiveCount: 1, feedbacks: [review] } })
        .mockResolvedValueOnce({ data: { status: 200, totalCount: 0, averageRating: 0, positiveCount: 0, feedbacks: [] } });
    axiosInstance.post.mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce({ data: { status: 200 } });
    render(<FeedbackPage />);
    fireEvent.click(await screen.findByLabelText('Delete feedback from Alex'));
    expect(axiosInstance.post).not.toHaveBeenCalled();
    const confirm = screen.getByLabelText('Delete feedback');
    fireEvent.click(confirm);
    fireEvent.click(confirm);
    expect(confirm).toBeDisabled();
    expect(axiosInstance.post).toHaveBeenCalledTimes(1);
    expect(axiosInstance.post).toHaveBeenCalledWith('/feedback/delete', { id: '2' });
    await waitFor(() => expect(confirm).toBeEnabled());
    expect(axiosInstance.get).toHaveBeenCalledTimes(1);
    fireEvent.click(confirm);
    expect(await screen.findByText('No feedback yet')).toBeInTheDocument();
    expect(screen.getByText('0 reviews')).toBeInTheDocument();
});

test('shows the submitted date and time in feedback details', async () => {
    const review = { id: '2', name: 'Alex Lee', email: 'alex@example.com', message: 'Helpful service', rating: '4', display: '0', created_at: '2026-12-21 03:00:43' };
    axiosInstance.get.mockResolvedValueOnce({ data: { status: 200, totalCount: 1, averageRating: 4, positiveCount: 1, currentPage: 1, feedbacks: [review] } });
    render(<FeedbackPage />);
    fireEvent.click(await screen.findByLabelText('View feedback from Alex Lee'));
    expect(await screen.findByText('21 Dec, 2026 - 03:00 AM')).toBeInTheDocument();
    expect(screen.getByText(review.email)).toBeInTheDocument();
});

test('loads admin pages, uses API summaries, and maps display values and ratings', async () => {
    const summary = { status: 200, totalCount: 2, averageRating: 4.5, positiveCount: 2 };
    axiosInstance.get.mockResolvedValueOnce({ data: { ...summary, currentPage: 1, feedbacks: [{ id: '1', name: 'Alex', email: 'alex@example.com', message: 'Helpful service', rating: '4', display: '0' }] } })
        .mockResolvedValueOnce({ data: { ...summary, currentPage: 2, feedbacks: [{ id: '2', name: 'Sam', email: 'sam@example.com', message: 'Excellent service', rating: '5', display: '1' }] } });
    render(<FeedbackPage />);
    expect(await screen.findByText('Sam')).toBeInTheDocument();
    expect(axiosInstance.get).toHaveBeenNthCalledWith(1, '/feedback/list', expect.objectContaining({ params: { page: 1 } }));
    expect(axiosInstance.get).toHaveBeenNthCalledWith(2, '/feedback/list', expect.objectContaining({ params: { page: 2 } }));
    expect(screen.getByLabelText('Display feedback from Alex')).not.toBeChecked();
    expect(screen.getByLabelText('Display feedback from Sam')).toBeChecked();
    expect(screen.getByLabelText('4 Stars')).toBeInTheDocument();
    expect(within(screen.getByLabelText('Feedback summary')).getByText('4.5')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Search feedback'), { target: { value: 'sam@example.com' } });
    expect(screen.queryByText('Alex')).not.toBeInTheDocument();
    expect(screen.getByText('Sam')).toBeInTheDocument();
});

test('shows request errors and retries to an empty state', async () => {
    axiosInstance.get.mockRejectedValueOnce(new Error('Cannot load feedback'))
        .mockResolvedValueOnce({ data: { status: 200, totalCount: 0, averageRating: 0, positiveCount: 0, currentPage: 1, feedbacks: [] } });
    render(<FeedbackPage />);
    expect(await screen.findByText('Cannot load feedback')).toHaveTextContent('Cannot load feedback');
    expect(screen.queryByText('No feedback yet')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('Retry'));
    expect(await screen.findByText('No feedback yet')).toBeInTheDocument();
    await waitFor(() => expect(axiosInstance.get).toHaveBeenCalledTimes(2));
});
