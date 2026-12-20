import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from 'react-toastify';
import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import UserEditorModal from './UserEditorModal';

jest.mock('../../../Services/Api/ApiConfig', () => ({ getApiEndpoints: () => ({ insertUsers: '/user/insert' }) }));
jest.mock('../../../Services/Middleware/AxiosInstance', () => ({ post: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { success: jest.fn() } }));

beforeEach(() => jest.clearAllMocks());

const fill = () => {
    fireEvent.change(screen.getByPlaceholderText('Enter user name'), { target: { value: ' Test User ' } });
    fireEvent.change(screen.getByPlaceholderText('Enter email address'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Enter contact number'), { target: { value: ' 9876543210 ' } });
};

test('adds using JSON and blocks duplicate submission and closing while saving', async () => {
    let resolveRequest;
    axiosInstance.post.mockReturnValue(new Promise(resolve => { resolveRequest = resolve; }));
    const onClose = jest.fn();
    const refreshUsers = jest.fn();
    render(<UserEditorModal onClose={onClose} refreshUsers={refreshUsers} />);
    fill();
    const form = screen.getByRole('form', { name: 'User details' });
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(axiosInstance.post).toHaveBeenCalledTimes(1);
    expect(axiosInstance.post).toHaveBeenCalledWith('/user/insert', {
        name: 'Test User', email: 'test@example.com', phone: '9876543210', status: 1,
    }, { params: { intent: 'add' } });
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
    expect(screen.getByPlaceholderText('Enter user name')).toBeDisabled();
    expect(onClose).not.toHaveBeenCalled();
    expect(refreshUsers).not.toHaveBeenCalled();
    resolveRequest({ data: { status: 200, message: 'Created; email could not be sent.' } });
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    expect(refreshUsers).toHaveBeenCalledTimes(1);
    expect(toast.success).toHaveBeenCalledWith('Created; email could not be sent.');
});

test('updates with the real ID and maps Inactive to integer zero', async () => {
    axiosInstance.post.mockResolvedValue({ data: { status: 200 } });
    const onClose = jest.fn();
    render(<UserEditorModal user={{ id: '42', name: 'Test User', email: 'test@example.com', contact: '9876543210', status: 'Active' }} onClose={onClose} />);
    expect(screen.getByRole('button', { name: 'Save user' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Status.*Active/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Inactive' }));
    fireEvent.submit(screen.getByRole('form', { name: 'User details' }));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(axiosInstance.post).toHaveBeenCalledWith('/user/insert', {
        id: 42, name: 'Test User', email: 'test@example.com', phone: '9876543210', status: 0,
    }, { params: { intent: 'update' } });
});

test.each(['api', 'network'])('keeps entered data and shows the %s error without closing or refreshing', async failure => {
    if (failure === 'api') axiosInstance.post.mockResolvedValue({ data: { status: 400, message: 'Duplicate phone.' } });
    else axiosInstance.post.mockRejectedValue({ response: { data: { message: 'Duplicate phone.' } } });
    const onClose = jest.fn();
    const refreshUsers = jest.fn();
    render(<UserEditorModal onClose={onClose} refreshUsers={refreshUsers} />);
    fill();
    fireEvent.submit(screen.getByRole('form', { name: 'User details' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Duplicate phone.');
    expect(screen.getByPlaceholderText('Enter email address')).toHaveValue('test@example.com');
    expect(screen.getByRole('button', { name: 'Save user' })).toBeEnabled();
    expect(onClose).not.toHaveBeenCalled();
    expect(refreshUsers).not.toHaveBeenCalled();
});
