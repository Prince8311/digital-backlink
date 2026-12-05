import axios from 'axios';
import axiosInstance from './AxiosInstance';
import { getApiEndpoints } from '../Api/ApiConfig';

jest.mock('axios', () => ({ create: jest.fn(() => ({
    interceptors: { request: { use: jest.fn() }, response: { use: jest.fn() } },
    get: jest.fn(),
})) }));

const rejectResponse = axiosInstance.interceptors.response.use.mock.calls[0][1];
const api = getApiEndpoints();
const refreshClient = axios.create.mock.results[1].value;

test.each([api.loginStep1, api.loginStep2])('returns login 401 to the form without refreshing: %s', async url => {
    const error = { config: { url }, response: { status: 401, data: { message: 'Invalid credentials or OTP' } } };
    await expect(rejectResponse(error)).rejects.toBe(error);
    expect(refreshClient.get).not.toHaveBeenCalled();
    expect(error.config._retry).toBeUndefined();
});
