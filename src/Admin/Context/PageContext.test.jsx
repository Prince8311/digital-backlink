import { render, screen } from '@testing-library/react';
import { UserData, UserProvider } from './PageContext';
import axiosInstance from '../../Services/Middleware/AxiosInstance';

jest.mock('../../Services/Middleware/AxiosInstance', () => ({ get: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { error: jest.fn() } }));

afterEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
});

test('renders admin children while the signed-in user is loading', () => {
    localStorage.setItem('authToken', 'test-token');
    axiosInstance.get.mockReturnValue(new Promise(() => {}));
    render(<UserProvider><h1>Admin content</h1></UserProvider>);
    expect(screen.getByRole('heading', { name: 'Admin content' })).toBeInTheDocument();
    expect(axiosInstance.get).toHaveBeenCalledTimes(1);
});

test('provides the authenticated user to rendered children', async () => {
    localStorage.setItem('authToken', 'test-token');
    axiosInstance.get.mockResolvedValue({ data: { status: 200, user: { name: 'Admin User' } } });
    const Profile = () => {
        const { userDetails } = UserData();
        return <p>{userDetails.name}</p>;
    };
    render(<UserProvider><Profile /></UserProvider>);
    expect(await screen.findByText('Admin User')).toBeInTheDocument();
});
