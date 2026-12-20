import { fireEvent, render, screen } from '@testing-library/react';
import axiosInstance from '../../Services/Middleware/AxiosInstance';
import { getApiEndpoints } from '../../Services/Api/ApiConfig';
import DashboardPage from './Dashboard';

jest.mock('react-router-dom', () => ({ Link: ({ children, to }) => <a href={to}>{children}</a> }));
jest.mock('../Context/PageContext', () => ({ UserData: () => ({ userDetails: { name: 'Alex Lee' } }) }));
jest.mock('../../Services/Middleware/AxiosInstance', () => ({ get: jest.fn() }));

test('combines review pages and keeps working sections available during a partial failure and retry', async () => {
    const api = getApiEndpoints();
    let offline = true;
    axiosInstance.get.mockImplementation(async (url, { params: { page } }) => {
        if (url === api.members && offline) throw new Error('Offline');
        if (url === api.users) return { data: { status: 200, totalCount: 4, activeCount: 3, inactiveCount: 1 } };
        if (url !== api.feedbacks) return { data: { status: 200, totalCount: 7 } };
        const feedbacks = (page === 1 ? [1, 2, 3] : [4]).map(id => ({
            id, name: 'Reviewer ' + id, rating: '4', message: 'Review', created_at: '2026-12-0' + id + ' 10:00:00',
        }));
        return { data: { status: 200, currentPage: page, totalCount: 4, positiveCount: 4, averageRating: 4, feedbacks } };
    });
    render(<DashboardPage />);
    expect(await screen.findByText('Reviewer 4')).toBeInTheDocument();
    expect(screen.queryByText('Reviewer 1')).not.toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
    expect(screen.getByText(/Couldn’t load Members/)).toBeInTheDocument();
    offline = false;
    fireEvent.click(screen.getByText('Refresh'));
    expect(await screen.findAllByText('7')).toHaveLength(2);
    expect(screen.queryByText(/Couldn’t load Members/)).not.toBeInTheDocument();
});
