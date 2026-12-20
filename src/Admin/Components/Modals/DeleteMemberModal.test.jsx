import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from 'react-toastify';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import DeleteMemberModal from './DeleteMemberModal';

jest.mock('../../../Services/Api/ApiConfig', () => ({ getApiEndpoints: () => ({ deleteMember: '/member/delete' }) }));
jest.mock('../../../Services/Middleware/AxiosInstance', () => ({ post: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { success: jest.fn(), error: jest.fn() } }));

beforeEach(() => jest.clearAllMocks());

test('posts only the member ID and refreshes after confirmed deletion', async () => {
    let resolveRequest;
    axiosInstance.post.mockReturnValue(new Promise(resolve => { resolveRequest = resolve; }));
    const refreshMembers = jest.fn();
    const onClose = jest.fn();
    render(<DeleteMemberModal member={{ id: 42, name: 'SEO' }} refreshMembers={refreshMembers} onClose={onClose} />);
    const button = screen.getByRole('button', { name: 'Delete member' });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(axiosInstance.post).toHaveBeenCalledTimes(1);
    expect(axiosInstance.post).toHaveBeenCalledWith('/member/delete', { id: 42 });
    expect(button).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
    expect(onClose).not.toHaveBeenCalled();
    expect(refreshMembers).not.toHaveBeenCalled();
    resolveRequest({ data: { status: 200 } });
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    expect(refreshMembers).toHaveBeenCalledTimes(1);
});

test.each(['api', 'network'])('keeps the dialog open after a %s failure', async failure => {
    if (failure === 'api') axiosInstance.post.mockResolvedValue({ data: { status: 400, message: 'Delete failed' } });
    else axiosInstance.post.mockRejectedValue(new Error('Delete failed'));
    const refreshMembers = jest.fn();
    const onClose = jest.fn();
    render(<DeleteMemberModal member={{ id: 42, name: 'SEO' }} refreshMembers={refreshMembers} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Delete member' }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith('Delete failed'));
    expect(onClose).not.toHaveBeenCalled();
    expect(refreshMembers).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Delete member' })).toBeEnabled();
});
