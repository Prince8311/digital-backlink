import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from 'react-toastify';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import DeleteServiceModal from './DeleteServiceModal';

jest.mock('../../../Services/Api/ApiConfig', () => ({ getApiEndpoints: () => ({ deleteService: '/service/delete' }) }));
jest.mock('../../../Services/Middleware/AxiosInstance', () => ({ post: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { success: jest.fn(), error: jest.fn() } }));

beforeEach(() => jest.clearAllMocks());

test('posts only the service ID and refreshes after confirmed deletion', async () => {
    let resolveRequest;
    axiosInstance.post.mockReturnValue(new Promise(resolve => { resolveRequest = resolve; }));
    const refreshServices = jest.fn();
    const onClose = jest.fn();
    render(<DeleteServiceModal open service={{ id: 42, name: 'SEO' }} refreshServices={refreshServices} onClose={onClose} />);
    const button = screen.getByRole('button', { name: 'Delete service' });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(axiosInstance.post).toHaveBeenCalledTimes(1);
    expect(axiosInstance.post).toHaveBeenCalledWith('/service/delete', { id: 42 });
    expect(button).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
    expect(onClose).not.toHaveBeenCalled();
    expect(refreshServices).not.toHaveBeenCalled();
    resolveRequest({ data: { status: 200 } });
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    expect(refreshServices).toHaveBeenCalledTimes(1);
});

test.each(['api', 'network'])('keeps the dialog open after a %s failure', async failure => {
    if (failure === 'api') axiosInstance.post.mockResolvedValue({ data: { status: 400, message: 'Delete failed' } });
    else axiosInstance.post.mockRejectedValue(new Error('Delete failed'));
    const refreshServices = jest.fn();
    const onClose = jest.fn();
    render(<DeleteServiceModal open service={{ id: 42, name: 'SEO' }} refreshServices={refreshServices} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Delete service' }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith('Delete failed'));
    expect(onClose).not.toHaveBeenCalled();
    expect(refreshServices).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Delete service' })).toBeEnabled();
});
